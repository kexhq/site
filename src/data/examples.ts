import generics from "~/examples/generics.kex?raw";
import dates from "~/examples/dates.kex?raw";
import router from "~/examples/router.kex?raw";
import purityFull from "~/examples/purity.kex?raw";
import brew from "~/examples/hero/brew.kex?raw";
import christmas from "~/examples/hero/christmas.kex?raw";
import functor from "~/examples/hero/functor.kex?raw";
import kettle from "~/examples/hero/kettle.kex?raw";
import monad from "~/examples/hero/monad.kex?raw";
import orders from "~/examples/hero/orders.kex?raw";
import tab from "~/examples/hero/tab.kex?raw";
import { SERVER_KEX } from "~/data/landing";

export interface Example {
  slug: string;
  title: string;
  tagline: string;
  category: "Basics" | "Types" | "Control" | "Effects" | "DSL";
  /** Repo-relative path this example is drawn from (e.g. "examples/hello.kex"). */
  source: string;
  code: string;
  output?: string;
}

/**
 * Picks the `.kex` filename to label a playground tab / share link with.
 * Prefers the real source basename when there is one; falls back to
 * `<slug>.kex` for README-sourced examples that don't have a real file.
 */
export function exampleFilename(ex: Pick<Example, "slug" | "source">): string {
  const base = ex.source.split("/").pop() ?? "";
  if (base.endsWith(".kex")) return base;
  return `${ex.slug}.kex`;
}

export const EXAMPLES: Example[] = [
  {
    slug: "hello",
    title: "Hello, world",
    tagline: "Your first Kex program, prints 'Hello, world!' to the console.",
    category: "Basics",
    source: "examples/hello.kex",
    code: `main do
  IO.printLine("Hello, world!")
end`,
    output: "Hello, world!",
  },
  {
    slug: "dates",
    title: "Dates",
    tagline: "Adding a month to January 31 lands on the last day of February.",
    category: "Basics",
    source: "examples/dates.kex",
    code: dates,
    output: "2028-02-29\nTuesday\n2028-03-01",
  },
  {
    slug: "generics",
    title: "Generics",
    tagline: "One implementation of swap works for any pair of types.",
    category: "Types",
    source: "examples/generics.kex",
    code: generics,
    output: "2 × coffee\nready: true",
  },
  {
    slug: "fact",
    title: "Pattern matching with functions",
    tagline: "Might be your first introduction to functional pattern matching...",
    category: "Basics",
    source: "examples/fact.kex",
    code: `factorial : Integer -> Integer
let factorial(1) = 1
let factorial(n) = n * factorial(n - 1)

main do
  IO.printLine(factorial(4))
end`,
    output: "24",
  },
  {
    slug: "makepat",
    title: "Pattern matching on the first parameter",
    tagline: "Might be your first real Kexample.",
    category: "Basics",
    source: "examples/head.kex",
    code: `make [X] do
  head :> X?
  let head(@[]) = None
  let head(@[x | _]) = Just(x)
end

main do
  let list = [1, 2, 3]
  IO.printLine(list.head)   # same as: head(list)
  IO.printLine([].head)     # same as: head([])

  IO.printLine(list.rest)
end
`,
    output: `1

[2, 3]`,
  },
  {
    slug: "vectors",
    title: "Records, operators, chaining",
    tagline:
      "Define a record, attach behavior with `make`, overload `+` and `*`, and chain calls.",
    category: "Types",
    source: "examples/vectors_advanced.kex",
    code: `record Vector2D do
  x : Float
  y : Float
end

make Vector2D do
  let +(other: This) -> This do
    return Vector2D { x: @x + other.x, y: @y + other.y }
  end

  let *(factor: Float) -> This do
    return Vector2D { x: @x * factor, y: @y * factor }
  end

  let to(String) -> String do
    return "(\${@x}, \${@y})"
  end
end

main do
  let position = Vector2D { x: 3.0, y: 4.0 }
  let velocity = Vector2D { x: 1.0, y: -0.5 }

  let combined = position + velocity * 2.0
  IO.printLine("next position: \${combined.to(String)}")
end`,
  // The trimmed snippet above shows just the operator-overload core; the
  // real file has static constructors, polar coordinates, lerp, rotate,
  // dot product, etc. — a separate showcase, not the unabridged version, so
  // the gallery and playground both use the shorter version.
  output: "next position: (5.0, 3.0)",
  },
  {
    slug: "fizzbuzz",
    title: "Pattern matching as control flow",
    tagline:
      "Branch on a tuple of remainders with guards and wildcards — readable from top to bottom.",
    category: "Control",
    source: "examples/fizzbuzz_pattern_matching.kex",
    code: `let fizzBuzz(n: Integer) -> String do
  match (n.dividesBy?(3), n.dividesBy?(5)) do
    (true, true) => "FizzBuzz"
    (true, _) => "Fizz"
    (_, true) => "Buzz"
    (_, _) => n.to(String).or("")
  end
end

main do
  (1..100).map(&.fizzBuzz).each { |s| IO.printLine(s) }
end`,
    output: `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
...`,
  },
  {
    slug: "result",
    title: "Result, Optional, and `?`",
    tagline:
      "Model fallible flows with `Result`, propagate failures with `?`, and pattern-match on what comes back.",
    category: "Effects",
    source: "examples/error_handling.kex",
    code: `type ParseError = InvalidFormat(String) | Overflow | EmptyInput

let parsePort(s: String) -> Result<Integer, ParseError> do
  return Error(EmptyInput) if s.empty?

  match Integer.parse(s) do
    Ok(n)    => do
      return Error(Overflow) if n > 65535

      return Ok(n)
    end
    Error(_) => Error(InvalidFormat(s))
  end
end

main do
  match parsePort("8080") do
    Ok(port)    => IO.printLine("listening on \${port}")
    Error(why)  => IO.printLine("bad port: \${why}")
  end
end`,
    // The repo's error_handling.kex has more (aspirational, not-yet-stdlib)
    // functions below this point; they don't run in the wasm interpreter, so
    // we ship the trimmed-but-complete version above as the playground load.
    output: "listening on 8080",
  },
  {
    slug: "purity",
    title: "Pure vs foul",
    tagline:
      "compute is pure. Calling IO.printLine makes report a foul function.",
    category: "Effects",
    source: "examples/purity.kex",
    code: purityFull,
    output: "41",
  },
  {
    slug: "currying",
    title: "Currying & partial application",
    tagline:
      "Use the tilde `~` for currying a function. `_` marks an open slot (only required if it's not the next one).",
    category: "Basics",
    source: "README.md",
    code: `let add(a, b) = a + b
let multiply(a, b) = a * b

let inc = ~add(1)
let double = ~multiply(2)

main do
  let multipled = [1, 2, 3].map(~multiply(10))
  IO.printLine(multipled)

  let summed = (1..100).reduce(0, ~(+))
  IO.printLine(summed)
end`,
    output: `[10, 20, 30]
5050
`,
  },
  {
    slug: "traits",
    title: "Traits with defaults",
    tagline:
      "Declare a contract, give it a default, implement it for each type, override where you want to.",
    category: "Types",
    source: "examples/traits.kex",
    code: `trait Shape do
  area :> Float
  perimeter :> Float

  let describe = "area=\${this.area}" # default implementation
end

record Circle do
  radius: Float
end

make Circle, implement: Shape do
  let area = Math.PI * @radius * @radius
  let perimeter = 2.0 * Math.PI * @radius
end

main do
  let c = Circle { radius: 5.0 }
  IO.printLine(c.describe)
end`,
    output: "area=78.53981633974483",
  },
  {
    slug: "mutation",
    title: "Local mutation with `var` and `!`",
    tagline:
      "`!` rebinds a `var` to the method’s updated value. Frozen `let` bindings refuse it.",
    category: "Basics",
    source: "examples/mutating.kex",
    code: `main do
  var list = [1, 2, 3, 4, 5]

  list.push!(6)             # list = [1, 2, 3, 4, 5, 6]
  list.filter!(&.even?)     # list = [2, 4, 6]
  list.map! { |x| x * 10 }  # list = [20, 40, 60]

  IO.printLine(list.to(String).or(""))
end`,
    // The repo's mutating.kex has more (countErrors, an accumulator Process)
    // below this point; the trimmed main above is the runnable core.
    output: "[20, 40, 60]",
  },
  {
    slug: "router",
    title: "Routing with a block",
    tagline: "The get function passes the path to a block and returns its result.",
    category: "DSL",
    source: "router.kex",
    code: router,
    output: "GET /users",
  },
  // The homepage shows these too (src/pages/index.astro).
  {
    slug: "christmas",
    title: "Dates and cultures",
    tagline: "Add days or hours with plain numbers, then ask what day it is.",
    category: "Basics",
    source: "examples/christmas.kex",
    code: christmas.trimEnd(),
    output: "Friday\n2027-01-01\nSaturday\n2026. december 26., szombat\n01:00:00",
  },
  {
    slug: "orders",
    title: "Sum types",
    tagline: "One clause per state of the order. Leave one out and it doesn’t compile.",
    category: "Types",
    source: "examples/orders.kex",
    code: orders.trimEnd(),
    output: 'shipped: Shipped("1Z999")\nrefused: not paid yet\nrefused: cancelled: no stock',
  },
  {
    slug: "kettle",
    title: "Units of measure",
    tagline: "Power times time is energy, and the compiler works that out. Adding a kilowatt to a minute doesn’t compile.",
    category: "Types",
    source: "examples/kettle.kex",
    code: kettle.trimEnd(),
    output: "480000.0 J\n48.67 kWh\n€14.60 a year",
  },
  {
    slug: "tab",
    title: "Make",
    tagline: "Functions on a record go in a make block. Call one with ! and it mutates the var; only a var takes it.",
    category: "Types",
    source: "examples/tab.kex",
    code: tab.trimEnd(),
    output: "table 4: 3 items, 1050 cents\ntable 4: 0 items, 0 cents",
  },
  {
    slug: "functor",
    title: "Higher-kinded types",
    tagline: "One function for anything you can map over, including your own types.",
    category: "Types",
    source: "examples/functor.kex",
    code: functor.trimEnd(),
    output: "[360, 280]\nJust(400) : Optional<Integer>\n[800, 200]",
  },
  {
    slug: "monad",
    title: "Monads",
    tagline: "Optionals stop at None, results at the first Error, and lists try every pair. Same function.",
    category: "Types",
    source: "examples/monad.kex",
    code: monad.trimEnd(),
    output: 'Just(3) : Optional<Integer>\nNone : Optional\nOk(42) : Result<Integer, ?>\nError("no price") : Result<?, String>\n[11, 21, 12, 22] : [Integer]',
  },
  {
    slug: "brew",
    title: "Processes",
    tagline: "Each drink brews in its own process, so three take as long as the slowest.",
    category: "Effects",
    source: "examples/brew.kex",
    code: brew.trimEnd(),
    output: "latte after 300 ms\ntea after 100 ms\nmocha after 200 ms\nall three in 327 ms, not 600",
  },
  {
    slug: "shopping-list",
    title: "Typed server",
    tagline: "An OTP server whose calls are type-checked.",
    category: "Effects",
    source: "examples/shopping_list.kex",
    code: SERVER_KEX,
    output: '1\n2\n["milk", "coffee"]',
  },
];
