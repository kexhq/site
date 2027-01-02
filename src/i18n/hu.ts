import type { Key } from "./index";

/**
 * Hungarian, with the same keys as ./en.ts.
 *
 * Tags carry no attributes: links and classes are in the page, on its
 * <T id="…" a={{ href: … }} />. `client.*` is what scripts in the browser say.
 *
 * Kex has no methods, so there is no "metódus" here either: only "függvény".
 */
const hu: Record<Key, string> = {
  // site
  "site.aBiscuitWithA":
    "Egy keksz, amelynek a sarkából egy K alakot haraptak ki, mellette a Kex programming language felirat.",
  "site.skipToContent": "Ugrás a tartalomra",

  // nav
  "nav.examples": "Példák",
  "nav.docs": "Dokumentáció",
  "nav.install": "Telepítés",
  "nav.repl": "REPL",
  "nav.playground": "Játszótér",
  "nav.kexHome": "kex kezdőlap",
  "nav.primary": "Fő navigáció",
  "nav.darkMode": "Sötét mód",
  "nav.toggleDarkMode": "Sötét mód be- és kikapcsolása",
  "nav.toggleMenu": "Menü megnyitása",
  "nav.mobile": "Mobil",

  // footer
  "footer.typeLikeHaskellCode":
    "Típusos, mint a Haskell, olvasható, mint a Ruby, skálázható, mint az Erlang. Ha kell, mutábilis, alapesetben immutábilis.",
  "footer.learn": "Tanulás",
  "footer.examples": "<a>Példák</a>",
  "footer.project": "Projekt",
  "footer.install": "<a>Telepítés</a>",
  "footer.github": "<a>GitHub</a>",
  "footer.reportABug": "<a>Hibabejelentés</a>",
  "footer.reference": "Referencia",
  "footer.syntax": "<a>Szintaxis</a>",
  "footer.types": "<a>Típusok</a>",
  "footer.errorsWarnings": "<a>Hibák és figyelmeztetések</a>",
  "footer.mitLicense": "<a>MIT licenc</a>",
  "footer.docs": "Dokumentáció",
  "footer.releases": "Kiadások",
  "footer.prelude": "Prelude",

  // home
  "home.benchmarks": "Mérések",
  "home.pragmaticallyFunctional": "Pragmatikusan <br> funkcionális.",
  "home.kexReadsLikeRuby":
    "A Kex statikusan típusos, többparadigmás nyelv a BEAM-re. A funkcionális programozásra helyezi a hangsúlyt, a szintaxisa pedig a Rubyéra hasonlít. A tisztán funkcionális kód jól láthatóan elkülönül a mellékhatásokat használóktól, így a kód kiszámíthatóbb.",
  "home.anOtpServerWhose":
    "OTP-szerver, amelynek a hívásait is ellenőrzi a fordító. <a>Hasonlítsd össze az Elixir, az Erlang és a Gleam változattal.</a>",
  "home.runThisLocallyWith":
    "Ezt a gépeden futtathatod a <a>Rodolfóval</a>. A <code>/hello/Ada</code> kérésre ezt válaszolja: <code>Hello, Ada!</code>",
  "home.whyKex": "Miért a Kex?",
  "home.whyPlatform":
    "A Kex statikusan típusos, könnyen olvasható nyelvet ad a BEAM platformhoz, amelyben a mellékhatások jól láthatóan elkülönülnek. Modern hibaüzeneteket, IDE- és AI-eszközöket hoz egy már kiforrott, hibatűrő ökoszisztémába.",
  "home.whyTypes":
    "A típusrendszerét a Haskell ihlette. Található benne valódi algebrai adattípus, magasabb rendű típus, monád és operátor-túlterhelés, de emellett még többet is hoz, például általános függvénytúlterhelést és traiteket. A mellékhatások is kicsit mások: a <code>foul</code> kulcsszó jelöli őket, nem a típus része.",
  "home.whyRuby":
    "A Ruby örökségének köszönhetően tömör, könnyen érthető kódot írhatsz, és modern, mindennel felszerelt standard könyvtárat kapsz hozzá. A blokkokkal kifejező DSL-eket készíthetsz, amelyekben az adatot kódként írod le. A Rubyval szemben sok mindent már fordításkor optimalizál, a széles körben használt, hordozható BEAM VM formátumára fordul, és átlagosan az Erlangnál és az Elixirnél is gyorsabb.",
  "home.whyTey":
    "A csomagkezelője, a Tey nagy monorepókkal is elbír, és közben a fordító verzióit is kezeli.",
  "home.whatComesWithIt":
    "Minden, ami szükséges",
  "home.languageServer": "<a>Nyelvi szerver</a>",
  "home.completionTypesOnHover":
    "Kódkiegészítés, típusmutatás, gyors refaktorálás és tesztböngésző VS Code-hoz, Neovimhez és LLM-ekhez.",
  "home.repl": "<a>REPL</a>",
  "home.showsTheTypeOf":
    "Próbálgasd a kódodat egy egyszerű read-eval-print loopban.",
  "home.testRunner": "<a>Tesztfuttató</a>",
  "home.specsWithMocksFor":
    "Specifikációk, mockolható fájlrendszerrel, környezeti változókkal, időkezeléssel és hálózattal.",
  "home.standardLibrary": "<a>Standard könyvtár</a>",
  "home.httpClientAndServer":
    "Teljes könyvtár a mindennapi feladatokhoz, többek között HTTP-klienssel és -szerverrel, WebSockettel, TCP-vel, UDP-vel, TLS-sel és DNS-sel.",
  "home.erlangAndElixir": "<a>Erlang és Elixir</a>",
  "home.callAnyModuleAs":
    "Az <em>Erlang</em>- és <em>Elixir</em>-kód a <code>BEAM</code> pszeudomodulon át érhető el, például: <code>BEAM.lists</code> vagy <code>BEAM.Elixir.Enum</code>. A Kex node-ok ugyanúgy állnak klaszterbe, mint bármelyik BEAM node.",
  "home.codingAgents": "<a>Kódoló ágensek</a>",
  "home.kexSkillPrintsA":
    "A fordítóba beépített skill a <code>kex --skill</code> parancson keresztül. Ezzel az LLM-ek akkor is tudnak dolgozni a kódoddal, ha korábban nem ismerték a Kexet. A <code>kex --check --json</code> géppel olvasható hibaüzeneteket ad.",
  "home.pureAndFoul":
    "Tisztán funkcionális és mellékhatásos kód",
  "home.aFunctionThatReads":
    "A Kexben alapból minden függvény tisztán funkcionális, és nincs mellékhatása. A legtöbb programnak valahogy kapcsolódnia kell a külvilághoz: fájlt olvas, megnézi az időt, vagy a hálózaton kommunikál. Az ilyen függvényeket expliciten a <code>foul</code> kulcsszóval kell ellátni. A következő példa bemutatja, hogyan kezeli az ilyen helyzeteket a Kex fordító:",
  "home.aCheckoutAddsUp":
    "A kosár egyszerű összeadással kiszámolja a végösszeget. Ugyanazokra az árakra mindig ugyanaz jön ki, és az árakon kívül semmi más nem kell hozzá:",
  "home.thenTheCafWants":
    "Aztán a kávézó happy hourt szeretne, és valaki olyan kódot ír a <code>total</code>-ba, amely már az időtől függ:",
  "home.changeLetToFoul":
    "A javításhoz a <code>let</code>-et <code>foul</code>-ra kell átírni, és lefordul. A szignatúrából most már látszik, hogy a <code>total</code>-nak a külvilágból is kell valami, és ami meghívja, annak is <code>foul</code>-nak kell lennie, egészen a legfelső szintig.",
  "home.testingItNeedsNo":
    "A teszteléshez nem kell külön mock könyvtár. A <code>with</code> kulcsszóval egyetlen blokk idejére egy bizonyos időpillanattal tesztelhető a függvény:",
  "home.theCompilerChecksMore":
    "A fordító nem csak a mellékhatásokat ellenőrzi, hanem például azt is, hogy a minták minden esetet lefednek-e, a mértékegységeket és a <a>reguláris kifejezéseket</a>. Minden hibaüzenetnek van saját oldala az <a2>oops.kex.run</a2> címen.",
  "home.aShoppingListIn":
    "Típusos processzek",
  "home.aServingBlockTurns":
    'A <code>serving</code> blokk egy Kex rekordból típusos OTP <code>gen_server</code> szervert csinál. Minden <code>slot</code> egy üzenet, amelyet a processz elfogad. A listába csak szöveg kerülhet: írd át a <code>"coffee"</code>-t <code>42</code>-re, és a Kex és a Gleam változat fordítási hibát ad. Az Elixir és az Erlang változat elfogadja, és betesz egy számot a listába.',
  "home.with42InsteadOf":
    'Ha <code>"coffee"</code> helyett <code>42</code> áll ott (<a>KEXET-0491</a>):',
  "home.theLastLineIs":
    "Az utolsó sorban az <code>add</code> hibájából látszik a hívóoldali szignatúra. Minden hívás <code>Result</code>-ot ad vissza, mert lehet, hogy a szerver már leállt, vagy nem válaszol időben, és a fordító azt is megköveteli, hogy ez is kezelve legyen.",
  "home.dsls": "DSL és kódgenerálás fordítási időben",
  "home.dslsLead":
    "Blokkokkal saját domain-specifikus nyelvet készíthetsz a Kexen belül. A <a>kv86</a> egy Kexben írt PC-emulátor, ami beépítetten tartalmaz egy saját x86 assemblert.",
  "home.dslsProgram":
    "Ez a program a <code>Hello from Kex!</code> szöveget írja ki a PC képernyőjére indításkor. A <code>compiled</code> blokk már a program fordítása közben gépi kódot készít belőle. Alatta az látszik, amit az emulátor mutat bootoláskor.",
  "home.dslsDefinitions":
    "Az utasítások közönséges függvények, amelyek <code>Entry</code>-t adnak vissza. A <code>Block&lt;[Entry]&gt;</code> listába gyűjti a blokk sorait, az <code>assemble</code> pedig bájtokat készít a listából. <a>Nézd meg a teljes assemblert.</a>",
  "home.inYourEditor": "A szerkesztőben",
  "home.installKexForVs":
    "Telepítsd a <a>VS Code-bővítményt</a> vagy a <a2>Neovim-bővítményt</a2>, és a nyelvi szerver gépelés közben jelzi a hibákat, kiegészíti a kódot, és megmutatja a típusokat. Más szerkesztőkben a <code>kex --lsp</code> paranccsal indíthatod.",
  "home.withClaudeCode": "Claude Code-dal",
  "home.theKexPluginGives":
    "A <a>kex bővítménnyel</a> a Claude Code skillként megkapja a fordítóba épített Kex-útmutatót, a <code>.kex</code> fájlokhoz pedig a nyelvi szervert. Más ágensek a <code>kex --skill</code> paranccsal olvashatják el ugyanezt.",
  "home.builtWithKex": "Kexben készült",
  "home.installsKexSwitchesCompiler":
    "Az alapértelmezett csomag- és fordítókezelő. Vált a fordító verziói között, és kezeli a függőségeket és monorepókat.",
  "home.aFullStackWeb":
    "Full-stack webes keretrendszer live oldalakkal, validációval és bejelentkezéssel.",
  "home.aTypedQueryBuilder":
    "Típusos lekérdezésépítő migrációkkal. A lekérdezések fordítási időben készülnek el. Ugyanaz a kód fut SQLite-on és PostgreSQL-en.",
  "home.aSmallWebFramework": "Kis webes keretrendszer, a Sinatra mintájára.",
  "home.anI386PcEmulator":
    "i386-os PC-emulátor. Fut rajta az MS-DOS, a Windows 3.11 és a Prince of Persia.",
  "home.giveKexATry": "Próbáld ki a Kexet!",
  "home.thePlaygroundRunsIn":
    "A játszótér a böngésződben fut, nem kell hozzá semmit telepíteni. Ha a saját gépeden is szeretnéd, egyetlen parancs az egész.",
  "home.kexPragmaticallyFunctional": "Kex programozási nyelv",
  "home.kexIsAStatically":
    "A Kex statikusan típusos, többparadigmás nyelv a BEAM-re, amely a funkcionális programozásra helyezi a hangsúlyt. Próbáld ki a böngésződben a mintaillesztést, a mértékegységeket és a típusos OTP-szervereket.",
  "home.tryItInThe": "Próbáld ki a böngésződben",
  "home.readTheGuide": "Útmutató (angolul)",
  "home.latestRelease": "Legújabb kiadás",
  "home.examples": "Példák",
  "home.showTheServerIn": "Milyen nyelven mutassuk a szervert",
  "home.runTheseInClaude": "A bővítményt ezekkel a parancsokkal telepítheted Claude Code-ban.",
  "home.versus.title": "Kex, Gleam, Elixir és Erlang",
  "home.versus.lead": "Ez a táblázat összehasonlítja az egyes nyelveket egymással, kiváltképp, hogy mit kezdenek a fordítók ugyanazokkal a hibákkal. A <a>Kex vs Elixir</a> oldal részletesebben összehasonlítja a kettőt.",
  "home.versus.caption": "Kex 0.4.0, Gleam 1.19.2, Elixir {elixir} és Erlang/OTP 29 alapján.",
  "home.versus.syntax": "A szintaxis ihletője",
  "home.versus.ruby": "Ruby",
  "home.versus.rubyLoosely": "Ruby, lazábban",
  "home.versus.rust": "Rust",
  "home.versus.prolog": "Prolog",
  "home.versus.types": "Típusok",
  "home.versus.wrongType": "Rossz típusú argumentum",
  "home.versus.missingCase": "Kimaradt eset a mintaillesztésből",
  "home.versus.sideEffects": "Mellékhatások",
  "home.versus.wrongMessage": "Rossz üzenet egy szervernek",
  "home.versus.deadServer": "Már leállt szerver hívása",
  "home.versus.bitPatterns": "Mintaillesztés bináris adatra",
  "home.versus.compileTime": "Kód fordítási időben",
  "home.versus.compilesTo": "Mire fordul",
  "home.versus.packages": "Csomagok",
  "home.versus.stableSince": "Stabil",
  "home.versus.static": "Statikus, következtetve",
  "home.versus.gradual": "Fokozatos, következtetve",
  "home.versus.dynamic": "Dinamikus",
  "home.versus.compileError": "Fordítási hiba",
  "home.versus.warningWhenCertain": "Figyelmeztetés, ha biztosan hibás",
  "home.versus.crash": "Futás közben száll el",
  "home.versus.foul": "<code>foul</code> jelöli",
  "home.versus.notMarked": "Nincs jelölve",
  "home.versus.notChecked": "Nincs ellenőrizve",
  "home.versus.returnsResult": "<code>Error</code> a válasz",
  "home.versus.callerCrashes": "A hívó is elszáll",
  "home.versus.yes": "Van",
  "home.versus.no": "Nincs",
  "home.versus.compiledBlocks": "<code>compiled</code> blokkok",
  "home.versus.macros": "Makrók",
  "home.versus.beam": "BEAM",
  "home.versus.beamAndJavaScript": "BEAM, JavaScript",
  "home.versus.gitWithTey": "Gitből, Teyjel",
  "home.versus.hex": "Hex",
  "home.versus.notYet": "Még nem",
  "home.versus.year2024": "2024 óta",
  "home.versus.year2014": "2014 óta",
  "home.versus.the1990s": "Az 1990-es évek óta",
  "home.fasterThanErlangAnd": "Átlagosan gyorsabb, mint az Erlang és az Elixir",
  "home.fasterThanErlangElixirAndGleam": "Átlagosan gyorsabb, mint az Erlang, az Elixir és a Gleam",
  "home.averagedOverTheWhole":
    "Az összes program átlagában. A {n} programból {slower} még lassabb, mint Elixirben; ezek a grafikon alján vannak.",
  "home.readTheOverview": "Áttekintés (angolul)",
  "home.orWithHomebrewWhich":
    "Vagy Homebrew-val. Ez a Teyt is telepíti, amellyel válthatsz a Kex verziói között.",
  "home.thatsTheWholeProgram": "Helló világ!",

  // home.showcase
  "home.showcase.patternMatching": "Mintaillesztés",
  "home.showcase.patternMatchingBlurb":
    "Az első illeszkedő ág nyer. Az aláhúzás bármire illeszkedik.",
  "home.showcase.sumTypes": "Összegtípusok",
  "home.showcase.sumTypesBlurb": "A fordító ellenőrzi, hogy a minták mindhárom esetet lefedik-e.",
  "home.showcase.chaining": "Láncolás",
  "home.showcase.chainingBlurb":
    "A value.f(arg) ugyanaz a hívás, mint az f(value, arg), így bármelyik függvény láncolható.",
  "home.showcase.traits": "Traitek",
  "home.showcase.traitsBlurb":
    "Traitekkel hasonló viselkedések gyűjthetők össze, melyeket különféle típusok implementálhatnak.",
  "home.showcase.operators": "Operátorok",
  "home.showcase.operatorsBlurb":
    "Az operátorok közönséges függvények, egy make blokkban megadva.",
  "home.showcase.units": "Mértékegységek",
  "home.showcase.unitsBlurb":
    "A mennyiség magával viszi a mértékegységét, és osztáskor is a helyes egység jön ki.",
  "home.showcase.processes": "Processzek",
  "home.showcase.processesBlurb": "A könnyű processzek üzenetekkel kommunikálnak egymással.",
  "home.showcase.dates": "Dátumok",
  "home.showcase.typedServer": "Típusos szerver",
  "home.showcase.webServer": "Webszerver",

  // installCommand
  "installCommand.macosAndLinuxNeeds": "macOS és Linux, Erlang/OTP 27 vagy újabb kell hozzá",
  "installCommand.copyInstallCommand": "Telepítőparancs másolása",
  "installCommand.viewTheScript": "a telepítő kódja",
  "installCommand.otherWaysToInstall": "más telepítési módok",

  // editor
  "editor.show": "Mutasd:",
  "editor.pointAtAName":
    "Vidd az egeret egy név fölé, és látod a típusát, ahogy a szerkesztőben is.",
  "editor.showInTheEditor": "Mit mutasson a szerkesztő",
  "editor.errors": "Hibák",
  "editor.completion": "Kiegészítés",

  // agent
  "agent.replay": "Újrajátszás",
  "agent.claudeCodeSession": "Claude Code munkamenet",

  // bench
  "bench.versus": "Kex és {rival}",
  "bench.level": "Ugyanolyan gyors, mint az {rival}",
  "bench.geomean": "{n} program mértani közepe, {date}",
  "bench.trend": "Sebesség az {rival} nyelvhez képest {n} napi mérés alapján: {firstDate}: {first}, {lastDate}: {last}.",
  "bench.comparedWith": "Összehasonlítva:",
  "bench.slower": "lassabb",
  "bench.sameSpeed": "ugyanolyan gyors",
  "bench.faster": "gyorsabb",
  "bench.eachRoundRunsIn":
    "Minden kör véletlen sorrendben fut, ugyanazon az Ubuntus GitHub Actions gépen. Az összesített eredmény a programonkénti mediánidők arányának mértani közepe.",
  "bench.compareKexWith": "Mivel hasonlítsuk össze a Kexet",
  "bench.kexAgainstRivalPer": "A Kex és az {rival} programonként",
  "bench.average": "átlag",
  "bench.nameSpeedThanRival": "{name}: {speed}, mint az {rival}, {otherSpeed}, mint az {other}",
  "bench.nPrograms": "{n} program.",
  "bench.fullResultsOnBench": "A teljes eredmény a bench.kex.run oldalon",

  // code
  "code.copy": "Másolás",
  "code.copyCode": "Kód másolása",
  "code.copied": "Másolva",
  "code.pasteToRepl": "Beillesztés a REPL-be",
  "code.platform": "Platform",
  "code.openInPlayground": "Megnyitás a játszótéren",
  "code.playground": "Játszótér",

  // install
  "install.onMacosOrLinux":
    "macOS-en vagy Linuxon ezzel a paranccsal telepítheted a Teyt és a Kex legújabb stabil verzióját. Erlang/OTP 27 vagy újabb kell hozzá, Linuxon pedig glibc 2.38 vagy újabb is.",
  "install.followTheInstallersInstructions":
    "Kövesd a telepítő utasításait, hogy a Tey bekerüljön a <code>PATH</code>-ba, aztán futtasd ezt: <code>kex --version</code>.",
  "install.needADifferentVersion": "Másik verzió kell?",
  "install.theBrewInstallAbove":
    "A fenti brew-s telepítésben benne van a <strong>Tey</strong>, amely a Kex verziói között vált:",
  "install.teyKexInstallAlone":
    "A <code>tey kex install</code> önmagában a legújabb stabil kiadást telepíti, a <code>tey kex install --pre</code> az előzetes kiadásokat is.",
  "install.buildFromSource": "Fordítás forrásból",
  "install.forContributorsPackagersOr":
    "Ha közreműködnél, csomagot készítenél, vagy egyszerűen magad szeretnéd lefordítani. Kész kiadáshoz használd a fenti telepítőt.",
  "install.cloneTheRepo": "Klónozd a repót",
  "install.installDependencies": "Telepítsd a függőségeket",
  "install.build": "Fordítás",
  "install.runIt": "Futtasd",
  "install.installTheBinaryOptional": "Telepítsd a lefordított programot (nem kötelező)",
  "install.copiesTheBuiltBinary":
    "A lefordított programot és a standard könyvtárat olyan helyre másolja, amely benne van a <code>PATH</code>-ban. Rootként szándékosan nem fordít.",
  "install.makeTargets": "Make-célok",
  "install.installationKex": "Telepítés | Kex",
  "install.installKexAndTey":
    "Telepítsd a Kexet és a Teyt a telepítővel vagy Homebrew-val, futtasd Dockerben, vagy fordítsd le forrásból.",
  "install.installKex": "A Kex telepítése",
  "install.latestStableRelease": "Legújabb stabil kiadás:",
  "install.setsUpTeyWhich": "A Teyt telepíti, amely a Kex verzióit kezeli. macOS és Linux.",
  "install.noInstallRunsKex":
    "Nem kell telepíteni. A Kex egy konténerben fut, amelyet utána eldobhatsz.",
  "install.buildTheCompiler": "a fordítóprogram lefordítása",
  "install.runAKexFile": "egy .kex fájl futtatása",
  "install.startTheRepl": "a REPL indítása",
  "install.cUnitTests": "C++ egységtesztek",
  "install.languageSpecs": "nyelvi specek",
  "install.semanticAnalysisOnly": "csak szemantikai elemzés",
  "install.parseAllExamples": "az összes példa elemzése",
  "install.removeBuildArtifacts": "a fordítás termékeinek törlése",

  // examples
  "examples.hello": "Hello, world",
  "examples.helloTagline": "Az első Kex programod: kiírja a konzolra, hogy „Hello, world!”.",
  "examples.dates": "Dátumok",
  "examples.datesTagline": "Ha január 31-hez hozzáadsz egy hónapot, február utolsó napját kapod.",
  "examples.generics": "Generikus típusok",
  "examples.genericsTagline": "A swap egyetlen megvalósítása bármilyen típuspárral működik.",
  "examples.fact": "Mintaillesztés függvényekkel",
  "examples.factTagline":
    "Egy ág az 1-re, egy pedig minden más számra. Az első illeszkedő fut le.",
  "examples.makepat": "Mintaillesztés az első paraméterre",
  "examples.makepatTagline": "A @ utáni minta a pont előtti értékre illeszkedik.",
  "examples.vectors": "Rekordok, operátorok, láncolás",
  "examples.vectorsTagline":
    "Hozz létre egy rekordot, adj hozzá függvényeket a make blokkal, terheld túl a + és a * operátort, és láncold a hívásokat.",
  "examples.fizzbuzz": "Mintaillesztés vezérlésre",
  "examples.fizzbuzzTagline": "FizzBuzz úgy, hogy egyszerre illesztünk mindkét maradékra.",
  "examples.result": "Result és .try",
  "examples.resultTagline":
    "Ha egy függvény hibázhat, Result-ot ad vissza. Egy másik ilyenben a .try kiveszi az értéket, vagy azonnal visszaadja a hibát.",
  "examples.purity": "Tiszta vagy foul",
  "examples.purityTagline":
    "A compute tiszta. A report azért foul, mert meghívja az IO.printLine-t.",
  "examples.currying": "Curryzés és részleges alkalmazás",
  "examples.curryingTagline":
    "A ~ jellel hívás nélkül hivatkozhatsz egy függvényre. Az utána megadott argumentumok balról töltődnek be, a _ pedig üresen hagy egyet.",
  "examples.traits": "Traitek alapértelmezéssel",
  "examples.traitsTagline":
    "Trait egy alapértelmezett függvénnyel. Minden típus megvalósítja, és ha kell, felülírja.",
  "examples.mutation": "Helyi módosítás: var és !",
  "examples.mutationTagline":
    "A ! a var változóhoz a függvény által visszaadott új értéket köti. A let nevekre nem használható.",
  "examples.router": "Útvonalak blokkal",
  "examples.routerTagline":
    "A get függvény átadja az útvonalat egy blokknak, és annak az eredményét adja vissza.",
  "examples.mandelbrot": "Mandelbrot-halmaz",
  "examples.mandelbrotTagline":
    "Az dönti el egy pont karakterét, hány lépés alatt szökik meg. A ciklus itt egy önmagát hívó függvény.",
  "examples.simpleMandelbrot": "Mandelbrot komplex számokkal",
  "examples.simpleMandelbrotTagline":
    "Ugyanaz a halmaz egy tucat sorban. A komplex számokkal is a szokásos + és * működik.",
  "examples.menu": "Blokk listaként",
  "examples.menuTagline":
    "A Block<[String]> listába gyűjti a blokk sorait. Az if-es sor kimarad, ha a feltétel hamis.",
  "examples.christmas": "Dátumok és kultúrák",
  "examples.christmasTagline":
    "Dátumalgebra egyszerűen.",
  "examples.orders": "Összegtípusok",
  "examples.ordersTagline":
    "A rendelés minden állapotához egy ág tartozik. Ha egyet kihagysz, nem fordul le.",
  "examples.kettle": "Mértékegységek",
  "examples.kettleTagline":
    "A teljesítmény és az idő szorzata energia, és ez már fordítási időben is látható. Kilowattot perchez adni nem lehet: hibát kapunk.",
  "examples.tab": "Make",
  "examples.tabTagline":
    "Egy rekord függvényei make blokkba rendezhetők. Ha !-lel hívod őket, módosítják a változót; de ez csak var-ral működik.",
  "examples.functor": "Magasabb rendű típusok",
  "examples.functorTagline":
    "Egyetlen függvény mindenhez, amin lehet map-et hívni, a saját típusokat is beleértve.",
  "examples.monad": "Monádok",
  "examples.monadTagline":
    "Az Optional a None-nál áll meg, a Result az első Errornál, a lista pedig minden párt végigpróbál. Egy működés mindenek felett.",
  "examples.capabilities": "Capabilityk",
  "examples.capabilitiesTagline":
    "A with blokkon belül a Notes.load nem fájlt olvas, hanem minden a FakeNotes-tól érkezik. A greeting függvényen nem kell változtatni.",
  "examples.brew": "Processzek",
  "examples.brewTagline":
    "Minden ital a saját processzében készül, így három is csak annyi ideig tart, mint a leglassabb.",
  "examples.shoppingList": "Típusos szerver",
  "examples.shoppingListTagline": "OTP-szerver, amelynek a hívásait is ellenőrzi a fordító.",
  "examples.aTourOfKex": "A Kex rövid, önmagukban is működő példákon",
  "examples.all": "Mind",
  "examples.examplesKex": "Példák | Kex",
  "examples.aTourOfKex2": "Ismerd meg a Kexet futtatható példákon keresztül",
  "examples.examples": "Példák",
  "examples.countOne": "{n} példa",
  "examples.count": "{n} példa",

  // examples.category
  "examples.category.Basics": "Alapok",
  "examples.category.Types": "Típusok",
  "examples.category.Control": "Vezérlés",
  "examples.category.Effects": "Mellékhatások",
  "examples.category.DSL": "DSL",

  // playground
  "playground.writeRunAndShare":
    "Írj, futtass és ossz meg Kex programokat az igazi interpreteren",
  "playground.openAnExample": "Példa megnyitása",
  "playground.saveAsNew": "Mentés újként",
  "playground.share": "Megosztás",
  "playground.loading": "betöltés…",
  "playground.output": "kimenet",
  "playground.running": "fut…",
  "playground.playgroundKex": "Játszótér | Kex",
  "playground.writeRunAndShare2":
    "Írj, futtass és ossz meg Kex programokat a böngésződben. Nem kell telepíteni semmit.",
  "playground.playground": "Játszótér",
  "playground.openExample": "Példa megnyitása…",
  "playground.noExampleFound": "Nincs ilyen példa.",
  "playground.editorLayout": "A szerkesztő elrendezése",
  "playground.stackedOutputBelowEditor": "Egymás alatt: a kimenet a szerkesztő alatt",
  "playground.sideBySideOutput": "Egymás mellett: a kimenet a szerkesztő mellett",
  "playground.run": "Futtatás",
  "playground.saveTheCurrentBuffer": "A szerkesztő tartalmának mentése új programként",
  "playground.clear": "Törlés",
  "playground.programs": "Programok",
  "playground.newProgram": "Új program",
  "playground.idlePressRun": "(nyomd meg a Futtatás gombot)",
  "playground.toRunSavedTabs":
    ": futtatás · a mentett fülek megmaradnak · a Megosztás linket másol.",

  // repl
  "repl.theRealKexInterpreter":
    "Az igazi Kex interpreter a böngésződben! Kövesd a leckéket, vagy csak kezdj el gépelni.",
  "repl.loading": "betöltés…",
  "repl.try12A":
    "Próbáld ki: <code>1 + 2</code>, egy többsoros <code>do … end</code> blokk, vagy kiegészítés a Tab billentyűvel.",
  "repl.tutorial": "Leckék",
  "repl.contents": "Tartalom",
  "repl.tryKexInYour":
    "Próbáld ki a Kexet a böngésződben. Kövesd a leckéket a REPL mellett, vagy csak kezdj el gépelni.",
  "repl.fontSizeCtrlCmd": "Betűméret (Ctrl/Cmd ± / 0)",
  "repl.decreaseFontSize": "Kisebb betűméret",
  "repl.increaseFontSize": "Nagyobb betűméret",
  "repl.resetRepl": "REPL újraindítása",
  "repl.resetReplFreshSession": "REPL újraindítása: új munkamenet, üres képernyő",
  "repl.expandRepl": "REPL nagyítása",
  "repl.prev": "Előző",
  "repl.next": "Következő",

  // tutorial.nav
  "tutorial.nav.basics": "Alapok",
  "tutorial.nav.coreLanguage": "A nyelv magja",
  "tutorial.nav.buildingThings": "Építsünk valamit",
  "tutorial.nav.helloKex": "Szia, Kex!",
  "tutorial.nav.variables": "Változók és típusok",
  "tutorial.nav.functions": "Függvények",
  "tutorial.nav.patternMatching": "Mintaillesztés",
  "tutorial.nav.records": "Rekordok és Result",
  "tutorial.nav.make": "Viselkedés hozzáadása: make",
  "tutorial.nav.chaining": "Függvényláncolás",
  "tutorial.nav.purity": "Tisztaság",
  "tutorial.nav.lists": "Listák és mapek",
  "tutorial.nav.conditions": "Feltételek",
  "tutorial.nav.traits": "Traitek",
  "tutorial.nav.processes": "Típusos processzek",
  "tutorial.nav.smallProject": "Egy kis projekt",

  // tutorial.chaining
  "tutorial.chaining.functionChaining": "Függvényláncolás",
  "tutorial.chaining.becauseXFIs":
    "Mivel az <code>x.f()</code> nem más, mint az <code>f(x)</code>, a hívásokat balról jobbra láncolhatod. Minden függvény az előző eredményét kapja első argumentumként. Ez itt megszűr egy listát, átalakítja, aztán összeadja:",
  "tutorial.chaining.filterKeepsTheEven":
    "A <code>filter</code> megtartja a páros számokat (<code>[2, 4]</code>), a <code>map</code> négyzetre emeli őket (<code>[4, 16]</code>), a <code>sum</code> pedig összeadja (<code>20</code>). Az eredeti lista nem változik.",
  "tutorial.chaining.theSameDotWorks":
    "Ugyanez a pont szövegen és tartományon is működik. Így számolod meg egy mondat szavait egyetlen sorban:",

  // tutorial.functions
  "tutorial.functions.functions": "Függvények",
  "tutorial.functions.functionsAreAlsoDefined":
    "A függvényeket is <code>let</code> vezeti be, ahogy az értékeket, de argumentumaik is lehetnek, és a törzsük több kifejezésből is állhat:",
  "tutorial.functions.toCallThemYou":
    "Meghívhatod a szokásos <code>f(x)</code> alakban, vagy ponttal: <code>x.f()</code>",
  "tutorial.functions.biggerFunctionsUsuallyConsist":
    "A nagyobb függvények általában több kifejezésből állnak, és az utolsó a visszatérési érték:",
  "tutorial.functions.youCanCreateFunctions":
    "Névtelen függvényt is írhatsz, ezek a <em>lambdák</em>. Nagyon hasznosak, például átadhatod őket más függvényeknek paraméterként. Így néznek ki: <code>{ |args| body }</code>:",
  "tutorial.functions.theAboveGoesThrough":
    "Ez végigmegy a listán, minden elemre alkalmazza a lambdát, és új listát ad vissza a kétszeres értékekkel. Az eredeti lista nem változik, mert a Kexben alapból semmi sem változik.",
  "tutorial.functions.thisOneOnThe":
    "Ez viszont a <code>filter</code>-t használja, amely azokat az elemeket tartja meg, amelyekre a <em>lambda</em> igazat ad. Ciklus sehol: azt írod le, <em>mit</em> szeretnél kiszámolni, a bejárást a lista intézi.",
  "tutorial.functions.whenALambdaJust":
    "Ha egy lambda csak egyetlen függvényt hív az argumentumán, van rá rövidítés: az <code>&amp;.name</code> ugyanaz, mint a <code>{ |x| x.name }</code>. Sokszor fogsz vele találkozni.",
  "tutorial.functions.toStringConvertsEach":
    'A <code>.to(String)</code> minden számot szöveggé alakít. Az átalakítás nem mindig sikerül, ezért <code>Optional</code> az eredmény: <code>Just(value)</code>, ha sikerült, <code>None</code>, ha nem. Az <code>.or("")</code> kiveszi belőle az értéket, vagy <code>""</code>-t ad, ha nincs benne semmi.',

  // tutorial.helloKex
  "tutorial.helloKex.helloKex": "Szia, Kex!",
  "tutorial.helloKex.kexIsAFunctional":
    "A Kex funkcionális nyelv. Az értékek nem változnak, hacsak nem kéred, az elágazás mintaillesztéssel megy, a mellékhatással járó függvények pedig meg vannak jelölve. Sorra vesszük mindegyiket.",
  "tutorial.helloKex.butFirstLetsStart": "De előbb írjunk ki egy sort:",
  "tutorial.helloKex.everyKexProgramHas":
    "Minden Kex program a <code>main</code>-nel indul, a REPL (Read-Eval-Print-Loop) viszont soronként futtatja, amit beírsz, így egy magában álló kifejezést is kiértékel. Írd át a szöveget, és nyomj Entert:",
  "tutorial.helloKex.inTheNextLine":
    "A következő sorban az érték mellett a típusa is megjelenik, ami itt <code>String</code>.",
  "tutorial.helloKex.youCanCallAny":
    "Bármelyik függvényt hívhatod úgy, hogy az első argumentuma a pont elé kerül. Az <code>x.f()</code> és az <code>f(x)</code> pontosan ugyanazt jelenti. A Kexben nincsenek külön metódusok, csak függvények.",
  "tutorial.helloKex.bothPrintOllehUse":
    'Mindkettő azt írja ki, hogy <code>"olleh"</code>. Használd azt, amelyiket könnyebb olvasni.',

  // tutorial.make
  "tutorial.make.attachingBehaviorWithMake": "Viselkedés hozzáadása: <code>make</code>",
  "tutorial.make.theresNoClassKeyword":
    "A Kexben nincs class kulcsszó. Meglévő típushoz a <code>make</code> ad függvényeket, a beépített típusokhoz is, mint az <code>Integer</code> vagy az <code>[X]</code>.",
  "tutorial.make.operatorsLikeCanAlso":
    "Operátorokat is megadhatsz, például a <code>+</code>-t. Ugyanúgy a fogadó típusa dönti el, melyik fut le, mint bármelyik függvénynél:",
  "tutorial.make.insideMakeThisIs":
    "A <code>make</code> blokkon belül a <code>this</code> a fogadó, a <code>@field</code> pedig a <code>this.field</code> rövidítése. Annyi függvényt és operátort adhatsz hozzá, amennyit csak akarsz. Öröklődés nincs.",
  "tutorial.make.youCanAlsoDo":
    "A <code>make</code> ágaiban a fogadóra is illeszthetsz mintát, ehhez a <code>@</code> jel kell:",

  // tutorial.patternMatching
  "tutorial.patternMatching.patternMatching": "Mintaillesztés",
  "tutorial.patternMatching.patternMatchingIsOne":
    "A Kexben mintaillesztéssel is elágazhatsz. A <code>match</code> kifejezés <em>ágakból</em> áll: bal oldalon egy alak, jobb oldalon az eredmény. Az első olyan ág fut le, amelynek az alakja illik.",
  "tutorial.patternMatching.isTheWildcardIt":
    "A <code>_</code> bármire illeszkedik, ezért minden maradék esetet elkap. Az ágakat a program fentről lefelé próbálja végig, úgyhogy a konkrét esetek kerüljenek az általánosak elé.",
  "tutorial.patternMatching.patternsCanAlsoTake":
    "Egy minta szét is szedheti az értéket, ez a <strong>szétbontás</strong>. Itt a pár két fele az <code>a</code>-ba és a <code>b</code>-be kerül.",
  "tutorial.patternMatching.itWorksOnAn":
    "Optionallel is működik, ha mást szeretnél csinálni, amikor hiányzik az érték:",
  "tutorial.patternMatching.patternMatchingIsntLimited":
    "Mintát nem csak <code>match</code>-ben illeszthetsz. Egy függvénynek több <strong>ága</strong> is lehet, mindegyik más alakú argumentumra. Ezeket is fentről lefelé próbálja végig a program:",
  "tutorial.patternMatching.aTrailingWhenAdds":
    "A minta utáni <code>when</code> feltételt szab. Az ág csak akkor fut le, ha az is igaz:",

  // tutorial.purity
  "tutorial.purity.purity": "Tisztaság",
  "tutorial.purity.functionsInKexAre":
    "A Kex függvényei alapból <strong>tiszták</strong>: ugyanarra a bemenetre mindig ugyanazt adják, és a külvilágon semmit sem változtatnak. Így egy függvényt a program többi része nélkül is megérthetsz.",
  "tutorial.purity.anythingWithASide":
    "Aminek mellékhatása van, például kiír valamit, fájlt olvas vagy a hálózatot használja, annak <code>foul</code> függvényben a helye. <em>Tiszta kód nem hívhat <code>foul</code> kódot</em>; ha megpróbálja, a típusellenőrző hibát jelez.",
  "tutorial.purity.forgotten":
    "Ez a függvény kiír valamit, de nincs megjelölve. Ezen az oldalon a REPL ezt nem ellenőrzi, ezért itt van, mit mond rá a fordító:",
  "tutorial.purity.fix": "Írj <code>let</code> helyett <code>foul</code>-t, és lefordul:",
  "tutorial.purity.theReplsTopLevel":
    "A REPL legfelső szintje (és minden <code>main</code>) magától is <code>foul</code>, ezért innen kiírhatsz. Igazi programban érdemes az IO-t néhány kis <code>foul</code> függvényben tartani, a többit pedig tisztán hagyni.",
  "tutorial.purity.readingInputIsA":
    "A bemenet olvasása is mellékhatás. Kattints a beillesztésre, és válaszolj a kérdésre:",

  // tutorial.records
  "tutorial.records.recordsResult": "Rekordok és Result",
  "tutorial.records.kexModelsDataDirectly":
    "A Kexben az adatot közvetlenül írod le. A <code>record</code> szorzattípus: névvel és típussal ellátott mezők, amelyeket kapcsos zárójelben töltesz ki:",
  "tutorial.records.aTypeUnionDescribes":
    "A <code>type</code> unió olyan értéket ír le, amely többféle alakú lehet. Ugyanúgy illesztesz rá, mint az előző leckében a <code>Just</code>-ra és a <code>None</code>-ra:",
  "tutorial.records.resultIsAUnion":
    "A <strong>Result</strong> a prelude-be (a Kex standard könyvtárába) beépített unió azokhoz a függvényekhez, amelyek hibázhatnak: <code>Ok(value)</code> vagy <code>Error(reason)</code>. A szignatúrában írhatod <code>Result&lt;T, E&gt;</code> alakban, vagy röviden így: <code>T or! E</code>.",
  "tutorial.records.theErrorIsAn":
    "A hiba közönséges érték, nem kivétel, így mindkét esetet kezelheted <code>match</code>-csel, ahogy a <code>None</code>-nál is.",

  // tutorial.lists
  "tutorial.lists.title": "Listák és mapek",
  "tutorial.lists.list": "Egy lista akárhány értéket tárolhat, ha azok egy típusúak:",
  "tutorial.lists.first": "A <code>first</code> Optionalt ad vissza, mert a lista üres is lehet:",
  "tutorial.lists.adding":
    "Ha hozzáadsz valamit egy listához, új listát kapsz. Az <code>[x | list]</code> az elejére tesz egy értéket, a <code>...</code> pedig egy egész listát másol be egy másikba:",
  "tutorial.lists.map":
    "A <code>drinks</code> továbbra is három elemű. A <strong>map</strong> kulcs alapján keres meg egy értéket, és az is lehet, hogy nincs ott:",
  "tutorial.lists.put": "A <code>put</code> is új mapet ad vissza:",

  // tutorial.conditions
  "tutorial.conditions.title": "Feltételek",
  "tutorial.conditions.thenElse":
    "Rövid választáshoz írj a feltétel után <code>then</code>-t és <code>else</code>-t:",
  "tutorial.conditions.ifElse":
    "Több esethez ott az <code>if</code>, az <code>elif</code> és az <code>else</code>. Az <code>if</code>-nek is van értéke: a lefutó ág utolsó kifejezése.",
  "tutorial.conditions.guard":
    "Az <code>if</code> a <code>return</code> után is állhat, ha korábban ki akarsz lépni egy függvényből:",
  "tutorial.conditions.operators":
    "A feltétel csak <code>Bool</code> lehet, tehát egy szám vagy egy üres lista nem számít igaznak vagy hamisnak. Összekötni az <code>&amp;&amp;</code> és a <code>||</code>, tagadni a <code>!</code> jellel lehet.",

  // tutorial.traits
  "tutorial.traits.title": "Traitek",
  "tutorial.traits.trait":
    "A <strong>trait</strong> felsorolja, milyen függvényei legyenek egy típusnak. Sajátot is adhat hozzá, itt ilyen a <code>describe</code>:",
  "tutorial.traits.implement":
    "A típus egy <code>make</code> blokkban valósítja meg. A <code>Rectangle</code>-nek csak a területét kell megadnia:",
  "tutorial.traits.override":
    "Egy másik típus lecserélheti az alapértelmezett függvényt a sajátjára:",
  "tutorial.traits.argument":
    "Egy függvény típus helyett traitet is kérhet. Ez bármelyik két alakzattal működik:",

  // tutorial.processes
  "tutorial.processes.title": "Típusos processzek",
  "tutorial.processes.process":
    "A Kex programok kis processzekből állnak, amelyek üzeneteket küldenek egymásnak. A <code>serving</code> blokk egy rekordból csinál folyamatot. A rekord az állapota, és minden <code>slot</code> egy üzenet, amelyet elfogad:",
  "tutorial.processes.slots":
    "A <code>new.count</code> a folyamat következő állapotának számlálója. A <code>Process.spawn</code> elindítja, utána ugyanúgy hívhatod, mint bármi mást:",
  "tutorial.processes.result":
    "A válaszok Resultok, mert egy folyamat leállhat, vagy túl sokáig várathat a válasszal. Ha elég egy alapérték, használd az <code>.or</code>-t:",
  "tutorial.processes.types":
    'Az üzeneteknek is van típusuk. Egy programban a <code>counter.add("two")</code> nem fordul le.',

  // tutorial.smallProject
  "tutorial.smallProject.title": "Egy kis projekt",
  "tutorial.smallProject.receipt":
    "Nyomtassunk blokkot abból, amit eddig láttál. Először az adatok: mit vettek, és hogyan fizettek.",
  "tutorial.smallProject.total": "A végösszeg veszi minden tétel árát, és összeadja őket:",
  "tutorial.smallProject.lines":
    "A blokkon minden tételnek van egy sora, utána jön a végösszeg és a fizetés módja. A <code>match</code>-nek mindkét fizetési módot le kell fednie:",
  "tutorial.smallProject.order": "Most adj fel egy rendelést, és írd ki:",
  "tutorial.smallProject.end":
    "Ezek a függvények mind tiszták, csak az utolsó sor ír ki valamit. Ezzel nagyjából mindent láttál, ami az induláshoz kell. További programokat a <a>példák</a> között találsz, sajátot pedig a <a2>játszótéren</a2> írhatsz.",

  // tutorial.variables
  "tutorial.variables.variablesTypes": "Változók és típusok",
  "tutorial.variables.valuesAreBoundVia":
    "Az értékeknek <code>let</code>-tel adsz nevet. A Kex kitalálja a típust, a REPL pedig a kettőspont után kiírja: a <code>name</code> <code>String</code>, a <code>count</code> <code>Integer</code>, és semmit sem kellett hozzá megadnod.",
  "tutorial.variables.aLetCantBe":
    "A <code>let</code> nevének nem adhatsz új értéket. Ha változó kell, használd a <code>var</code>-t:",
  "tutorial.variables.theresNoNullIn":
    "A Kexben nincs <code>null</code>. Ha egy érték hiányozhat, az <strong>Optional&lt;T&gt;</strong>, amelyet többnyire röviden írunk: <strong><code>T?</code></strong>. Vagy <code>Just(value)</code>, vagy <code>None</code>. Az <code>.or(default)</code> függvény kicsomagolja, és ha üres, az alapértéket adja.",
  "tutorial.variables.oneMoreEverydayType":
    "Még egy hétköznapi típus: az <code>1..10</code> <strong>tartomány</strong> (itt <strong><code>Range&lt;Integer&gt;</code></strong>), vagyis az összes egész szám 1-től 10-ig, anélkül hogy előre lista készülne belőle. A <code>.to(List)</code> listává alakítja, de lustán is dolgozhatsz vele: ugyanazok a <code>map</code>, <code>filter</code> és <code>sum</code> függvények működnek rajta, amelyekkel mindjárt találkozol.",

  // client
  "client.copied": "Másolva!",
  "client.copyTheSelectedCommand": "Másold ki a kijelölt parancsot",
  "client.idlePressRun": "(nyomd meg a Futtatás gombot)",
  "client.untitled": "Névtelen",
  "client.nameUnsaved": "{name} (nincs mentve)",
  "client.closeName": "{name} bezárása",
  "client.discardNameThisCant": "Eldobod ezt: „{name}”? Nem lehet visszavonni.",
  "client.deleteNameThisCant": "Törlöd ezt: „{name}”? Nem lehet visszavonni.",
  "client.nameCopy": "{name} másolata",
  "client.shared": "Megosztott",
  "client.linkCopied": "Link másolva!",
  "client.ready": "kész",
  "client.failedToLoadReset": "nem töltődött be, indítsd újra",
  "client.loading": "betöltés…",
  "client.collapseRepl": "REPL kicsinyítése",
  "client.expandRepl": "REPL nagyítása",
  "client.noOutput": "(nincs kimenet)",
  "client.emptyProgram": "(üres program)",
  "client.running": "fut…",
  "client.error": "hiba",
  "client.input": "Bemenet:",
  "client.failedToLoadThe": "nem sikerült betölteni a kex interpretert.",
};

export default hu;
