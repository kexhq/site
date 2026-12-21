/**
 * The examples in the landing page's selector. Each is a file from the
 * compiler repo's examples/ folder, without its header comment, and each
 * output is what kex 0.4.0-rc.7 printed for it. Regenerate rather than edit.
 */
export interface Showcase {
  slug: string;
  title: string;
  source: string;
  blurb: string;
  code: string;
  output: string;
}

export const SHOWCASE: Showcase[] = [
  {
    "slug": "pattern-matching",
    "title": "Pattern matching",
    "source": "examples/fizzbuzz_pattern_matching.kex",
    "blurb": "Match on a tuple, with the cases read top to bottom.",
    "code": "let fizzBuzz(n: Integer) -> String do\n  match (n.dividesBy?(3), n.dividesBy?(5)) do\n    (true, true) => \"FizzBuzz\"\n    (true, _) => \"Fizz\"\n    (_, true) => \"Buzz\"\n    (_, _) => n.to(String).or(\"\")\n  end\nend\n\nmain do\n  (1..100).map(&.fizzBuzz).each { |s| IO.printLine(s) }\nend",
    "output": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\n…"
  },
  {
    "slug": "sum-types",
    "title": "Sum types",
    "source": "examples/union.kex",
    "blurb": "A type with three cases. Leave one out of the match and it doesn't compile.",
    "code": "type ParseError = InvalidFormat(String) | Overflow | EmptyInput\n\nlet describe(e: ParseError) -> String do\n  match e do\n    InvalidFormat(s) => \"bad input: ${s}\"\n    Overflow         => \"out of range\"\n    EmptyInput       => \"got nothing\"\n  end\nend\n\nmain do\n  IO.printLine(describe(InvalidFormat(\"abc\")))\n  IO.printLine(describe(Overflow))\n  IO.printLine(describe(EmptyInput))\nend",
    "output": "bad input: abc\nout of range\ngot nothing"
  },
  {
    "slug": "chaining",
    "title": "Chaining",
    "source": "examples/ufcs.kex",
    "blurb": "value.f(arg) is the same call as f(value, arg), so plain functions chain.",
    "code": "record Request do\n  path : String\nend\n\nmain do\n  let requests = [\n    Request { path: \"/admin/users\" },\n    Request { path: \"/home\" },\n    Request { path: \"/admin/settings\" },\n  ]\n\n  let admin = requests\n    .filter { |req| req.path.startsWith?(\"/admin\") }\n    .map { |req| req.path }\n\n  IO.printLine(admin)\n\n  # exactly equivalent:\n  IO.printLine(map(admin, &.upperCase))\nend",
    "output": "[\"/admin/users\", \"/admin/settings\"]\n[\"/ADMIN/USERS\", \"/ADMIN/SETTINGS\"]"
  },
  {
    "slug": "traits",
    "title": "Traits",
    "source": "examples/traits.kex",
    "blurb": "A trait with a default method, implemented for a record.",
    "code": "trait Shape do\n  area :> Float\n  perimeter :> Float\n\n  let describe = \"area=${this.area}\" # default implementation\nend\n\nrecord Circle do\n  radius: Float\nend\n\nmake Circle, implement: Shape do\n  let area = Math.PI * @radius * @radius\n  let perimeter = 2.0 * Math.PI * @radius\nend\n\nmain do\n  let c = Circle { radius: 5.0 }\n  IO.printLine(c.describe)\nend",
    "output": "area=78.53981633974483"
  },
  {
    "slug": "operators",
    "title": "Operators",
    "source": "examples/make.kex",
    "blurb": "Operators are ordinary functions, defined in a make block.",
    "code": "record Vector2D do\n  x : Float\n  y : Float\nend\n\nmake Vector2D do\n  let +(other: Vector2D) -> Vector2D do\n    return Vector2D { x: @x + other.x, y: @y + other.y }\n  end\n\n  let to(String) -> String? do\n    return Just(\"(${@x}, ${@y})\")\n  end\nend\n\nmain do\n  let a = Vector2D { x: 1.0, y: 2.0 }\n  let b = Vector2D { x: 3.0, y: 4.0 }\n  IO.printLine((a + b).to(String).or(\"\"))\nend",
    "output": "(4.0, 6.0)"
  },
  {
    "slug": "units",
    "title": "Units",
    "source": "examples/units_si.kex",
    "blurb": "Measurements carry their unit, and dividing them gives the right one.",
    "code": "using Units.SI\n\nmain do\n  let distance = 100.meter\n  let elapsed = 9.58.second\n  let speed = distance / elapsed\n\n  IO.printLine(\"distance: ${distance.to(String)}\")\n  IO.printLine(\"distance in kilometres: ${distance.to(String, in: Kilo(Meter)).or(\"\")}\")\n  IO.printLine(\"elapsed: ${elapsed.to(String)}\")\n  IO.printLine(\"average speed: ${speed.to(String)}\")\nend",
    "output": "distance: 100.0 m\ndistance in kilometres: 0.1 km\nelapsed: 9.58 s\naverage speed: 10.438413361169102 m/s"
  },
  {
    "slug": "processes",
    "title": "Processes",
    "source": "examples/proc_ping.kex",
    "blurb": "Spawn a process, send it a message, wait for the reply.",
    "code": "foul pingServer do\n  spawn do\n    loop do\n      receive do |sender|\n        :ping => sender.send(:pong)\n      end\n    end\n  end\nend\n\nmain do\n  let server = pingServer()\n  server.sendFrom(:ping)\n  receive do\n    :pong => IO.printLine(\"pong\")\n  end\nend",
    "output": "pong"
  }
];
