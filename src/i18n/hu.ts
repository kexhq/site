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
    "OTP-szerver, amelynek a hívásait is ellenőrzi a fordító. <a>Hasonlítsd össze az Elixir és az Erlang változattal.</a>",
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
    "Típusos folyamatok",
  "home.aServingBlockTurns":
    'A <code>serving</code> blokk egy Kex rekordból típusos OTP <code>gen_server</code> szervert csinál. Minden <code>slot</code> egy üzenet, amelyet a processz elfogad. A listába csak szöveg kerülhet: írd át a <code>"coffee"</code>-t <code>42</code>-re, és a Kex változat már le sem fordul. Az Elixir és az Erlang változat elfogadja, és betesz egy számot a listába.',
  "home.with42InsteadOf":
    'Ha <code>"coffee"</code> helyett <code>42</code> áll ott (<a>KEXET-0491</a>):',
  "home.theLastLineIs":
    "Az utolsó sorban az <code>add</code> hibájából látszik a hívóoldali szignatúra. Minden hívás <code>Result</code>-ot ad vissza, mert lehet, hogy a szerver már leállt, vagy nem válaszol időben, és a fordító azt is megköveteli, hogy ez is kezelve legyen.",
  "home.dsls": "DSL-ek és kódgenerálás fordítási időben",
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
  "home.fasterThanErlangAnd": "Átlagosan gyorsabb, mint az Erlang és az Elixir",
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
  "home.showcase.processes": "Folyamatok",
  "home.showcase.processesBlurb": "A könnyű folyamatok üzenetekkel beszélnek egymással.",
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
  "examples.factTagline": "Lehet, hogy ez az első találkozásod a funkcionális mintaillesztéssel…",
  "examples.makepat": "Mintaillesztés az első paraméterre",
  "examples.makepatTagline": "Lehet, hogy ez az első igazi Kex-példád.",
  "examples.vectors": "Rekordok, operátorok, láncolás",
  "examples.vectorsTagline":
    "Hozz létre egy rekordot, adj hozzá függvényeket a `make` blokkal, terheld túl a `+` és a `*` operátort, és láncold a hívásokat.",
  "examples.fizzbuzz": "Mintaillesztés vezérlésre",
  "examples.fizzbuzzTagline": "FizzBuzz úgy, hogy egyszerre illesztünk mindkét maradékra.",
  "examples.result": "Result, Optional és `?`",
  "examples.resultTagline":
    "Adj vissza `Result`-ot, ha valami hibázhat, add tovább a hibát a `?` jellel, és illessz mintát arra, amit visszakapsz.",
  "examples.purity": "Tiszta vagy foul",
  "examples.purityTagline":
    "A compute tiszta. A report azért foul, mert meghívja az IO.printLine-t.",
  "examples.currying": "Curryzés és részleges alkalmazás",
  "examples.curryingTagline":
    "A `~` jellel curryzhetsz egy függvényt. A `_` üresen hagy egy helyet (csak akkor kell, ha nem a soron következő az).",
  "examples.traits": "Traitek alapértelmezéssel",
  "examples.traitsTagline":
    "Trait egy alapértelmezett függvénnyel. Minden típus megvalósítja, és ha kell, felülírja.",
  "examples.mutation": "Helyi módosítás: `var` és `!`",
  "examples.mutationTagline":
    "A `!` a `var` változóhoz a függvény által visszaadott új értéket köti. A `let` nevekre nem használható.",
  "examples.router": "Útvonalak blokkal",
  "examples.routerTagline":
    "A get függvény átadja az útvonalat egy blokknak, és annak az eredményét adja vissza.",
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
  "examples.brew": "Folyamatok",
  "examples.brewTagline":
    "Minden ital a saját folyamatában készül, így három is csak annyi ideig tart, mint a leglassabb.",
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
    "Ha egy lambda csak egyetlen függvényt hív az argumentumán, van rá rövidítés: az <code>&amp;.method</code> ugyanaz, mint a <code>{ |x| x.method }</code>. Sokszor fogsz vele találkozni.",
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

  // tutorial.smallProject
  "tutorial.smallProject.aSmallProject": "Egy kis projekt",
  "tutorial.smallProject.letsAddUpThe":
    "Adjuk össze a számokat 1-től 100-ig. Sok nyelvben ciklust írnál, és menet közben gyűjtenéd az összeget. A Kexben erre ott a <code>reduce</code>:",
  "tutorial.smallProject.1100IsA":
    "Az <code>1..100</code> egy tartomány. A <code>reduce</code> végigmegy rajta, és közben egy <code>0</code>-ról induló összeget visz magával. A <code>~(+)</code> a <code>+</code> operátorra hivatkozik, vagyis minden lépés hozzáadja a következő számot. Az eredmény <code>5050</code>.",
  "tutorial.smallProject.andThisOneSquares":
    "Ez pedig tízig négyzetre emeli a páratlan számokat, aztán összeadja őket:",
  "tutorial.smallProject.youveNowSeenMost":
    "Ezzel nagyjából mindent láttál, ami az induláshoz kell.",

  // tutorial.variables
  "tutorial.variables.variablesTypes": "Változók és típusok",
  "tutorial.variables.valuesAreBoundVia":
    "Az értékeknek <code>let</code>-tel adsz nevet. A Kex kitalálja a típust, a REPL pedig a kettőspont után kiírja: a <code>name</code> <code>String</code>, a <code>count</code> <code>Int</code>, és semmit sem kellett hozzá megadnod.",
  "tutorial.variables.aLetCantBe":
    "A <code>let</code> nevének nem adhatsz új értéket. Ha változó kell, használd a <code>var</code>-t:",
  "tutorial.variables.theresNoNullIn":
    "A Kexben nincs <code>null</code>. Ha egy érték hiányozhat, az <strong>Optional&lt;T&gt;</strong>, amelyet többnyire röviden írunk: <strong><code>T?</code></strong>. Vagy <code>Just(value)</code>, vagy <code>None</code>. Az <code>.or(default)</code> függvény kicsomagolja, és ha üres, az alapértéket adja.",
  "tutorial.variables.oneMoreEverydayType":
    "Még egy hétköznapi típus: az <code>1..10</code> <strong>tartomány</strong> (itt <strong><code>Range&lt;Int&gt;</code></strong>), vagyis az összes egész szám 1-től 10-ig, anélkül hogy előre lista készülne belőle. A <code>.to(List)</code> listává alakítja, de lustán is dolgozhatsz vele: ugyanazok a <code>map</code>, <code>filter</code> és <code>sum</code> függvények működnek rajta, amelyekkel mindjárt találkozol.",

  // docs.index
  "docs.index.learnKexFromExamples": "Tanuld meg a Kexet példákból",
  "docs.index.documentationKex": "Dokumentáció | Kex",
  "docs.index.theKexLanguageDocumentation":
    "A Kex nyelv dokumentációja: szintaxis, típusok, függvények, mintaillesztés, mellékhatások, traitek és a standard könyvtár.",
  "docs.index.documentation": "Dokumentáció",

  // docs.nav
  "docs.nav.gettingStarted": "Első lépések",
  "docs.nav.language": "A nyelv",
  "docs.nav.reference": "Referencia",
  "docs.nav.overview": "Áttekintés",
  "docs.nav.overviewBlurb": "Mi a Kex, és mi nem.",
  "docs.nav.install": "Telepítés",
  "docs.nav.installBlurb": "Telepítő, Homebrew, Docker, forráskód.",
  "docs.nav.syntax": "Szintaxis",
  "docs.nav.syntaxBlurb": "Egy Kex program felépítése.",
  "docs.nav.types": "Típusok",
  "docs.nav.typesBlurb": "Rekordok, összegtípusok, Optional, Result.",
  "docs.nav.functions": "Függvények",
  "docs.nav.functionsBlurb": "Lambdák, több ágú függvények, láncolás.",
  "docs.nav.patternMatching": "Mintaillesztés",
  "docs.nav.patternMatchingBlurb": "match, szétbontás, feltételek.",
  "docs.nav.purity": "Tisztaság",
  "docs.nav.purityBlurb": "foul, ?, és a mellékhatások határa.",
  "docs.nav.traits": "Traitek",
  "docs.nav.traitsBlurb": "Szerződések alapértelmezésekkel.",
  "docs.nav.prelude": "Prelude",
  "docs.nav.preludeBlurb": "Listák, mapek, streamek, IO, Math.",
  "docs.nav.operators": "Operátorok",
  "docs.nav.operatorsBlurb": "Operátortáblázat és túlterhelés.",
  "docs.nav.documentation": "Dokumentáció",
  "docs.nav.docs": "Dokumentáció",
  "docs.nav.previous": "Előző",
  "docs.nav.next": "Következő",

  // docs.functions
  "docs.functions.functions": "Függvények",
  "docs.functions.aFunctionIsA":
    "Egy függvény egyetlen kifejezésből vagy egy <code>do … end</code> blokkból áll. A hívásokat ponttal láncolhatod.",
  "docs.functions.signatures": "Szignatúrák",
  "docs.functions.functionChaining": "Függvényláncolás",
  "docs.functions.valueFArgIs":
    "A <code>value.f(arg)</code> ugyanaz, mint az <code>f(value, arg)</code>. Hogy melyik változat fut le, azt a fogadó típusa dönti el. Ezért láncolhatsz olyan függvényeket is, amelyeket nem az adott típushoz írtak.",
  "docs.functions.lambdasAndBlockArguments": "Lambdák és blokk-argumentumok",
  "docs.functions.capturingCurryingAndPartial": "Hivatkozás, curryzés és részleges alkalmazás",
  "docs.functions.funcCapturesAFunction":
    "A <code>~func</code> értékként adja vissza a függvényt; a <code>~f</code> önmagában ugyanaz, mint az <code>f</code>. Minden utána írt <code>(args)</code> csoport részlegesen alkalmazza: az argumentumok balról jobbra töltik ki a helyeket, a <code>_</code> pedig üresen hagy egyet. Amint minden argumentum megvan, a függvény lefut.",
  "docs.functions.everyBinaryOperatorCan":
    "Minden kétoperandusú operátorra hivatkozhatsz a <code>~(op)</code> alakkal, a tagadásra pedig így: <code>~(!)</code>. A <code>~(&amp;&amp;)</code> és a <code>~(||)</code> közönséges függvény, ezért mindkét argumentumát kiértékeli, nem áll meg az elsőnél. A név elé modult is írhatsz, akármilyen mélyről.",
  "docs.functions.capturingIsAlwaysSpelled":
    "Függvényre mindig a <code>~</code> jellel hivatkozol. Az <code>&amp;</code> csak a fogadó rövidítése, mint az <code>&amp;.method</code> alakban; az <code>&amp;func</code> és az <code>&amp;.+</code> nem érvényes szintaxis.",
  "docs.functions.typeDirectedMake": "Típushoz kötve: <code>make</code>",
  "docs.functions.behaviorAttachesToA":
    "Egy típushoz a <code>make</code> ad függvényeket. A blokkon belül a <code>@field</code> a <code>this.field</code> rövidítése, az operátorok pedig a fogadó típusa szerint terhelhetők túl.",
  "docs.functions.description": "Függvények, lambdák, láncolás és curryzés a Kexben.",

  // docs.operators
  "docs.operators.operators": "Operátorok",
  "docs.operators.operatorsInKexAre":
    "A Kexben az operátorok egyszerű függvények, csak jelből van a nevük, és <code>make</code> blokkban tartoznak egy típushoz. Ugyanaz a jel a fogadótól függően más-más megvalósítást jelenthet.",
  "docs.operators.operatorTable": "Operátortáblázat",
  "docs.operators.operator": "Operátor",
  "docs.operators.purpose": "Mire való",
  "docs.operators.overloading": "Túlterhelés",
  "docs.operators.defineTheOperatorAs":
    "Az operátort függvényként írd meg egy <code>make</code> blokkban. Hogy melyik fut le, azt a fogadó típusa dönti el, így a <code>Vector2D.+</code> és a <code>Vector3D.+</code> megfér egymás mellett.",
  "docs.operators.conversionConvention": "Átalakítás",
  "docs.operators.aMethodNamedTo":
    "Átalakításra a <code>to</code> nevű függvény való, amely egy típust kap. A <code>value.to(String)</code> adja meg, hogyan jelenik meg egy érték.",
  "docs.operators.description":
    "Operátortáblázat, precedencia, és hogyan terhelheted túl őket típusonként.",
  "docs.operators.additionConcatenation": "összeadás / összefűzés",
  "docs.operators.subtraction": "kivonás",
  "docs.operators.multiplication": "szorzás",
  "docs.operators.division": "osztás",
  "docs.operators.equality": "egyenlőség",
  "docs.operators.comparison": "összehasonlítás",
  "docs.operators.booleanLogic": "logikai műveletek",
  "docs.operators.receiverShorthandMethod": "a fogadó rövidítése (&.method)",
  "docs.operators.capturePartialApplicationF":
    "hivatkozás függvényre / részleges alkalmazás (~f, ~(+))",
  "docs.operators.spreadIntoAList": "kibontás listába vagy mapbe",
  "docs.operators.range110": "tartomány (1..10)",
  "docs.operators.mutatingCallOnA": "var módosítása hívással (list.push!(4))",
  "docs.operators.fieldShorthandInMake": "a @field rövidítés make blokkban",

  // docs.overview
  "docs.overview.overview": "Áttekintés",
  "docs.overview.kexIsASmall":
    "A Kex egy kis <strong>funkcionális programozási nyelv</strong> Rubyra emlékeztető szintaxissal, alapból megváltoztathatatlan adatokkal, függvényláncolással, típusokhoz kötött <code>make</code> blokkokkal, mintaillesztéssel és jól látható mellékhatásokkal.",
  "docs.overview.itsDesignedForCode":
    "Olyan kódhoz készült, amely úgy olvasható, mint egy szkriptnyelv, de vannak benne típusos rekordok, összegtípusok, tiszta függvények, és mindig tudni, melyik függvény fut le.",
  "docs.overview.theShapeOfA": "Hogy néz ki egy program",
  "docs.overview.everyKexProgramStarts":
    "Minden Kex program a <code>main</code>-nel indul. Mellékhatásoknak itt van a helyük, ezért a <code>main</code> magától is <code>foul</code>.",
  "docs.overview.designPrinciples": "Tervezési elvek",
  "docs.overview.functionChainingOverMethods":
    "<strong>Függvényláncolás metódusok helyett.</strong> A <code>value.f(arg)</code> pontosan ugyanaz, mint az <code>f(value, arg)</code>, így bármelyik függvény láncolható.",
  "docs.overview.behaviorNearItsType":
    "<strong>A viselkedés a típus mellett van.</strong> A <code>make</code> függvényeket és operátorokat ad egy típushoz. Nincsenek osztályok, és nincs öröklődés.",
  "docs.overview.effectsYouCanSee":
    "<strong>Látható mellékhatások.</strong> Minden függvény tiszta, hacsak nem <code>foul</code>. Tiszta kód nem hívhat <code>foul</code> kódot.",
  "docs.overview.failureAsAValue":
    "<strong>A hiba is érték.</strong> A hibát a <code>Result</code> és az <code>Optional</code> hordozza, a <code>?</code> pedig továbbadja.",
  "docs.overview.status": "Hol tart most",
  "docs.overview.kexCompilesToBeam":
    "A Kex BEAM-bájtkódra fordul, és Erlang/OTP 27 vagy újabb kell a futtatásához. A fordító C++20-ban készült. Az oldalon lévő <a>REPL</a> és <a2>játszótér</a2> a WebAssemblyre fordított interpretert futtatja.",
  "docs.overview.lookingForInstallSteps":
    "Telepítenéd? Nézd meg a <a>telepítési útmutatót</a>, vagy kezdd rögtön a <a2>szintaxissal</a2>.",
  "docs.overview.description": "Mi a Kex, hogyan épül fel, és mire való.",

  // docs.patternMatching
  "docs.patternMatching.patternMatching": "Mintaillesztés",
  "docs.patternMatching.patternMatchingIsThe":
    "A Kexben elsősorban mintaillesztéssel ágazol el. Működik függvények ágaiban, <code>match</code> kifejezésekben és értékek szétbontásakor is.",
  "docs.patternMatching.matchExpressions": "<code>match</code> kifejezések",
  "docs.patternMatching.multiClauseFunctions": "Több ágú függvények",
  "docs.patternMatching.defineTheSameFunction":
    "Ugyanazt a függvényt többször is megírhatod, más-más mintára. Az ágakat a program fentről lefelé próbálja végig.",
  "docs.patternMatching.destructuring": "Szétbontás",
  "docs.patternMatching.ifLet": "<code>if let</code>",
  "docs.patternMatching.guards": "Feltételek a mintában",
  "docs.patternMatching.aTrailingWhenNarrows":
    "A minta utáni <code>when</code> szűkíti az ágat: csak akkor fut le, ha a feltétel teljesül.",
  "docs.patternMatching.description": "match kifejezések, szétbontás és feltételek a Kexben.",

  // docs.prelude
  "docs.prelude.prelude": "Prelude",
  "docs.prelude.theStandardLibraryHas":
    "A standard könyvtárban vannak kollekciók, szövegek, IO, matematika és más is. A kollekciók közös műveletei, például a <code>map</code> és a <code>filter</code>, az <code>Enumerable</code>-ből jönnek.",
  "docs.prelude.listsRanges": "Listák és tartományok",
  "docs.prelude.maps": "Mapek",
  "docs.prelude.stringsChars": "Szövegek és karakterek",
  "docs.prelude.ioMath": "IO és Math",
  "docs.prelude.lazyStreams": "Lusta streamek",
  "docs.prelude.description":
    "Listák, mapek, tartományok, streamek, szövegek, IO és Math a Kexben.",

  // docs.purity
  "docs.purity.purity": "Tisztaság",
  "docs.purity.functionsArePureBy":
    "A függvények alapból tiszták. Ha egy függvény fájlt olvas, kiír valamit vagy folyamatot indít, <code>foul</code>-nak kell jelölni. <strong>Tiszta kód nem hívhat <code>foul</code> kódot</strong>, és ezt a típusellenőrző be is tartatja.",
  "docs.purity.pureVsFoul": "Tiszta vagy foul",
  "docs.purity.mainIsImplicitlyFoul":
    "A <code>main</code> magától is <code>foul</code>, így a programban mindig van hova tenni az IO-t.",
  "docs.purity.localMutation": "Helyi módosítás",
  "docs.purity.bindingsAreImmutableBy":
    "Amit egyszer elneveztél, az nem változik. A <code>var</code> helyben módosítható, a <code>!</code> pedig a függvény által visszaadott új értéket köti a változóhoz. A régi érték megmarad, így ami más hivatkozik rá, az sem változik.",
  "docs.purity.description": "Tiszta és foul függvények, mellékhatások.",

  // docs.syntax
  "docs.syntax.syntax": "Szintaxis",
  "docs.syntax.kexBorrowsRubysDo":
    "A Kex a Rubytól vette át a <code>do … end</code> blokkokat és a nevek írásmódját. A típust <code>:</code> után írod, a visszatérési típust <code>-&gt;</code> után, az egy kifejezésből álló függvény törzsét pedig <code>=</code> után.",
  "docs.syntax.comments": "Megjegyzések",
  "docs.syntax.bindings": "Kötések",
  "docs.syntax.letBindsAnImmutable":
    "A <code>let</code> megváltoztathatatlan nevet hoz létre. A <code>var</code> helyben módosítható. A <code>!</code> végződés a <code>var</code> változóhoz a függvény által visszaadott új értéket köti.",
  "docs.syntax.aBindingMayCarry":
    "A névhez típust is írhatsz. A legtöbb kódban a fordító kitalálja, úgyhogy akkor érdemes kiírni, ha rögzíteni akarod.",
  "docs.syntax.functions": "Függvények",
  "docs.syntax.aFunctionIsEither":
    "Egy függvény vagy egyetlen kifejezés az <code>=</code> után, vagy egy <code>do … end</code> blokk, amelynek a végén <code>return</code> áll.",
  "docs.syntax.blocksAndLambdas": "Blokkok és lambdák",
  "docs.syntax.recordsAndConstruction": "Rekordok és létrehozásuk",
  "docs.syntax.aBareFieldName":
    "Ha csak a mező nevét írod ki, az a <code>name: name</code> rövidítése, ugyanúgy, ahogy a rekordminták is szétbontanak a <code>{ x, y }</code> alakkal. A két forma szabadon keverhető.",
  "docs.syntax.spread": "Kibontás (spread)",
  "docs.syntax.splicesACollectionInto":
    "A <code>...</code> egy meglévő kollekció elemeit teszi bele abba, amelyiket épp létrehozod. Nem operátor: csak lista- vagy map-literálban állhat, vagy önálló utasításként egy <code>do</code> blokkban. Mapben a későbbi bejegyzés nyer, vagyis felülírja, ami előtte áll, és felülírja, ami utána jön.",
  "docs.syntax.controlFlow": "Vezérlés",
  "docs.syntax.branchingIsIfElif":
    "Az elágazás <code>if / elif / else</code>, de az <code>if</code> feltétel az utasítás végére is kerülhet. Ha ennél összetettebb, használj <a><code>match</code></a>-et.",
  "docs.syntax.stringInterpolation": "Kifejezések szövegben",
  "docs.syntax.description": "Hogyan épül fel egy Kex program, és milyen elemekből áll.",

  // docs.traits
  "docs.traits.traits": "Traitek",
  "docs.traits.traitsDeclareRequiredMethods":
    "Egy trait megmondja, milyen függvényeket kell megírni, és alapértelmezett megvalósítást is adhat hozzájuk. Az a típus, amelyik megvalósítja, megkapja ezeket, és bármelyiket felülírhatja.",
  "docs.traits.declaringATrait": "Trait deklarálása",
  "docs.traits.implementingWithMake": "Megvalósítás: <code>make</code>",
  "docs.traits.traitConstrainedFunctions": "Traithez kötött függvények",
  "docs.traits.functionParametersCanBe":
    "A paramétert traithez is kötheted, így az értéken a trait bármelyik függvényét meghívhatod.",
  "docs.traits.builtInTraits": "Beépített traitek",
  "docs.traits.comparableAndEquatableShip":
    "A <code>Comparable</code> és az <code>Equatable</code> a standard könyvtár része. Elég egy <code>compare</code> függvényt megírnod, és a <code>lessThan?</code>, <code>equalTo?</code> meg a többi jön magától.",
  "docs.traits.description":
    "Mit kell tudnia egy típusnak: kötelező függvények és alapértelmezett megvalósítások.",

  // docs.types
  "docs.types.types": "Típusok",
  "docs.types.kexModelsDataDirectly":
    "A Kexben az adatot közvetlenül írod le: a <strong>rekord</strong> szorzattípus, a <strong><code>type</code></strong> unió, a <strong><code>?</code></strong> opcionális érték, a <strong><code>Result</code></strong> pedig olyan művelet eredménye, amely hibázhat.",
  "docs.types.records": "Rekordok",
  "docs.types.sumTypes": "Összegtípusok",
  "docs.types.optional": "Optional",
  "docs.types.tIsSugarFor":
    "A <code>T?</code> az opcionális érték rövid írásmódja. Két konstruktora a <code>Just(value)</code> és a <code>None</code>. Az <code>.or(default)</code> kicsomagolja az értéket, vagy a megadott alapértéket adja.",
  "docs.types.result": "Result",
  "docs.types.resultTEIs":
    "A <code>Result&lt;T, E&gt;</code> vagy <code>Ok(value)</code>, vagy <code>Error(reason)</code>. A <code>?</code> operátor <code>Error</code> esetén azonnal visszatér, <code>Ok</code> esetén pedig kicsomagolja az értéket.",
  "docs.types.resultTECan":
    "A <code>Result&lt;T, E&gt;</code> röviden így is írható: <code>T or! E</code>.",
  "docs.types.description": "Rekordok, összegtípusok, Optional és Result a Kexben.",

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
