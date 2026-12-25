/**
 * Code shown on the landing page. Every snippet was run: the three servers
 * behave the same (add returns the new count, clear empties the list), and
 * each compiler error is the output of `kex` 0.4.0-rc.7 on that snippet.
 * Re-run them when the language changes.
 */

export const SERVER_KEX = `record ShoppingList do
  items : [String] = []
end

serving ShoppingList do
  slot items -> [String] = @items

  slot add(item: String) -> Integer do
    new.items = [item | @items]
    new.items.count
  end

  async slot clear do
    new.items = []
  end
end

main do
  let groceries = Process.spawn(ShoppingList {})
  IO.printLine(groceries.add("coffee", within: 10_000))
  IO.printLine(groceries.add("milk", within: 10_000))
  IO.printLine(groceries.items(within: 10_000))
end`;

export const SERVER_ELIXIR = `defmodule ShoppingList do
  use GenServer

  def start_link(opts \\\\ []) do
    GenServer.start_link(__MODULE__, [], opts)
  end

  def items(pid), do: GenServer.call(pid, :items, 10_000)
  def add(pid, item), do: GenServer.call(pid, {:add, item}, 10_000)
  def clear(pid), do: GenServer.cast(pid, :clear)

  @impl true
  def init([]), do: {:ok, []}

  @impl true
  def handle_call(:items, _from, items), do: {:reply, items, items}

  def handle_call({:add, item}, _from, items) do
    new = [item | items]
    {:reply, length(new), new}
  end

  @impl true
  def handle_cast(:clear, _items), do: {:noreply, []}
end

{:ok, groceries} = ShoppingList.start_link()
IO.inspect(ShoppingList.add(groceries, "coffee"))
IO.inspect(ShoppingList.add(groceries, "milk"))
IO.inspect(ShoppingList.items(groceries))`;

export const SERVER_ERLANG = `-module(shopping_list).
-behaviour(gen_server).

-export([main/0, start_link/0, items/1, add/2, clear/1]).
-export([init/1, handle_call/3, handle_cast/2]).

start_link() ->
    gen_server:start_link(?MODULE, [], []).

items(Pid) ->
    gen_server:call(Pid, items, 10000).

add(Pid, Item) ->
    gen_server:call(Pid, {add, Item}, 10000).

clear(Pid) ->
    gen_server:cast(Pid, clear).

init([]) ->
    {ok, []}.

handle_call(items, _From, Items) ->
    {reply, Items, Items};
handle_call({add, Item}, _From, Items) ->
    New = [Item | Items],
    {reply, length(New), New}.

handle_cast(clear, _Items) ->
    {noreply, []}.

main() ->
    {ok, Groceries} = start_link(),
    io:format("~p~n", [add(Groceries, "coffee")]),
    io:format("~p~n", [add(Groceries, "milk")]),
    io:format("~p~n", [items(Groceries)]).`;

export const SERVER_ERROR = {
  code: "KEXET-0491",
  call: `groceries.add(42, within: 10_000)`,
  message: "`add` expects argument 2 to be String, but got Integer",
};

export interface CompilerCatch {
  title: string;
  blurb: string;
  code: string;
  error: string;
  errorCode: string;
  href: string;
}

export const CATCHES: CompilerCatch[] = [
  {
    title: "Units of measure",
    blurb: "A quantity carries its dimension in its type, so a length can't be used as a duration.",
    code: `using Units.SI

let elapsed: Duration = 3.meter`,
    errorCode: "KEXET-0001",
    error: "type mismatch: expected Measure<Quantity.Time>, got Measure<Quantity.Length>",
    href: "/docs/types",
  },
  {
    title: "Missing match cases",
    blurb: "Every match is checked for exhaustiveness, and the error lists the cases you left out.",
    code: `type Shape = Circle(Float) | Square(Float) | Tri(Float)

let area(s: Shape) -> Float do
  match s do
    Circle(r) => r * r * 3.14
    Square(a) => a * a
  end
end`,
    errorCode: "KEXET-0107",
    error: "non-exhaustive match on Shape: missing case(s) Tri",
    href: "/docs/pattern-matching",
  },
  {
    title: "Regex literals",
    blurb: "Tagged literals are validated at compile time instead of failing on first use.",
    code: `using Regex

let port = regex\`(\\d+\``,
    errorCode: "KEXEC-0054",
    error: "missing closing parenthesis",
    href: "/docs/syntax",
  },
  {
    title: "Side effects in pure code",
    blurb: "Functions are pure unless marked foul, and pure code can't call foul code.",
    code: `foul readConfig(path: String) -> String do
  FS.File.read(path).or("")
end

let port(path: String) = readConfig(path)`,
    errorCode: "KEXEF-0001",
    error: "cannot call foul function 'readConfig' from pure context",
    href: "/docs/purity",
  },
];

export const EFFECTS_CODE = `foul loadConfig() -> String do
  FS.File.read("kex.toml").or("missing")
end`;

export const EFFECTS_SPEC = `describe "loadConfig" do
  it "reads the project file" do
    with FS.File = Mock.Files { files: {"kex.toml": "name = \\"demo\\""} } do
      assert(loadConfig() == "name = \\"demo\\"")
    end
  end
end`;

export interface Shipped {
  title: string;
  body: string;
  href?: string;
}

export const SHIPPED: Shipped[] = [
  { title: "Tey", body: "Installs and switches Kex versions and manages packages. It's written in Kex.", href: "/install" },
  { title: "Editor support", body: "A language server with completion, type hover, renaming, diagnostics and a VS Code test explorer." },
  { title: "Typed REPL", body: "Every result is shown with its type, and tab completion works after a dot." },
  { title: "Networking", body: "HTTP/1.1 client and server, WebSockets, TCP, UDP, TLS and DNS, as process-owned handles." },
  { title: "Metro", body: "A Rails- and Phoenix-like web framework with live pages, validations and auth.", href: "https://github.com/kexhq/metro" },
  { title: "Clustering", body: "Kex nodes connect like any BEAM nodes, and a server on another machine is called the same way as a local one." },
  { title: "Testing", body: "describe/it specs, and mocks for the filesystem, environment, clock and network." },
  { title: "Erlang & Elixir interop", body: "Call any BEAM module as BEAM.lists or BEAM.Elixir.Enum. Kex servers answer gen_server calls." },
];

/**
 * A boot program in kv86's assembler (packages/assembler). It assembles to 32
 * bytes; as the boot sector of a floppy, kv86 shows BOOT_SCREEN.
 */
export const BOOT_PROGRAM = `using Assembler

compiled do
  let HELLO = assemble(0x7C00) do
    lea(SI, at("text"))
    mov(AH, 0x0E)
  label("next")
    lodsb
    test(AL, AL)
    jz("done")
    int(0x10)
    jmp("next")
  label("done")
    hlt
  label("text")
    db("Hello from Kex!\\0".bytes)
  end.try
end`;

export const BOOT_SCREEN = `kv86: 2 MB, 1 floppy, 0 hard disk

Hello from Kex!`;

/** Copied from packages/assembler/src/assembler.kex in kexhq/kv86. */
export const ASSEMBLER_DEFINITIONS = `let label(name: String) -> Entry = Label(name)
let int(vector: Integer) -> Entry = code(Int, [Value(vector)])
let hlt -> Entry = code(Hlt, [])

let assemble(origin: Integer, program: Block<[Entry]>) -> [Byte] or! AssemblyError
  = assembleEntries(origin, program())`;
