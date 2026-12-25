// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { DOCS, guidePage } from "./src/data/site.ts";

// Hosted at www.kex.run via GitHub Pages (public/CNAME); the apex kex.run
// redirects there. `site` must be the host that answers without a redirect:
// it is the base of every canonical URL, Open Graph URL and sitemap entry.
// If you ever move to a project-page URL (e.g. user.github.io/kex), set `site`
// accordingly and add `base: "/kex"` to both the site config and the CNAME removal.
export default defineConfig({
  site: "https://www.kex.run",
  trailingSlash: "ignore",
  // The reference pages that used to be here; docs.kex.run has the whole guide.
  redirects: {
    "/docs": `${DOCS}/`,
    "/docs/overview": await guidePage("overview"),
    "/docs/syntax": await guidePage("syntax"),
    "/docs/types": await guidePage("types"),
    "/docs/functions": await guidePage("functions"),
    "/docs/pattern-matching": await guidePage("patterns"),
    "/docs/purity": await guidePage("effects"),
    "/docs/traits": await guidePage("traits"),
    "/docs/operators": await guidePage("syntax"),
    "/docs/prelude": `${DOCS}/prelude/`,
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", hu: "hu" } } }),
  ],
  vite: {
    // Its own cache, so that a build or a check doesn't break a running dev
    // server ("Outdated Optimize Dep" on /repl and /playground).
    cacheDir: process.argv.includes("dev") ? "node_modules/.vite-dev" : "node_modules/.vite",
    optimizeDeps: { include: ["@xterm/xterm", "@xterm/addon-fit", "lz-string"] },
    plugins: [tailwindcss()],
    server: {
      // Allow LAN/mDNS access to the dev server (e.g. http://mercury.local:4321).
      // `true` permits any host so arbitrary local names work without an allowlist.
      allowedHosts: true,
    },
  },
  build: {
    inlineStylesheets: "auto",
  },
});
