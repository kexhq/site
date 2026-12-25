#!/usr/bin/env node
// Copies the built @kexhq/kex wasm bundle into public/kex-repl/ so it's
// served as a plain static asset (not bundled by Vite — see src/lib/repl.ts
// for why: Kex.create()'s locateFile resolves siblings via import.meta.url,
// which Vite can't statically rewrite since the path is a runtime callback
// argument, not a literal string).
import { existsSync, mkdirSync, copyFileSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createHash } from "node:crypto";

const root = fileURLToPath(new URL("..", import.meta.url));
const srcDir = path.join(root, "node_modules/@kexhq/kex/dist");
const destDir = path.join(root, "public/kex-repl");

if (!existsSync(srcDir)) {
  console.error(
    `error: ${srcDir} not found.\n` +
      "Run `npm install` first (requires NODE_AUTH_TOKEN with read:packages for npm.pkg.github.com — see README).",
  );
  process.exit(1);
}

mkdirSync(destDir, { recursive: true });
for (const file of readdirSync(srcDir)) {
  copyFileSync(path.join(srcDir, file), path.join(destDir, file));
}

// 0.4.0-rc.3 to rc.7 don't start in a browser (rc.7 only for the
// first reason below). Both are patched in the copy; a patch whose text is gone
// (fixed upstream) is skipped.
// Remove this once the package starts on its own; tests/examples-run.spec.ts
// fails if it doesn't.

// Runs in the browser. SubtleCrypto only hashes asynchronously, and the
// interpreter needs the digest at once.
function sha256(bytes) {
  const primes = [];
  for (let n = 2; primes.length < 64; n++) if (primes.every((p) => n % p)) primes.push(n);
  const frac = (x) => ((x - Math.floor(x)) * 2 ** 32) | 0;
  const K = primes.map((p) => frac(Math.cbrt(p)));
  const h = primes.slice(0, 8).map((p) => frac(Math.sqrt(p)));
  const size = Math.ceil((bytes.length + 9) / 64) * 64;
  const data = new Uint8Array(size);
  data.set(bytes);
  data[bytes.length] = 0x80;
  const view = new DataView(data.buffer);
  view.setUint32(size - 8, Math.floor(bytes.length / 2 ** 29));
  view.setUint32(size - 4, bytes.length << 3);
  const rot = (x, n) => (x >>> n) | (x << (32 - n));
  const w = new Int32Array(64);
  for (let at = 0; at < size; at += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getInt32(at + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15], b = w[i - 2];
      w[i] = w[i - 16] + w[i - 7] + (rot(a, 7) ^ rot(a, 18) ^ (a >>> 3)) + (rot(b, 17) ^ rot(b, 19) ^ (b >>> 10));
    }
    let [a, b, c, d, e, f, g, last] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (last + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      last = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, last].forEach((v, i) => (h[i] = (h[i] + v) | 0));
  }
  const out = new DataView(new ArrayBuffer(32));
  h.forEach((v, i) => out.setInt32(i * 4, v));
  return new Uint8Array(out.buffer);
}
for (const text of ["", "abc", "kex".repeat(500)]) {
  const mine = Buffer.from(sha256(new TextEncoder().encode(text))).toString("hex");
  if (mine !== createHash("sha256").update(text).digest("hex")) throw new Error("sha256 patch is wrong");
}

function patch(file, from, to, append = "") {
  const target = path.join(destDir, file);
  const source = readFileSync(target, "utf8");
  if (!source.includes(from)) return;
  writeFileSync(target, source.replace(from, () => to) + append);
  console.log(`patched ${file}`);
}

// 1. The standard library's compiled blocks are checked with SHA-256, which
//    the package only finds in Node.
patch(
  "kex_repl_wasm.js",
  'if(typeof require!=="function")return false;',
  'if(typeof require!=="function"){HEAPU8.set(kexSha256(HEAPU8.slice(data,data+len)),out);return true}',
  `\n${sha256.toString().replace("function sha256", "function kexSha256")}\n`,
);
// 2. The first session comes back as a null pointer (kexhq/kex#1345). The
//    standard library is loaded by then, so a second one is fine.
patch(
  "index.mjs",
  'const session = module.ccall("kex_repl_create", "number", [], []);',
  'const session = module.ccall("kex_repl_create", "number", [], []) || module.ccall("kex_repl_create", "number", [], []);',
);

console.log(`synced @kexhq/kex/dist -> ${path.relative(root, destDir)}`);
