/**
 * English, and the list of every text on the site: the other languages have to
 * have the same keys, or `npm run check` fails.
 *
 * Tags carry no attributes: links and classes are in the page, on its
 * <T id="…" a={{ href: … }} />. `client.*` is what scripts in the browser say.
 */
const en = {
  // site
  "site.aBiscuitWithA":
    "A biscuit with a K bitten out of its corner, beside the words Kex programming language.",
  "site.skipToContent": "Skip to content",

  // nav
  "nav.examples": "Examples",
  "nav.docs": "Docs",
  "nav.install": "Install",
  "nav.repl": "REPL",
  "nav.playground": "Playground",
  "nav.kexHome": "kex home",
  "nav.primary": "Primary",
  "nav.darkMode": "Dark mode",
  "nav.toggleDarkMode": "Toggle dark mode",
  "nav.toggleMenu": "Toggle menu",
  "nav.mobile": "Mobile",

  // footer
  "footer.typeLikeHaskellCode":
    "Type like Haskell, code like Ruby, scale like Erlang. Mutable when needs be, immutable otherwise.",
  "footer.learn": "Learn",
  "footer.examples": "<a>Examples</a>",
  "footer.project": "Project",
  "footer.install": "<a>Install</a>",
  "footer.github": "<a>GitHub</a>",
  "footer.reportABug": "<a>Report a bug</a>",
  "footer.reference": "Reference",
  "footer.syntax": "<a>Syntax</a>",
  "footer.types": "<a>Types</a>",
  "footer.errorsWarnings": "<a>Errors &amp; warnings</a>",
  "footer.mitLicense": "<a>MIT License</a>",
  "footer.docs": "Docs",
  "footer.releases": "Releases",
  "footer.prelude": "Prelude",

  // home
  "home.benchmarks": "Benchmarks",
  "home.pragmaticallyFunctional": "Pragmatically <br>functional.",
  "home.kexReadsLikeRuby":
    "Kex is a statically typed multiparadigm language for the BEAM, with an emphasis on functional programming and a syntax similar to Ruby. Pure code and side effects are explicitly separated to make the code more predictable.",
  "home.anOtpServerWhose":
    "An OTP server whose calls are type-checked. <a>Compare the Elixir, Erlang and Gleam versions.</a>",
  "home.runThisLocallyWith":
    "Run this locally with <a>Rodolfo</a>. A request to <code>/hello/Ada</code> returns <code>Hello, Ada!</code>",
  "home.whyKex": "Why Kex?",
  "home.whyPlatform":
    "Kex gives the BEAM platform a statically typed, easy-to-read language with explicit effect separation. It brings modern diagnostics, IDE and AI tooling to an already mature, fault-tolerant ecosystem.",
  "home.whyTypes":
    "Its type system was inspired by Haskell. It brings real algebraic data types, higher-kinded types, monads and operator overloading, but also adds a bit more, like general function overloading and traits. Side effects are also a bit different: they are declared with the <code>foul</code> keyword, instead of being part of the type.",
  "home.whyRuby":
    "Its Ruby heritage allows writing compact, easy-to-understand code, with a modern, batteries-included standard library. Its block syntax allows expressive DSLs for writing data as code. Unlike Ruby, it also allows extensive ahead-of-time optimizations, targeting the widely used, portable BEAM VM format and beating both Erlang and Elixir in performance on average.",
  "home.whyTey":
    "Its package manager, Tey, can handle large monorepos, while also managing the compiler versions.",
  "home.whatComesWithIt": "Batteries included",
  "home.languageServer": "<a>Language server</a>",
  "home.completionTypesOnHover":
    "Code completion, types on hover, quick refactoring and a test explorer for VS Code, Neovim and LLMs.",
  "home.repl": "<a>REPL</a>",
  "home.showsTheTypeOf": "Interact with your code via a simple read-eval-print loop.",
  "home.testRunner": "<a>Test runner</a>",
  "home.specsWithMocksFor":
    "Specs, with mocks for the filesystem, environment, clock and network.",
  "home.standardLibrary": "<a>Standard library</a>",
  "home.httpClientAndServer": "Complete library for everyday tasks, including HTTP client and server, WebSockets, TCP, UDP, TLS and DNS.",
  "home.erlangAndElixir": "<a>Erlang and Elixir</a>",
  "home.callAnyModuleAs":
    "Interoperability with <em>Erlang</em> and <em>Elixir</em> code via the <code>BEAM</code> pseudo-module: <code>BEAM.lists</code> or <code>BEAM.Elixir.Enum</code> calls. Kex nodes cluster like any BEAM node.",
  "home.codingAgents": "<a>Coding agents</a>",
  "home.kexSkillPrintsA":
    "Built-in skill as <code>kex --skill</code> in the compiler. Allows LLMs to work with the codebase without knowing Kex beforehand. <code>kex --check --json</code> gives actionable machine-readable diagnostics.",
  "home.pureAndFoul": "Pure and impure separation",
  "home.aFunctionThatReads":
    "By default all Kex functions are pure and have no side effects. Unfortunately, the world is not built for pure functional languages. Most programs require communication with the outside world, like reading files, the time or the network. These functions have to explicitly state their impureness via the <code>foul</code> keyword. Here's what that means when a small change sneaks one in.",
  "home.aCheckoutAddsUp": "A checkout adds up the total price. Same prices in, same total out, nothing more is needed other than the item prices:",
  "home.thenTheCafWants":
    "Then the café wants a happy hour, and someone adds code which depends on the time inside <code>total</code>:",
  "home.changeLetToFoul":
    "To fix this issue, change <code>let</code> to <code>foul</code> and it compiles. Now the signature clearly states <code>total</code> requires information from the outside world, and anything that calls it has to be <code>foul</code> too, all the way up.",
  "home.testingItNeedsNo":
    "Testing this code needs no mocking library. Using the <code>with</code> keyword, you can swap the effect for a stopped clock for one block:",
  "home.theCompilerChecksMore":
    "The compiler checks more than effects: exhaustive matches, units of measure and <a>regular expression literals</a>, among others. Every diagnostic has a page on <a2>oops.kex.run</a2>.",
  "home.aShoppingListIn": "Typed process support",
  "home.aServingBlockTurns":
    'A <code>serving</code> block turns a Kex record into an OTP <code>gen_server</code> server with types. Each <code>slot</code> is a message it accepts. The list only takes strings: change <code>"coffee"</code> to <code>42</code> and the Kex version stops compiling. The Gleam version refuses it too. The Elixir and Erlang versions accept it and put a number in the list.',
  "home.with42InsteadOf":
    'With <code>42</code> instead of <code>"coffee"</code> (<a>KEXET-0491</a>):',
  "home.theLastLineIs":
    "The last line is <code>add</code> as the caller sees it. Every call returns a <code>Result</code>, because the server might have stopped or might not answer in time, and the compiler makes you deal with that too.",
  "home.dsls": "DSLs and compile-time code generation",
  "home.dslsLead":
    "With blocks you can make a small language of your own inside Kex. <a>kv86</a>, a PC emulator written in Kex, has its built-in x86 assembler made this way.",
  "home.dslsProgram":
    "This program prints <code>Hello from Kex!</code> on the screen of a PC at boot-time. The <code>compiled</code> block assembles it while Kex compiles. Below it is what the emulator shows when it boots from it.",
  "home.dslsDefinitions":
    "The instructions are ordinary functions that return an <code>Entry</code>. <code>Block&lt;[Entry]&gt;</code> collects every line of the block into a list, and <code>assemble</code> turns that list into bytes. <a>See the whole assembler.</a>",
  "home.inYourEditor": "In your editor",
  "home.installKexForVs":
    "Install <a>Kex for VS Code</a> or the <a2>Neovim plugin</a2> and the language server gives you errors, types on hover and completion as you type. Other editors can run it with <code>kex --lsp</code>.",
  "home.withClaudeCode": "With Claude Code",
  "home.theKexPluginGives":
    "The <a>kex plugin</a> gives Claude Code the guide to writing Kex that the compiler carries, as a skill, and the language server for <code>.kex</code> files. Other agents can read the same guide with <code>kex --skill</code>.",
  "home.builtWithKex": "Built with Kex",
  "home.installsKexSwitchesCompiler":
    "The default package and compiler manager. It switches compiler versions and manages dependencies and monorepos.",
  "home.aFullStackWeb":
    "A full-stack web framework with live pages, validation and authentication.",
  "home.aTypedQueryBuilder":
    "A typed query builder with migrations. Queries are built during compile time. The same code runs on SQLite and PostgreSQL.",
  "home.aSmallWebFramework": "A small web framework inspired by Sinatra.",
  "home.anI386PcEmulator":
    "An i386 PC emulator. It runs MS-DOS, Windows 3.11 and Prince of Persia.",
  "home.giveKexATry": "Give Kex a try.",
  "home.thePlaygroundRunsIn":
    "The playground runs in your browser, nothing to install. When you want it locally, one command does it.",
  "home.kexPragmaticallyFunctional": "Kex Programming Language",
  "home.kexIsAStatically":
    "Kex is a statically typed multiparadigm language, with an emphasis on functional programming for the BEAM. Explore pattern matching, units of measure and typed OTP servers in your browser.",
  "home.tryItInThe": "Try it in the browser",
  "home.readTheGuide": "Read the guide",
  "home.latestRelease": "Latest release",
  "home.examples": "Examples",
  "home.showTheServerIn": "Show the server in",
  "home.runTheseInClaude": "Run these in Claude Code to install the plugin.",
  "home.versus.title": "Kex, Gleam, Elixir and Erlang",
  "home.versus.lead": "This table compares the languages to each other and especially how each compiler handles coding mistakes. The <a>Kex vs Elixir</a> page goes into more detail around those two.",
  "home.versus.caption": "Checked with Kex 0.4.0, Gleam 1.19.2, Elixir {elixir} and Erlang/OTP 29.",
  "home.versus.syntax": "Syntax inspired by",
  "home.versus.ruby": "Ruby",
  "home.versus.rubyLoosely": "Ruby, loosely",
  "home.versus.rust": "Rust",
  "home.versus.prolog": "Prolog",
  "home.versus.types": "Types",
  "home.versus.wrongType": "Passing the wrong type",
  "home.versus.missingCase": "Forgetting a case in a match",
  "home.versus.sideEffects": "Side effects",
  "home.versus.wrongMessage": "Sending a server the wrong message",
  "home.versus.deadServer": "Calling a server that has stopped",
  "home.versus.bitPatterns": "Pattern matching on binary data",
  "home.versus.compileTime": "Code at compile time",
  "home.versus.compilesTo": "Compiles to",
  "home.versus.packages": "Packages",
  "home.versus.stableSince": "Stable since",
  "home.versus.static": "Static, inferred",
  "home.versus.gradual": "Gradual, inferred",
  "home.versus.dynamic": "Dynamic",
  "home.versus.compileError": "Compile error",
  "home.versus.warningWhenCertain": "Warning, if it’s certain to fail",
  "home.versus.crash": "Crash at runtime",
  "home.versus.foul": "Marked with <code>foul</code>",
  "home.versus.notMarked": "Not marked",
  "home.versus.notChecked": "Not checked",
  "home.versus.returnsResult": "Returns an <code>Error</code>",
  "home.versus.callerCrashes": "Crashes the caller",
  "home.versus.yes": "Yes",
  "home.versus.no": "No",
  "home.versus.compiledBlocks": "<code>compiled</code> blocks",
  "home.versus.macros": "Macros",
  "home.versus.beam": "BEAM",
  "home.versus.beamAndJavaScript": "BEAM, JavaScript",
  "home.versus.gitWithTey": "From Git, with Tey",
  "home.versus.hex": "Hex",
  "home.versus.notYet": "Not yet",
  "home.versus.year2024": "2024",
  "home.versus.year2014": "2014",
  "home.versus.the1990s": "The 1990s",
  "home.fasterThanErlangAnd": "Faster than Erlang and Elixir, on average",
  "home.fasterThanErlangElixirAndGleam": "Faster than Erlang, Elixir and Gleam, on average",
  "home.averagedOverTheWhole":
    "Averaged over the whole suite. {slower} of the {n} programs are still slower than in Elixir; they're at the bottom of the chart.",
  "home.readTheOverview": "Read the overview",
  "home.orWithHomebrewWhich":
    "Or with Homebrew, which also installs Tey to switch between Kex versions.",
  "home.thatsTheWholeProgram": "That’s the whole program.",

  // home.showcase
  "home.showcase.patternMatching": "Pattern matching",
  "home.showcase.patternMatchingBlurb":
    "The first matching case wins. An underscore matches any value.",
  "home.showcase.sumTypes": "Sum types",
  "home.showcase.sumTypesBlurb": "The compiler checks that the match covers all three cases.",
  "home.showcase.chaining": "Chaining",
  "home.showcase.chainingBlurb":
    "value.f(arg) is the same call as f(value, arg), so plain functions chain.",
  "home.showcase.traits": "Traits",
  "home.showcase.traitsBlurb": "Traits let unrelated types share behaviour.",
  "home.showcase.operators": "Operators",
  "home.showcase.operatorsBlurb": "Operators are ordinary functions, defined in a make block.",
  "home.showcase.units": "Units",
  "home.showcase.unitsBlurb":
    "Measurements carry their unit, and dividing them gives the right one.",
  "home.showcase.processes": "Processes",
  "home.showcase.processesBlurb": "Lightweight processes communicate by passing messages.",
  "home.showcase.dates": "Dates",
  "home.showcase.typedServer": "Typed server",
  "home.showcase.webServer": "Web server",

  // installCommand
  "installCommand.macosAndLinuxNeeds": "macOS and Linux, needs Erlang/OTP 27 or later",
  "installCommand.copyInstallCommand": "Copy install command",
  "installCommand.viewTheScript": "view the script",
  "installCommand.otherWaysToInstall": "other ways to install",

  // editor
  "editor.show": "Show",
  "editor.pointAtAName": "Point at a name to see its type, as in the editor.",
  "editor.showInTheEditor": "Show in the editor",
  "editor.errors": "Errors",
  "editor.completion": "Completion",

  // agent
  "agent.replay": "Replay",
  "agent.claudeCodeSession": "Claude Code session",

  // bench
  "bench.versus": "Kex vs {rival}",
  "bench.level": "Level with {rival}",
  "bench.geomean": "Geomean of {n} benchmarks, {date}",
  "bench.trend": "Speed relative to {rival} over {n} daily sessions: from {first} on {firstDate} to {last} on {lastDate}.",
  "bench.comparedWith": "Compared with",
  "bench.slower": "slower",
  "bench.sameSpeed": "same speed",
  "bench.faster": "faster",
  "bench.eachRoundRunsIn":
    "Each round runs in shuffled order on the same GitHub Actions Ubuntu runner. The overall comparison uses the geometric mean of the median time ratios for each program.",
  "bench.compareKexWith": "Compare Kex with",
  "bench.kexAgainstRivalPer": "Kex against {rival}, per benchmark",
  "bench.average": "average",
  "bench.nameSpeedThanRival": "{name}: {speed} than {rival}, {otherSpeed} than {other}",
  "bench.nPrograms": "{n} programs.",
  "bench.fullResultsOnBench": "Full results on bench.kex.run",

  // code
  "code.copy": "Copy",
  "code.copyCode": "Copy code",
  "code.copied": "Copied",
  "code.pasteToRepl": "Paste to REPL",
  "code.platform": "Platform",
  "code.openInPlayground": "Open in Playground",
  "code.playground": "Playground",

  // install
  "install.onMacosOrLinux":
    "On macOS or Linux, run this command to install Tey and the latest stable version of Kex. You’ll need Erlang/OTP 27 or later. Linux also requires glibc 2.38 or later.",
  "install.followTheInstallersInstructions":
    "Follow the installer’s instructions to add Tey to your <code>PATH</code>, then run <code>kex --version</code>.",
  "install.needADifferentVersion": "Need a different version?",
  "install.theBrewInstallAbove":
    "The brew install above includes <strong>Tey</strong>, which swaps Kex versions for you:",
  "install.teyKexInstallAlone":
    "<code>tey kex install</code> alone gets you the newest stable release; <code>tey kex install --pre</code> gets pre-releases.",
  "install.buildFromSource": "Build from source",
  "install.forContributorsPackagersOr":
    "For contributors, packagers, or anyone who prefers a self-built binary. For a prebuilt release, use the install script above.",
  "install.cloneTheRepo": "Clone the repo",
  "install.installDependencies": "Install dependencies",
  "install.build": "Build",
  "install.runIt": "Run it",
  "install.installTheBinaryOptional": "Install the binary (optional)",
  "install.copiesTheBuiltBinary":
    "Copies the built binary and standard library to a path on your <code>PATH</code>. It intentionally does not build as root.",
  "install.makeTargets": "Make targets",
  "install.installationKex": "Installation | Kex",
  "install.installKexAndTey":
    "Install Kex and Tey with the install script or Homebrew, run Kex in Docker, or build from source.",
  "install.installKex": "Install Kex",
  "install.latestStableRelease": "Latest stable release:",
  "install.setsUpTeyWhich":
    "Sets up Tey, which installs and manages Kex versions. macOS and Linux.",
  "install.noInstallRunsKex": "No install. Runs Kex in a container you throw away after.",
  "install.buildTheCompiler": "build the compiler",
  "install.runAKexFile": "run a .kex file",
  "install.startTheRepl": "start the REPL",
  "install.cUnitTests": "C++ unit tests",
  "install.languageSpecs": "language specs",
  "install.semanticAnalysisOnly": "semantic analysis only",
  "install.parseAllExamples": "parse all examples",
  "install.removeBuildArtifacts": "remove build artifacts",

  // examples
  "examples.hello": "Hello, world",
  "examples.helloTagline": "Your first Kex program, prints 'Hello, world!' to the console.",
  "examples.dates": "Dates",
  "examples.datesTagline": "Adding a month to January 31 lands on the last day of February.",
  "examples.generics": "Generics",
  "examples.genericsTagline": "One implementation of swap works for any pair of types.",
  "examples.fact": "Pattern matching with functions",
  "examples.factTagline":
    "One clause for 1 and one for every other number. The first one that matches runs.",
  "examples.makepat": "Pattern matching on the first parameter",
  "examples.makepatTagline": "The pattern after @ matches the value in front of the dot.",
  "examples.vectors": "Records, operators, chaining",
  "examples.vectorsTagline":
    "Define a record, give it functions with make, overload + and *, and chain the calls.",
  "examples.fizzbuzz": "Pattern matching as control flow",
  "examples.fizzbuzzTagline": "FizzBuzz by matching on both remainders at once.",
  "examples.result": "Result and .try",
  "examples.resultTagline":
    "A function that can fail returns a Result. Inside another one, .try takes the value out or returns the error right there.",
  "examples.purity": "Pure vs foul",
  "examples.purityTagline": "compute is pure. Calling IO.printLine makes report a foul function.",
  "examples.currying": "Currying & partial application",
  "examples.curryingTagline":
    "The tilde ~ takes a function without calling it. Arguments after it are filled in from the left, and _ leaves one open.",
  "examples.traits": "Traits with defaults",
  "examples.traitsTagline":
    "A trait with a default function. Each type implements the rest, and can replace the default.",
  "examples.mutation": "Local mutation with var and !",
  "examples.mutationTagline":
    "! gives a var the new value that the function returns. It can't be used on a let.",
  "examples.router": "Routing with a block",
  "examples.routerTagline": "The get function passes the path to a block and returns its result.",
  "examples.mandelbrot": "Mandelbrot set",
  "examples.mandelbrotTagline":
    "How many steps each point takes to escape decides its character. The loop is a function that calls itself.",
  "examples.simpleMandelbrot": "Mandelbrot with complex numbers",
  "examples.simpleMandelbrotTagline":
    "The same set in a dozen lines. Complex numbers use the ordinary + and *.",
  "examples.menu": "A block as a list",
  "examples.menuTagline":
    "Block<[String]> collects each line of the block into a list. A line with an if is left out when it's false.",
  "examples.christmas": "Dates and cultures",
  "examples.christmasTagline": "Add days or hours with plain numbers, then ask what day it is.",
  "examples.orders": "Sum types",
  "examples.ordersTagline":
    "One clause per state of the order. Leave one out and it doesn’t compile.",
  "examples.kettle": "Units of measure",
  "examples.kettleTagline":
    "Power times time is energy, and the compiler works that out. Adding a kilowatt to a minute doesn’t compile.",
  "examples.tab": "Make",
  "examples.tabTagline":
    "Functions on a record go in a make block. Call one with ! and it mutates the var; only a var takes it.",
  "examples.functor": "Higher-kinded types",
  "examples.functorTagline":
    "One function for anything you can map over, including your own types.",
  "examples.monad": "Monads",
  "examples.monadTagline":
    "Optionals stop at None, results at the first Error, and lists try every pair. Same function.",
  "examples.capabilities": "Capabilities",
  "examples.capabilitiesTagline":
    "Inside the with block, Notes.load asks FakeNotes instead of reading a file. The greeting function doesn't change.",
  "examples.brew": "Processes",
  "examples.brewTagline":
    "Each drink brews in its own process, so three take as long as the slowest.",
  "examples.shoppingList": "Typed server",
  "examples.shoppingListTagline": "An OTP server whose calls are type-checked.",
  "examples.aTourOfKex": "A tour of Kex through short, self-contained snippets",
  "examples.all": "All",
  "examples.examplesKex": "Examples | Kex",
  "examples.aTourOfKex2": "A tour of Kex through runnable examples",
  "examples.examples": "Examples",
  "examples.countOne": "{n} example",
  "examples.count": "{n} examples",

  // examples.category
  "examples.category.Basics": "Basics",
  "examples.category.Types": "Types",
  "examples.category.Control": "Control",
  "examples.category.Effects": "Effects",
  "examples.category.DSL": "DSL",

  // playground
  "playground.writeRunAndShare": "Write, run and share Kex programs, on the real interpreter",
  "playground.openAnExample": "Open an example",
  "playground.saveAsNew": "Save as new",
  "playground.share": "Share",
  "playground.loading": "loading…",
  "playground.output": "output",
  "playground.running": "running…",
  "playground.playgroundKex": "Playground | Kex",
  "playground.writeRunAndShare2":
    "Write, run and share Kex programs in your browser. Nothing to install.",
  "playground.playground": "Playground",
  "playground.openExample": "Open example…",
  "playground.noExampleFound": "No example matches.",
  "playground.editorLayout": "Editor layout",
  "playground.stackedOutputBelowEditor": "Stacked: output below editor",
  "playground.sideBySideOutput": "Side-by-side: output next to editor",
  "playground.run": "Run",
  "playground.saveTheCurrentBuffer": "Save the current buffer as a new program",
  "playground.clear": "Clear",
  "playground.programs": "Programs",
  "playground.newProgram": "New program",
  "playground.idlePressRun": "(idle, press Run)",
  "playground.toRunSavedTabs": "to run · saved tabs persist · Share copies a link.",

  // repl
  "repl.theRealKexInterpreter":
    "The real Kex interpreter in your browser! Follow the tutorial on the right, or just start typing.",
  "repl.loading": "loading…",
  "repl.try12A":
    "Try <code>1 + 2</code>, a multi-line <code>do … end</code> block, or Tab-completion.",
  "repl.tutorial": "Tutorial",
  "repl.contents": "Contents",
  "repl.tryKexInYour":
    "Try Kex in your browser. Follow the tutorial next to the REPL, or just start typing.",
  "repl.fontSizeCtrlCmd": "Font size (Ctrl/Cmd ± / 0)",
  "repl.decreaseFontSize": "Decrease font size",
  "repl.increaseFontSize": "Increase font size",
  "repl.resetRepl": "Reset REPL",
  "repl.resetReplFreshSession": "Reset REPL: fresh session, clear screen",
  "repl.expandRepl": "Expand REPL",
  "repl.prev": "Prev",
  "repl.next": "Next",

  // tutorial.nav
  "tutorial.nav.basics": "Basics",
  "tutorial.nav.coreLanguage": "Core language",
  "tutorial.nav.buildingThings": "Building things",
  "tutorial.nav.helloKex": "Hello, Kex!",
  "tutorial.nav.variables": "Variables & types",
  "tutorial.nav.functions": "Functions",
  "tutorial.nav.patternMatching": "Pattern matching",
  "tutorial.nav.records": "Records & Result",
  "tutorial.nav.make": "Attaching behavior with make",
  "tutorial.nav.chaining": "Function chaining",
  "tutorial.nav.purity": "Purity",
  "tutorial.nav.lists": "Lists & maps",
  "tutorial.nav.conditions": "Conditions",
  "tutorial.nav.traits": "Traits",
  "tutorial.nav.processes": "Typed processes",
  "tutorial.nav.smallProject": "A small project",

  // tutorial.chaining
  "tutorial.chaining.functionChaining": "Function chaining",
  "tutorial.chaining.becauseXFIs":
    "Because <code>x.f()</code> is just <code>f(x)</code>, you can chain calls left to right. Each function takes the previous result as its first argument. This one filters a list, then maps it, then adds it up:",
  "tutorial.chaining.filterKeepsTheEven":
    "<code>filter</code> keeps the even numbers (<code>[2, 4]</code>), <code>map</code> squares each (<code>[4, 16]</code>), and <code>sum</code> adds them (<code>20</code>). The original list stays the same.",
  "tutorial.chaining.theSameDotWorks":
    "The same dot works on strings and ranges too. A sentence becomes a word count in one line:",

  // tutorial.functions
  "tutorial.functions.functions": "Functions",
  "tutorial.functions.functionsAreAlsoDefined":
    "Functions are also defined with <code>let</code> similarly to value bindings, but they can also take arguments and have function bodies, which can contain multiple expressions:",
  "tutorial.functions.toCallThemYou":
    "To call them you can use the standard <code>f(x)</code> syntax, or the dot form <code>x.f()</code>",
  "tutorial.functions.biggerFunctionsUsuallyConsist":
    "Bigger functions usually consist of multiple expressions, where the last one is the return value:",
  "tutorial.functions.youCanCreateFunctions":
    "You can create functions, without naming them, these are called <em>lambdas</em>. These are very useful; for example, you can pass these as parameters to other functions, as: <code>{ |args| body }</code>:",
  "tutorial.functions.theAboveGoesThrough":
    "The above goes through the list and applies the lambda to each element, returning a new list, doubling each element. The original list is unchanged, as Kex is immutable by default.",
  "tutorial.functions.thisOneOnThe":
    "This one on the other hand uses <code>filter</code> which keeps the ones for which the <em>lambda</em> returns true. Notice there are no loops here, you describe <em>what</em> to compute, and the list handles the iteration.",
  "tutorial.functions.whenALambdaJust":
    "When a lambda just calls one function on its argument, there's a shorthand: <code>&amp;.name</code> stands in for <code>{ |x| x.name }</code>. You'll see it a lot.",
  "tutorial.functions.toStringConvertsEach":
    `<code>.to(String)</code> converts each number to a string. Conversions can fail, so it returns an <code>Optional</code>: <code>Just(value)</code> if it worked, <code>None</code> if it didn't. <code>.or("")</code> takes the value out, or gives you <code>""</code> if there isn't one.`,

  // tutorial.helloKex
  "tutorial.helloKex.helloKex": "Hello, Kex!",
  "tutorial.helloKex.kexIsAFunctional":
    "Kex is a functional language. Values don't change unless you ask for it, you branch with pattern matching, and functions with side effects are marked. We'll go through each of these.",
  "tutorial.helloKex.butFirstLetsStart": "But, first let's start by printing a line:",
  "tutorial.helloKex.everyKexProgramHas":
    "Every Kex program has a <code>main</code> entry point, but the REPL (Read-Eval-Print-Loop) runs each line as you type it, so a bare expression just evaluates. Try editing the string and pressing Enter:",
  "tutorial.helloKex.inTheNextLine":
    "In the next line it will also print out the type next to the value, which is <code>String</code> in this case.",
  "tutorial.helloKex.youCanCallAny":
    "You can call any function with its first argument in front of a dot. <code>x.f()</code> and <code>f(x)</code> mean exactly the same thing. Kex has no separate methods, only functions.",
  "tutorial.helloKex.bothPrintOllehUse":
    'Both print <code>"olleh"</code>. Use whichever is easier to read.',

  // tutorial.make
  "tutorial.make.attachingBehaviorWithMake": "Attaching behavior with <code>make</code>",
  "tutorial.make.theresNoClassKeyword":
    "There's no class keyword in Kex. Behavior attaches to an existing type through <code>make</code> (including built-in types like <code>Integer</code>, <code>[X]</code>).",
  "tutorial.make.operatorsLikeCanAlso":
    "Operators like <code>+</code>, can also be defined, so <code>+</code> resolves per receiver type just like any other function:",
  "tutorial.make.insideMakeThisIs":
    "Inside <code>make</code>, <code>this</code> is the receiver, and <code>@field</code> is shorthand for <code>this.field</code>. You can add as many functions and operators as you like. There's no inheritance.",
  "tutorial.make.youCanAlsoDo":
    "You can also do pattern matching on the receiver in <code>make</code> clauses, using the <code>@</code> character for the match specifier:",

  // tutorial.patternMatching
  "tutorial.patternMatching.patternMatching": "Pattern matching",
  "tutorial.patternMatching.patternMatchingIsOne":
    "Pattern matching is one way to branch in Kex. A <code>match</code> expression lists <em>arms</em>, a shape on the left, its result on the right. The first arm whose shape fits is the one that runs.",
  "tutorial.patternMatching.isTheWildcardIt":
    "<code>_</code> is the wildcard: it matches anything, so it works as a catch-all. Arms are tried top to bottom, so put specific cases before general ones.",
  "tutorial.patternMatching.patternsCanAlsoTake":
    "Patterns can also take a value apart, which is called <strong>destructuring</strong>. Here the two halves of a tuple end up in <code>a</code> and <code>b</code>.",
  "tutorial.patternMatching.itWorksOnAn":
    "It works on an Optional too, when you want to do something different if the value is missing:",
  "tutorial.patternMatching.patternMatchingIsntLimited":
    "Pattern matching isn't limited to <code>match</code>. A function can be defined in multiple <strong>clauses</strong>, each matching a different shape of argument. Clauses are tried top to bottom, same as match arms:",
  "tutorial.patternMatching.aTrailingWhenAdds":
    "A trailing <code>when</code> adds a condition. The arm only runs if that is true too:",

  // tutorial.purity
  "tutorial.purity.purity": "Purity",
  "tutorial.purity.functionsInKexAre":
    "Functions in Kex are <strong>pure</strong> by default: the same input always yields the same output, and calling them changes nothing about the outside world. So you can understand a function without looking at the rest of the program.",
  "tutorial.purity.anythingWithASide":
    "Anything with a side effect, like printing, reading a file or using the network, has to go in a <code>foul</code> function. <em>Pure code cannot call foul code</em>, and the type checker gives you an error if it tries.",
  "tutorial.purity.forgotten":
    "This function prints, but it isn't marked. The REPL on this page doesn't check that, so here is what the compiler says:",
  "tutorial.purity.fix": "Write <code>foul</code> instead of <code>let</code>, and it compiles:",
  "tutorial.purity.theReplsTopLevel":
    "The REPL's top level (and every <code>main</code>) is implicitly foul, so you can print from here. In a real program it's best to keep the IO in a few small <code>foul</code> functions and leave the rest pure.",
  "tutorial.purity.readingInputIsA":
    "Reading input is a side effect too. Click paste and answer the prompt:",

  // tutorial.records
  "tutorial.records.recordsResult": "Records &amp; Result",
  "tutorial.records.kexModelsDataDirectly":
    "Kex models data directly. A <code>record</code> is a product type. Named, typed fields, built with braces:",
  "tutorial.records.aTypeUnionDescribes":
    "A <code>type</code> union describes a value that's one of several shapes. Match on it exactly like you matched <code>Just</code>/<code>None</code> in the last lesson:",
  "tutorial.records.resultIsAUnion":
    "<strong>Result</strong> is a union built into the prelude (the standard library of Kex) for functions that can fail: <code>Ok(value)</code> or <code>Error(reason)</code>. Write it as either <code>Result&lt;T, E&gt;</code> or you can use the syntax sugar <code>T or! E</code> in a signature.",
  "tutorial.records.theErrorIsAn":
    "The error is an ordinary value, not an exception, so you can handle both cases with <code>match</code>, like you did with <code>None</code>.",

  // tutorial.lists
  "tutorial.lists.title": "Lists &amp; maps",
  "tutorial.lists.list": "A list holds any number of values of one type:",
  "tutorial.lists.first":
    "<code>first</code> returns an Optional, because the list could be empty:",
  "tutorial.lists.adding":
    "Adding to a list gives you a new one. <code>[x | list]</code> puts a value in front, and <code>...</code> copies a whole list into another:",
  "tutorial.lists.map":
    "<code>drinks</code> itself still has three items. A <strong>map</strong> finds a value by its key, and it might not be there either:",
  "tutorial.lists.put": "<code>put</code> returns a new map too:",

  // tutorial.conditions
  "tutorial.conditions.title": "Conditions",
  "tutorial.conditions.thenElse":
    "For a short choice, write <code>then</code> and <code>else</code> after the condition:",
  "tutorial.conditions.ifElse":
    "For more cases there is <code>if</code>, <code>elif</code> and <code>else</code>. An <code>if</code> has a value too: the last expression of the branch that runs.",
  "tutorial.conditions.guard":
    "An <code>if</code> can also come after a <code>return</code>, to leave a function early:",
  "tutorial.conditions.operators":
    "A condition has to be a <code>Bool</code>, so a number or an empty list doesn't count as true or false. Combine them with <code>&amp;&amp;</code> and <code>||</code>, and negate with <code>!</code>.",

  // tutorial.traits
  "tutorial.traits.title": "Traits",
  "tutorial.traits.trait":
    "A <strong>trait</strong> lists the functions a type must have. It can also bring some of its own, like <code>describe</code> here:",
  "tutorial.traits.implement":
    "A type implements it in a <code>make</code> block. <code>Rectangle</code> only has to say what its area is:",
  "tutorial.traits.override": "Another type can replace the default with its own version:",
  "tutorial.traits.argument":
    "A function can ask for a trait instead of a type. This one takes any two shapes:",

  // tutorial.processes
  "tutorial.processes.title": "Typed processes",
  "tutorial.processes.process":
    "Kex programs are made of small processes that send each other messages. A <code>serving</code> block turns a record into one. The record is its state, and each <code>slot</code> is a message it accepts:",
  "tutorial.processes.slots":
    "<code>new.count</code> is the count in the process's next state. Start one with <code>Process.spawn</code>, then call it like anything else:",
  "tutorial.processes.result":
    "The answers are Results, because a process can stop or take too long to reply. When a default is good enough, use <code>.or</code>:",
  "tutorial.processes.types":
    `The messages have types too. In a program, <code>counter.add("two")</code> doesn't compile.`,

  // tutorial.smallProject
  "tutorial.smallProject.title": "A small project",
  "tutorial.smallProject.receipt":
    "Let's print a receipt, using what you've seen so far. First the data: what was bought, and how it was paid for.",
  "tutorial.smallProject.total": "The total takes the price of each item and adds them up:",
  "tutorial.smallProject.lines":
    "The receipt has a line for each item, then the total and the payment. <code>match</code> has to cover both ways of paying:",
  "tutorial.smallProject.order": "Now make an order and print it:",
  "tutorial.smallProject.end":
    "All of these functions are pure, and only the last line prints. You've now seen most of what you need to start writing Kex. There are more programs among the <a>examples</a>, and you can write your own in the <a2>playground</a2>.",

  // tutorial.variables
  "tutorial.variables.variablesTypes": "Variables &amp; types",
  "tutorial.variables.valuesAreBoundVia":
    "Values are bound via <code>let</code>. Kex infers the type and the REPL prints it after the colon, <code>name</code> is a <code>String</code>, <code>count</code> an <code>Integer</code>, with no annotations needed.",
  "tutorial.variables.aLetCantBe":
    "A <code>let</code> can't be reassigned. When you need something that changes, reach for <code>var</code> instead and then you can give it a new value:",
  "tutorial.variables.theresNoNullIn":
    "There's no <code>null</code> in Kex. A value that might be missing is an <strong>Optional&lt;T&gt;</strong> which is usually shortened to <strong><code>T?</code></strong>. It can either be <code>Just(value)</code> or <code>None</code>. The function <code>.or(default)</code> unwraps it, falling back when it's empty.",
  "tutorial.variables.oneMoreEverydayType":
    "One more everyday type: <code>1..10</code> is a <strong>range</strong> (<strong><code>Range&lt;Integer&gt;</code></strong> in this example), every integer from 1 to 10 without allocating a list up front. Turn it into one with <code>.to(List)</code>, or work with it lazily using the same <code>map</code>, <code>filter</code> and <code>sum</code> functions you'll meet next.",

  // client
  "client.copied": "Copied!",
  "client.copyTheSelectedCommand": "Copy the selected command",
  "client.idlePressRun": "(idle, press Run)",
  "client.untitled": "Untitled",
  "client.nameUnsaved": "{name} (unsaved)",
  "client.closeName": "Close {name}",
  "client.discardNameThisCant": `Discard "{name}"? This can't be undone.`,
  "client.deleteNameThisCant": `Delete "{name}"? This can't be undone.`,
  "client.nameCopy": "{name} copy",
  "client.shared": "Shared",
  "client.linkCopied": "Link copied!",
  "client.ready": "ready",
  "client.failedToLoadReset": "failed to load, reset to retry",
  "client.loading": "loading…",
  "client.collapseRepl": "Collapse REPL",
  "client.expandRepl": "Expand REPL",
  "client.noOutput": "(no output)",
  "client.emptyProgram": "(empty program)",
  "client.running": "running…",
  "client.error": "error",
  "client.input": "Input:",
  "client.failedToLoadThe": "failed to load the kex interpreter.",
};

export default en;
