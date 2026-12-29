import generics from "~/examples/generics.kex?raw";
import dates from "~/examples/dates.kex?raw";
import currying from "~/examples/currying.kex?raw";
import menu from "~/examples/menu.kex?raw";
import result from "~/examples/result.kex?raw";
import router from "~/examples/router.kex?raw";
import purityFull from "~/examples/purity.kex?raw";
import brew from "~/examples/hero/brew.kex?raw";
import capabilities from "~/examples/hero/capabilities.kex?raw";
import christmas from "~/examples/hero/christmas.kex?raw";
import functor from "~/examples/hero/functor.kex?raw";
import kettle from "~/examples/hero/kettle.kex?raw";
import mandelbrot from "~/examples/hero/mandelbrot.kex?raw";
import monad from "~/examples/hero/monad.kex?raw";
import orders from "~/examples/hero/orders.kex?raw";
import simpleMandelbrot from "~/examples/hero/simple_mandelbrot.kex?raw";
import tab from "~/examples/hero/tab.kex?raw";
import mandelbrotOut from "~/data/terminal/mandelbrot.txt?raw";
import simpleMandelbrotOut from "~/data/terminal/simple_mandelbrot.txt?raw";
import type { Key } from "~/i18n";
import { SERVER_KEX } from "~/data/landing";

export interface Example {
  slug: string;
  title: Key;
  tagline: Key;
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
    title: "examples.hello",
    tagline: "examples.helloTagline",
    category: "Basics",
    source: "examples/hello.kex",
    code: `main do
  IO.printLine("Hello, world!")
end`,
    output: "Hello, world!",
  },
  {
    slug: "dates",
    title: "examples.dates",
    tagline: "examples.datesTagline",
    category: "Basics",
    source: "examples/dates.kex",
    code: dates,
    output: "2028-02-29\nTuesday\n2028-03-01",
  },
  {
    slug: "generics",
    title: "examples.generics",
    tagline: "examples.genericsTagline",
    category: "Types",
    source: "examples/generics.kex",
    code: generics,
    output: "2 × coffee\nready: true",
  },
  {
    slug: "fact",
    title: "examples.fact",
    tagline: "examples.factTagline",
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
    title: "examples.makepat",
    tagline: "examples.makepatTagline",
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
    title: "examples.vectors",
    tagline: "examples.vectorsTagline",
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
    title: "examples.fizzbuzz",
    tagline: "examples.fizzbuzzTagline",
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
    slug: "mandelbrot",
    title: "examples.mandelbrot",
    tagline: "examples.mandelbrotTagline",
    category: "Control",
    source: "examples/mandelbrot.kex",
    code: mandelbrot.trimEnd(),
    output: mandelbrotOut,
  },
  {
    slug: "simple-mandelbrot",
    title: "examples.simpleMandelbrot",
    tagline: "examples.simpleMandelbrotTagline",
    category: "Control",
    source: "examples/simple_mandelbrot.kex",
    code: simpleMandelbrot.trimEnd(),
    output: simpleMandelbrotOut,
  },
  {
    slug: "result",
    title: "examples.result",
    tagline: "examples.resultTagline",
    category: "Effects",
    source: "examples/error_handling.kex",
    code: result.trimEnd(),
    output: '8080 -> 80\nError(InvalidFormat("http"))\nError(Overflow)',
  },
  {
    slug: "purity",
    title: "examples.purity",
    tagline: "examples.purityTagline",
    category: "Effects",
    source: "examples/purity.kex",
    code: purityFull,
    output: "41",
  },
  {
    slug: "currying",
    title: "examples.currying",
    tagline: "examples.curryingTagline",
    category: "Basics",
    source: "README.md",
    code: currying.trimEnd(),
    output: "[2, 4, 6]\n[11, 12, 13]\n5050",
  },
  {
    slug: "traits",
    title: "examples.traits",
    tagline: "examples.traitsTagline",
    category: "Types",
    source: "examples/traits.kex",
    code: `trait Shape do
  area :> Float
  perimeter :> Float

  # default implementation
  let describe = "area=\${this.area}, perimeter=\${this.perimeter}"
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
    output: "area=78.53981633974483, perimeter=31.41592653589793",
  },
  {
    slug: "mutation",
    title: "examples.mutation",
    tagline: "examples.mutationTagline",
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
    title: "examples.router",
    tagline: "examples.routerTagline",
    category: "DSL",
    source: "router.kex",
    code: router,
    output: "GET /users",
  },
  {
    slug: "menu",
    title: "examples.menu",
    tagline: "examples.menuTagline",
    category: "DSL",
    source: "menu.kex",
    code: menu.trimEnd(),
    output: "Drinks\nlatte: 450\ntea: 280\nDrinks\nlatte: 450\ntea: 280\ncocoa: 420",
  },
  // The homepage shows these too (src/pages/index.astro).
  {
    slug: "christmas",
    title: "examples.christmas",
    tagline: "examples.christmasTagline",
    category: "Basics",
    source: "examples/christmas.kex",
    code: christmas.trimEnd(),
    output: "Friday\n2027-01-01\nSaturday\n2026. december 26., szombat\n01:00:00",
  },
  {
    slug: "orders",
    title: "examples.orders",
    tagline: "examples.ordersTagline",
    category: "Types",
    source: "examples/orders.kex",
    code: orders.trimEnd(),
    output: 'shipped: Shipped("1Z999")\nrefused: not paid yet\nrefused: cancelled: no stock',
  },
  {
    slug: "kettle",
    title: "examples.kettle",
    tagline: "examples.kettleTagline",
    category: "Types",
    source: "examples/kettle.kex",
    code: kettle.trimEnd(),
    output: "480000.0 J\n48.67 kWh\n€14.60 a year",
  },
  {
    slug: "tab",
    title: "examples.tab",
    tagline: "examples.tabTagline",
    category: "Types",
    source: "examples/tab.kex",
    code: tab.trimEnd(),
    output: "table 4: 3 items, 1050 cents\ntable 4: 0 items, 0 cents",
  },
  {
    slug: "functor",
    title: "examples.functor",
    tagline: "examples.functorTagline",
    category: "Types",
    source: "examples/functor.kex",
    code: functor.trimEnd(),
    output: "[360, 280]\nJust(400) : Optional<Integer>\n[800, 200]",
  },
  {
    slug: "monad",
    title: "examples.monad",
    tagline: "examples.monadTagline",
    category: "Types",
    source: "examples/monad.kex",
    code: monad.trimEnd(),
    output: 'Just(3) : Optional<Integer>\nNone : Optional\nOk(42) : Result<Integer, ?>\nError("no price") : Result<?, String>\n[11, 21, 12, 22] : [Integer]',
  },
  {
    slug: "capabilities",
    title: "examples.capabilities",
    tagline: "examples.capabilitiesTagline",
    category: "Effects",
    source: "examples/capabilities.kex",
    code: capabilities.trimEnd(),
    output: "Hello Ada: no note for you\nHello Ada: engine is ready",
  },
  {
    slug: "brew",
    title: "examples.brew",
    tagline: "examples.brewTagline",
    category: "Effects",
    source: "examples/brew.kex",
    code: brew.trimEnd(),
    output: "latte after 300 ms\ntea after 100 ms\nmocha after 200 ms\nall three in 327 ms, not 600",
  },
  {
    slug: "shopping-list",
    title: "examples.shoppingList",
    tagline: "examples.shoppingListTagline",
    category: "Effects",
    source: "examples/shopping_list.kex",
    code: SERVER_KEX,
    output: '1\n2\n["milk", "coffee"]',
  },
];
