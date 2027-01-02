// Every project on the site. GitHub numbers (stars, language, push date) come from
// repos.json, a snapshot written by `npm run sync:repos`; everything else is curated here.
// Order on the site: most starred first, then newest.
import snapshot from './repos.json';
import repoImages from './repo-images.json';
import montaigne from './montaigne.json';

const gh = Object.fromEntries(snapshot.repos.map((r) => [r.name, r]));
export const repoSnapshotDate = snapshot.synced;

// galleries imported from the old personal site (scripts/import-montaigne.py)
const G = (k) => montaigne.galleries[k];
const srcs = (k) => G(k).map((g) => g.src);
const thumbs = (k) => G(k).map((g) => g.thumb);
const alts = (k) => G(k).map((g) => g.alt);

// progress: { value: 0-100, last: 'YYYY-MM-DD' (latest GitHub commit / Vercel deploy), basis: why that number }
// Only projects with real activity in roughly the last three weeks carry one. The percentage is a judgement,
// not a measurement, so every value says how it was derived. Re-check it when the project moves.
// layf paintings, flattened from the episode and asset PSDs in the animation backup (public/img/projects/layf): [file, alt]
const L = [
  ['keys-hand-key', 'A hand easing a key out of a keyhole, from the Keys episode'],
  ['keys-turn', 'A hand turning a heavy key in a lock, from the Keys episode'],
  ['keys-point', 'A pointing finger and a key tip, from the Keys episode'],
  ['keys-closet', 'A dark hallway with a shelf unit and a closet door, from the Keys episode'],
  ['keys-room', 'A dim room with a window onto a green garden, from the Keys episode'],
  ['lockout-door', 'A key stuck in a wooden door lock, from the Lockout episode'],
  ['fishes-car', 'A small car speeding through a glowing, blurred landscape, from the Fishes episode'],
  ['fishes-food', 'A can of fish food tipping on a shelf, from the Fishes episode'],
  ['aquarium-shelf', 'A goldfish bowl on a shelf that is too high, with the animation sketch on top, from the Aquarium episode'],
  ['orechy-hand', 'A hand gripping handlebars in orange and cyan rough animation lines, from the Orechy episode'],
  ['orechy-landscape', 'A walnut trip landscape with the animation sketch still drawn on top, from the Orechy episode'],
  ['orechy-sandal', 'A sandal on a bike pedal with speed lines, from the Orechy episode'],
  ['tatras-shoe', 'A hiking shoe stepping over roots on a mountain path, from High Tatras Nightmare'],
  ['tatras-run', 'A clenched fist and legs in a hurry, from High Tatras Nightmare'],
  ['tatras-woman', 'A startled older woman in a rush of speed lines, from High Tatras Nightmare'],
  ['tatras-tree', 'A twisted tree creature in a purple-green valley, from High Tatras Nightmare'],
  ['tatras-signpost', 'A trail signpost on a misty forest hillside, from High Tatras Nightmare'],
  ['tatras-50min', 'A wooden trail sign reading 50 min, from High Tatras Nightmare'],
  ['doom-gun', 'A blue toy-like blaster in a hand, from the DOOM game episode'],
  ['shop-clothes', 'A wide painted shop interior with clothes on hangers, from Focus after mom\'s job'],
  ['sketch-car-bike', 'A rough line sketch of a car and a cyclist on a street, from Focus after mom\'s job'],
  ['metin2-blocks', 'Two apartment blocks among bare trees in a yellow sketch, from the Metin2 intro'],
  ['metin2-hero', 'A hooded fighter with glowing eyes reading a quest, from the Metin2 atmosphere study'],
  ['metin2-portal', 'A glowing stone gate in a painted fantasy scene, from the Metin2 atmosphere study'],
  ['archers', 'Archers drawing bows in an orange sunset, a 4Story painting'],
  ['vrsatec', 'A painted environment: a wind turbine and hills near Vršatec'],
  ['hospital', 'A painted environment: a blue hospital corridor'],
];

const A = '/img/art';
const P = '/img/projects';

// repo: GitHub repository name, or owner/name when not mine (gives stars, language, url, year)
// lang: programming language override (null = none, e.g. art)   tools: non-code tools
const raw = [
  // ---------------- on GitHub ----------------
  { id: 'procexp', repo: 'ProcExp', worked: ['2019-12-17', '2020-01-21', 35], tools: ['AutoHotkey', 'FFmpeg', '7-Zip'], fields: ['software', 'design'], interests: ['automation', 'visual'], image: `${P}/procreate.jpg`,
    title: 'ProcExp', tag: { en: 'Procreate timelapse batch exporter', sk: 'Hromadný exportér Procreate timelapse videí' },
    desc: { en: 'A GUI that exports timelapse videos from many Procreate files at once, straight from .procreate files or app content. Born from an artist\'s need to stop exporting one by one. Uses 7-Zip and FFmpeg to extract, stitch and export.', sk: 'GUI, ktoré naraz exportuje timelapse videá z viacerých Procreate súborov, priamo z .procreate súborov alebo obsahu aplikácie. Vzniklo z potreby umelca prestať exportovať po jednom. Na rozbalenie, spojenie a export využíva 7-Zip a FFmpeg.' },
    links: [{ label: { en: 'Download', sk: 'Stiahnuť' }, href: 'https://github.com/iairu/ProcExp/releases' }] },
  { id: 'aiv-logic-plugins', repo: 'logic-plugins', fields: ['software', 'ai'], interests: ['audio'],
    title: 'AIV vocal chain', tag: { en: 'Logic Pro vocal chain plugin', sk: 'Vokálový reťazec ako plugin pre Logic Pro' },
    desc: { en: 'A vocal chain for Logic Pro: resonance, drive, noise gate, pitch, de-esser, three-band EQ, FET compressor, limiter, delay and reverb in one plugin.', sk: 'Vokálový reťazec pre Logic Pro: rezonancia, drive, noise gate, pitch, de-esser, trojpásmový EQ, FET kompresor, limiter, delay a reverb v jednom plugine.' } },
  { id: 'apfs-fuse-freebsd', repo: 'apfs-fuse-freebsd', fields: ['ai', 'systems'], interests: ['infra', 'data'], image: `${P}/freebsd.png`,
    title: 'APFS FUSE for FreeBSD', tag: { en: 'Prompt-driven port of a file system driver', sk: 'Port ovládača súborového systému riadený promptami' },
    desc: { en: 'FUSE driver for Apple\'s APFS, fixed to build and run on FreeBSD by directing Gemini CLI (Pro model) through the work: a real-world test of prompt engineering on systems code.', sk: 'FUSE ovládač pre APFS od Applu, opravený tak, aby sa zostavil a bežal na FreeBSD pomocou riadenia Gemini CLI (Pro model): skutočná skúška prompt engineeringu na systémovom kóde.' } },
  { id: 'coffee-machine', repo: 'coffeeMachine', lang: 'Java', fields: ['software'], interests: ['learning'], image: `${P}/coffee.png`,
    title: 'Coffee machine', tag: { en: 'First Java project', sk: 'Prvý projekt v Jave' },
    desc: { en: 'First Java project from JetBrains Academy plus a few experiments around it.', sk: 'Prvý projekt v Jave z JetBrains Academy plus pár experimentov okolo.' } },
  { id: 'tables-cms', repo: 'tables-cms', fields: ['software'], interests: ['web', 'automation'],
    title: 'TABLES CMS', tag: { en: 'CMS that deploys to a static site', sk: 'CMS nasadzovaný ako statický web' },
    desc: { en: 'A CMS app with extensions that deploys into a static Vercel site, or exports JSON for Gatsby. Includes a collaboration server for editing together.', sk: 'CMS aplikácia s rozšíreniami, ktorá sa nasadzuje do statického Vercel webu alebo exportuje JSON pre Gatsby. Obsahuje kolaboračný server pre spoločné úpravy.' } },
  { id: 'findacat', repo: 'findacat-neo', lang: 'PHP', fields: ['software'], interests: ['web', 'data'], image: `${P}/findacat.png`,
    title: 'findacat.iairu.com', tag: { en: 'Cat pedigrees and inbreeding calculator', sk: 'Rodokmene mačiek a kalkulačka inbreedingu' },
    desc: { en: 'Helps people find and manage cats and their pedigrees, and calculates the inbreeding coefficient of a pair to judge whether mating is a good idea. Built with Laravel.', sk: 'Pomáha nájsť a spravovať mačky a ich rodokmene a vypočíta koeficient inbreedingu páru, aby bolo jasné, či je párenie dobrý nápad. Postavené na Laraveli.' },
    links: [{ label: 'findacat.iairu.com', href: 'https://findacat.iairu.com' }] },
  { id: 'notesort', repo: 'notesort', fields: ['ai', 'software'], interests: ['data', 'automation'], image: `${P}/notesort.png`,
    title: 'notesort', tag: { en: 'DistilBERT paragraph sorting', sk: 'Triedenie odstavcov pomocou DistilBERT' },
    desc: { en: 'A complete workflow to train and run a DistilBERT model that sorts paragraphs, with a labelling interface for creating the training data.', sk: 'Kompletný postup na trénovanie a spúšťanie modelu DistilBERT, ktorý triedi odstavce, vrátane rozhrania na značkovanie trénovacích dát.' } },
  { id: 'popclip-gemini', repo: 'popclip-gemini', fields: ['ai', 'software'], interests: ['automation', 'data'],
    title: 'PopClip × Gemini', tag: { en: 'Select text, ask Gemini', sk: 'Označ text, spýtaj sa Gemini' },
    desc: { en: 'A PopClip extension that sends selected text to Google Gemini and brings the answer back, anywhere on macOS.', sk: 'Rozšírenie PopClip, ktoré pošle označený text do Google Gemini a vráti odpoveď, kdekoľvek v macOS.' } },
  { id: 'shortcut', repo: 'shortcut', fields: ['software', 'systems'], interests: ['automation'], image: `${P}/shortcut.png`,
    title: 'shortcut', tag: { en: '"Add to Home Screen" for macOS', sk: '„Pridať na plochu“ pre macOS' },
    desc: { en: 'The iOS "Add to Home Screen" Safari feature, available on any recent macOS version via a shell script.', sk: 'Funkcia Safari „Pridať na plochu“ z iOS, dostupná na každej novšej verzii macOS cez shell skript.' } },
  { id: 'ytfico', repo: 'ytfico', fields: ['software'], interests: ['automation'], image: `${P}/ytfico.png`,
    title: 'ytfico', tag: { en: 'YouTube first-comment script', sk: 'Skript na prvý komentár na YouTube' },
    desc: { en: 'A YouTube API script that posts the first comment on new videos.', sk: 'Skript cez YouTube API, ktorý pridáva prvý komentár pod nové videá.' } },
  { id: 'ankiscreener', repo: 'AnkiScreener', worked: ['2020-09-23', '2020-10-07', 15], tools: ['Svelte', 'Electron', 'SCSS'], fields: ['software'], interests: ['automation', 'learning'],
    title: 'AnkiScreener', tag: { en: 'Screenshots to flashcards', sk: 'Snímky obrazovky na kartičky' },
    desc: { en: 'An Electron tool for taking lots of screenshots of study material quickly and exporting them as an Anki-importable CSV: a rich utility for fast creation of flashcards.', sk: 'Electron nástroj na rýchle snímanie veľkého množstva študijného materiálu s exportom do CSV importovateľného do Anki: bohatý nástroj na rýchle vytváranie kartičiek.' },
    links: [{ label: { en: 'Demo video', sk: 'Ukážkové video' }, href: 'https://www.youtube.com/watch?v=LO1rb8nfDX4' }] },
  { id: 'csrutils', repo: 'CSRutils', fields: ['systems'], interests: ['infra'], image: `${P}/csrutils.png`,
    title: 'CSRutils', tag: { en: 'Pick a safe csr-active-config', sk: 'Výber bezpečného csr-active-config' },
    desc: { en: 'Utilities that help work out the right SIP / csr-active-config value for your use case without leaving the system exposed.', sk: 'Nástroje, ktoré pomôžu nájsť správnu hodnotu SIP / csr-active-config pre tvoj prípad bez toho, aby zostal systém odkrytý.' } },
  { id: 'dolisty', repo: 'dolisty', rank: 3, image: `${P}/dolisty.png`, fields: ['software'], interests: ['web', 'automation'], year: 2026, tools: ['Windows', 'Linux', 'Android', 'Web'],
    app: { os: 'Windows, Linux, Android, Web', category: 'ProductivityApplication', license: 'MIT' },
    title: 'Dolisty', tag: { en: 'The to-do list where finishing feels like something', sk: 'To-do zoznam, v ktorom dokončenie niečo znamená' },
    desc: { en: 'A free, open-source to-do app for Windows, Linux, Android and the web (formerly twodolisty). Nested subtasks, a mind map for every task, list, board, calendar, matrix and timeline views, habits, karma and private end-to-end encrypted sync, with no account.', sk: 'Bezplatná to-do aplikácia s otvoreným kódom pre Windows, Linux, Android a web (predtým twodolisty). Vnorené podúlohy, myšlienková mapa ku každej úlohe, zobrazenia zoznam, tabuľa, kalendár, matica a časová os, návyky, karma a súkromná šifrovaná synchronizácia bez účtu.' },
    links: [{ label: 'dolisty.app', href: 'https://dolisty.app' }],
    progress: { value: 75, last: '2026-12-08', basis: {
      en: 'My own estimate, counted against the plan for a first full release: the rebuilt app with subtasks, mind maps, five views, habits, sync and 23 languages is out on dolisty.app; remaining work is polish, the Android build and wider testing. Renamed from twodolisty and rebranded.',
      sk: 'Môj vlastný odhad voči plánu prvého úplného vydania: prestavaná aplikácia s podúlohami, myšlienkovými mapami, piatimi zobrazeniami, návykmi, synchronizáciou a 23 jazykmi je na dolisty.app; ostáva doladenie, build pre Android a širšie testovanie. Premenované z twodolisty a nová identita.' } } },
  { id: 'notepadex', repo: 'notepadex', rank: 1, fields: ['software', 'systems'], interests: ['automation'], year: 2026, tools: ['Rust', 'Windows', 'macOS', 'Linux', 'Web'], lang: 'Rust',
    app: { os: 'Windows, macOS, Linux, Web', category: 'DeveloperApplication', license: 'GPL-3.0' },
    title: 'NotepadEX', tag: { en: 'The notepad, extended: Notepad++ in Rust', sk: 'Poznámkový blok, rozšírený: Notepad++ v Ruste' },
    desc: { en: 'A fast, native code editor with the classic Notepad++ menus, dialogs and shortcuts, rebuilt in Rust. In public beta for Windows, macOS, Linux and the browser, with git, language servers, a terminal, Markdown notes and diagrams built in. Free software under GPL-3.0.', sk: 'Rýchly natívny editor kódu s klasickými menu, dialógmi a skratkami Notepad++, prestavaný v Ruste. Vo verejnej bete pre Windows, macOS, Linux a prehliadač, so vstavaným gitom, jazykovými servermi, terminálom, Markdown poznámkami a diagramami. Slobodný softvér pod GPL-3.0.' },
    links: [{ label: 'notepadex.com', href: 'https://www.notepadex.com' }],
    progress: { value: 75, last: '2027-01-02', basis: {
      en: 'My own estimate on the way to version 1.0. NotepadEX is in public beta, with downloads for Windows, macOS and Linux and a web app, and new versions come out often. What remains is the rest of the Notepad++ and Zed features, signed builds and polish.',
      sk: 'Môj vlastný odhad na ceste k verzii 1.0. NotepadEX je vo verejnej bete, na stiahnutie pre Windows, macOS a Linux a ako webová aplikácia, a nové verzie vychádzajú často. Ostávajú zvyšné funkcie Notepad++ a Zed, podpísané buildy a doladenie.' } } },
  { id: 'honeypot-ids', repo: 'presshaven/presshaven', rank: 2, lang: 'Lua', fields: ['systems', 'software'], interests: ['infra'], image: `${P}/presshaven.png`,
    title: 'presshaven.io', tag: { en: 'Honeypot digital twin', sk: 'Digitálne dvojča honeypotu' },
    desc: { en: 'A honeypot digital-twin environment for more than just WooCommerce: bait services that record what attackers try, with observability dashboards and an autonomous attacker agent used to test how well the decoys hold up.', sk: 'Prostredie digitálneho dvojčaťa honeypotu nielen pre WooCommerce: návnadové služby, ktoré zaznamenajú, čo útočníci skúšajú, s observability dashboardmi a autonómnym útočníckym agentom na testovanie, ako dobre návnady obstoja.' },
    links: [{ label: 'presshaven.io', href: 'https://presshaven.io' }],
    progress: { value: 70, last: '2026-12-03', basis: {
      en: 'Counted in workstreams: attack simulation, observability dashboards, documentation site and the 12-run decoy sweep are done (4 of 6); the full attacker-agent sweep and the final report are still open. Roughly 180 commits between 23 October and 3 December, production deploys almost daily.',
      sk: 'Počítané v pracovných celkoch: simulácia útokov, observability dashboardy, dokumentačný web a 12-behový decoy sweep sú hotové (4 zo 6); plný sweep útočníckeho agenta a záverečná správa ostávajú. Približne 180 commitov od 23. októbra do 3. decembra, produkčné nasadenia takmer denne.' } } },
  { id: 'tpfanctrl3', repo: 'TPFanCtrl3', lang: 'Rust', year: 2026, fields: ['software', 'systems'], interests: ['infra', 'automation'], tools: ['Windows', 'Linux'],
    title: 'TPFanCtrl3', tag: { en: 'Fast, native fan control for business laptops', sk: 'Rýchle, natívne ovládanie ventilátorov pre biznis notebooky' },
    desc: { en: 'Fan control for business laptops on Windows and Linux, written in Rust: the successor of TPFanCtrl2, with fan curves, profiles, sensors and history, in a professional and a basic mode.', sk: 'Ovládanie ventilátorov pre biznis notebooky na Windowse a Linuxe, napísané v Ruste: nástupca TPFanCtrl2 s krivkami ventilátorov, profilmi, senzormi a históriou, v profesionálnom a základnom režime.' },
    links: [{ label: 'GitHub', href: 'https://github.com/iairu/TPFanCtrl3' }],
    progress: { value: 60, last: '2026-12-23', basis: {
      en: 'My own estimate: a working release with installers exists and the main modes are in place; hardware coverage on more laptop models and polish remain. New project, active in late December.',
      sk: 'Môj vlastný odhad: funguje vydanie s inštalátormi a hlavné režimy sú hotové; ostáva pokrytie ďalších modelov notebookov a doladenie. Nový projekt, aktívny koncom decembra.' } } },
  { id: 'richcord', repo: 'richcord', lang: 'C#', year: 2026, fields: ['software'], interests: ['automation'], tools: ['.NET 8', 'WPF', 'Windows'],
    title: 'Richcord', tag: { en: 'Rich presence for Discord', sk: 'Rich presence pre Discord' },
    desc: { en: 'A Windows tray app that shows what you are working on as your Discord status: it scans your PC and turns open apps into rich presence. Built with .NET 8 and WPF, Apache-2.0.', sk: 'Aplikácia v systémovej lište Windowsu, ktorá zobrazuje, na čom pracuješ, ako tvoj stav na Discorde: prehľadá PC a z otvorených aplikácií vytvorí rich presence. Postavené na .NET 8 a WPF, Apache-2.0.' },
    links: [{ label: 'GitHub', href: 'https://github.com/iairu/richcord' }],
    progress: { value: 50, last: '2026-12-23', basis: {
      en: 'My own estimate: releases, CI, docs and a privacy policy are in place; remaining are broader app detection and polish. New project, active in late December.',
      sk: 'Môj vlastný odhad: vydania, CI, dokumentácia a zásady súkromia sú hotové; ostáva širšie rozpoznávanie aplikácií a doladenie. Nový projekt, aktívny koncom decembra.' } } },
  { id: 'open-mincho-font', repo: 'OpenMinchoFont', lang: 'Python', year: 2026, fields: ['design', 'software'], interests: ['visual'], tools: ['Python'],
    app: { os: 'Windows, macOS, Linux', category: 'DesignApplication', license: 'Arphic Public License' },
    title: 'Open Mincho Mono', tag: { en: 'An open monospaced Mincho pixel font for code', sk: 'Otvorený monospace pixelový font Mincho pre kód' },
    desc: { en: 'An openly licensed stand-in for MS Mincho in text and code: crisp one-pixel strokes at small sizes, smooth outlines at large ones, in three families (smooth, Crisp, Pixel) with bold and italic. Covers Latin, Cyrillic, Vietnamese, Hindi, Japanese, Korean and Chinese, built only from open fonts.', sk: 'Otvorene licencovaná náhrada MS Mincho pre text a kód: ostré jednopixelové ťahy v malých veľkostiach, hladké obrysy vo veľkých, v troch rodinách (hladká, Crisp, Pixel) s tučným a kurzívou. Pokrýva latinku, cyrilicku, vietnamčinu, hindčinu, japončinu, kórejčinu a čínštinu, postavený len z otvorených fontov.' },
    links: [{ label: 'GitHub', href: 'https://github.com/iairu/OpenMinchoFont' }] },
  { id: 'glagolitic', repo: 'glagolitic', fields: ['software', 'design'], interests: ['web', 'visual'], image: `${P}/glagolitic.png`,
    title: 'Glagolitic converter', tag: { en: 'Latin to Glagolitic script', sk: 'Latinka na hlaholiku' },
    desc: { en: 'A converter between Latin and Glagolitic script, the oldest Slavic alphabet, built with Svelte.', sk: 'Prevodník medzi latinkou a hlaholikou, najstarším slovanským písmom, postavený na Svelte.' } },
  { id: 'iairu-com', repo: 'iairu.com', lang: 'Astro', fields: ['software', 'design'], interests: ['web', 'brand'], image: `${P}/code_thumbs.jpg`,
    title: 'iairu.com', tag: { en: 'This site, third generation', sk: 'Táto stránka, tretia generácia' },
    desc: { en: 'The portfolio you are on: Astro, no tracking, English and Slovak. It replaced a Svelte + Sapper site and merged the code and graphic design portfolios into one.', sk: 'Portfólio, na ktorom sa nachádzaš: Astro, bez sledovania, po anglicky a slovensky. Nahradilo stránku na Svelte + Sapper a spojilo programátorské a grafické portfólio do jedného.' },
    links: [{ label: 'iairu.com', href: 'https://iairu.com' }],
    progress: { value: 85, last: '2026-12-03', basis: {
      en: 'Counted against the third-generation rebuild: merged content, brand book, SEO, image and accessibility passes are shipped; ongoing work is content upkeep and new pages. About 40 commits since 6 October.',
      sk: 'Počítané voči prestavbe na tretiu generáciu: zlúčený obsah, brand book, SEO, obrázky a prístupnosť sú nasadené; priebežne ostáva údržba obsahu a nové stránky. Približne 40 commitov od 6. októbra.' } } },
  { id: 'llm-rag-dspy', repo: 'llm-rag-dspy-playground', fields: ['ai'], interests: ['data'],
    title: 'LLM RAG × DSPy playground', tag: { en: 'Retrieval-augmented generation notebooks', sk: 'Notebooky o RAG' },
    desc: { en: 'A Jupyter playground for retrieval-augmented generation with DSPy, where prompts are programmed and optimised rather than hand-tuned.', sk: 'Jupyter ihrisko pre retrieval-augmented generation s DSPy, kde sa prompty programujú a optimalizujú namiesto ručného ladenia.' } },
  { id: 'animenews-swift', repo: 'animenews-swift', fields: ['ai', 'software'], interests: ['data'], image: `${P}/animenews.png`,
    title: 'AnimeNews', tag: { en: 'Prompt-engineered SwiftUI demo', sk: 'SwiftUI demo vytvorené promptami' },
    desc: { en: 'A SwiftUI app built almost entirely by prompting: a work-in-progress demo of how far directed AI development can go on native iOS and macOS.', sk: 'SwiftUI aplikácia vytvorená takmer výlučne promptovaním: rozpracované demo toho, ako ďaleko sa dá dostať riadeným AI vývojom na natívnom iOS a macOS.' } },
  { id: 'gtts-gui', repo: 'gTTSgui', fields: ['software', 'ai'], interests: ['audio', 'automation'], image: `${P}/gtts.png`,
    title: 'gTTS GUI', tag: { en: 'Text-to-speech export', sk: 'Export textu na reč' },
    desc: { en: 'A text area and a save button over gTTS: type text, get a spoken audio file.', sk: 'Textové pole a tlačidlo uložiť nad gTTS: napíšeš text, dostaneš zvukový súbor.' } },
  { id: 'coqui-tts-gui', repo: 'Coqui-TTS-GUI', fields: ['software', 'ai'], interests: ['audio', 'data'], image: `${P}/coqui.png`,
    title: 'Coqui TTS GUI', tag: { en: 'Interface for using TTS and vocoder models', sk: 'Rozhranie na používanie TTS a vocoder modelov' },
    desc: { en: 'A text editor that interfaces with TTS and vocoder models: type the text, pick a voice and a vocoder, get the audio file. The interface for using Coqui\'s text-to-speech models and neural vocoders.', sk: 'Textový editor, ktorý obsluhuje TTS a vocoder modely: napíšeš text, vybereš hlas a vocoder a dostaneš zvukový súbor. Prostredie na tvorbu hlasu z textu cez TTS a vocodery od Coqui.' } },
  { id: 'usb-caps', repo: 'smvit-usbcaps-project-website', fields: ['hardware', 'systems'], interests: ['maker', 'infra'],
    title: 'USB-caps', tag: { en: 'Smart USB-TTL serial converter', sk: 'Inteligentný USB-TTL prevodník' },
    desc: { en: 'Advanced USB-TTL serial converter with automatic detection, BLE-based protection against USB Killers and a wireless terminal. Documentation site of the hardware project.', sk: 'Pokročilý USB-TTL sériový prevodník s automatickou detekciou, ochranou pred USB Killerom cez BLE a bezdrôtovým terminálom. Dokumentačný web hardvérového projektu.' } },
  { id: 'nightjar-gift', repo: 'ST-017-PromoSite', lang: 'Astro', fields: ['hardware', 'art3d', 'software'], interests: ['maker', 'visual', 'web', 'audio'], featured: true, image: '/img/nightjar-gift.png',
    title: 'NightJar.Gift', tag: { en: 'A CNC-carved nightjar that sings', sk: 'CNC vyrezaný lelek, ktorý spieva' },
    desc: { en: 'A wooden nightjar with a button on its back: hold it and the bird sings its churring night call, let go and it sleeps. CAD model, CNC toolpaths, board v1 to v8, documentation and the promo site, all in the open.', sk: 'Drevený lelek s tlačidlom na chrbte: podrž ho a vták zaspieva svoj vrčivý nočný hlas, pusti a zaspí. CAD model, CNC dráhy, dosky v1 až v8, dokumentácia a promo web, všetko otvorene.' },
    long: { en: 'NightJar.Gift is the project that sums up this portfolio: a 3D model becomes toolpaths, toolpaths become two halves of beech, and a circuit with no microcontroller and no firmware sits inside. It is built for the course Systems Thinking in IT and Digital Fabrication at FIIT STU. Every board revision, dead end and fix is documented.', sk: 'NightJar.Gift je projekt, ktorý zhŕňa celé toto portfólio: 3D model sa mení na dráhy nástroja, dráhy na dve polovice buku a vnútri je obvod bez mikrokontroléra a bez firmvéru. Vzniká v predmete Systémové myslenie v IT a digitálna fabrikácia na FIIT STU. Každá verzia dosky, slepá ulička a oprava je zdokumentovaná.' },
    links: [{ label: 'nightjar.gift', href: 'https://nightjar.gift' }, { label: { en: 'Documentation (KNIFES)', sk: 'Dokumentácia (KNIFES)' }, href: 'https://knifes.nightjar.gift', only: 'en' }, { label: { en: 'Watch', sk: 'Pozeriť' }, href: 'https://www.youtube.com/watch?v=6mqjNdsBB7U' }, { label: { en: 'NightJar Status Presentation', sk: 'NightJar Status Presentation' }, href: 'https://slides.nightjar.gift' }],
    progress: { value: 90, last: '2026-12-02', basis: {
      en: 'Counted against the course deliverables: CAD model, CNC toolpaths, boards v1 to v8, documentation, promo site and final presentation are all in place (about 9 of 10); what remains is the last polish and the handover. The promo site restyle landed on 2 December, the final presentation on 30 November.',
      sk: 'Počítané podľa výstupov predmetu: CAD model, CNC dráhy, dosky v1 až v8, dokumentácia, promo web a záverečná prezentácia sú hotové (asi 9 z 10); zostáva posledné doladenie a odovzdanie. Reštyle promo webu pristál 2. decembra, záverečná prezentácia 30. novembra.' } } },
  { id: 'angular-dotnet', repo: 'angular-dotnet-docker-boilerplate', fields: ['software', 'systems'], interests: ['web', 'infra'], image: `${P}/angulardotnet.png`,
    title: 'Angular + .NET boilerplate', tag: { en: 'Full-stack starter with Docker', sk: 'Full-stack základ s Dockerom' },
    desc: { en: 'Tested template: Angular front end, .NET C# back end, Docker and an Nginx reverse proxy so one port serves both.', sk: 'Otestovaná šablóna: Angular frontend, .NET C# backend, Docker a Nginx reverse proxy, aby oba bežali cez jeden port.' } },
  { id: 'react-springboot', repo: 'react-springboot-docker-boilerplate', fields: ['software', 'systems'], interests: ['web', 'infra'], image: `${P}/springbootreact.png`,
    title: 'React + Spring Boot boilerplate', tag: { en: 'Full-stack starter with Docker', sk: 'Full-stack základ s Dockerom' },
    desc: { en: 'Tested template: React front end, Java Spring Boot back end, Docker and an Nginx reverse proxy for a single port and domain.', sk: 'Otestovaná šablóna: React frontend, Java Spring Boot backend, Docker a Nginx reverse proxy pre jeden port a doménu.' } },
  { id: 'dbs-django', repo: 'dbs_django_postgresql', fields: ['software', 'systems'], interests: ['web', 'data'], image: `${P}/postgresql.png`,
    title: 'PostgreSQL REST API', tag: { en: 'Django REST over complex SQL', sk: 'Django REST nad zložitým SQL' },
    desc: { en: 'Django REST API for complex SELECT queries over a PostgreSQL database, built from scratch over an existing schema. A static snapshot of the API is online.', sk: 'Django REST API pre zložité SELECT dotazy nad databázou PostgreSQL, vytvorené od základov nad existujúcou schémou. Statická ukážka API je online.' },
    links: [{ label: { en: 'Static demo', sk: 'Statické demo' }, href: '/dbs/', only: 'en' }] },
  { id: 'decipher', repo: 'decipher', fields: ['systems'], interests: ['infra'], image: `${P}/decipher.png`,
    title: 'decipher', tag: { en: 'Ransomware decryption PoC', sk: 'PoC dešifrovania ransomvéru' },
    desc: { en: 'Proof of concept that recovers files encrypted by ransomware from a memory dump.', sk: 'Proof of concept, ktorý obnoví súbory zašifrované ransomvérom z výpisu pamäte.' } },
  { id: 'pcap-analyzer', repo: 'pcap_analyzer', fields: ['systems', 'software'], interests: ['infra', 'learning'], image: `${P}/pcap.png`,
    title: 'PCAP analyzer', tag: { en: 'Packet capture analysis', sk: 'Analýza zachytených paketov' },
    desc: { en: 'University project that reads .pcap captures and decodes frames, protocols and conversations.', sk: 'Školský projekt, ktorý číta .pcap záznamy a dekóduje rámce, protokoly a komunikácie.' } },
  { id: 'seehell', repo: 'seehell', fields: ['systems', 'software'], interests: ['infra', 'learning'], image: `${P}/seehell.png`,
    title: 'seehell', tag: { en: 'A Linux shell in C and x86 assembly', sk: 'Linuxový shell v C a x86 assembleri' },
    desc: { en: 'A basic Linux shell in C that talks to the kernel through hand-written x86 assembly syscalls.', sk: 'Základný linuxový shell v C, ktorý komunikuje s jadrom cez ručne písané x86 assembly syscally.' } },
  { id: 'tasm-counter', repo: 'tasm_counter', fields: ['software', 'systems'], interests: ['learning'],
    title: 'TASM counter', tag: { en: '16-bit MS-DOS character counter', sk: '16-bitový počítač znakov pre MS-DOS' },
    desc: { en: 'Counts different kinds of characters, processing arguments and files in 16-bit MS-DOS Turbo Assembler.', sk: 'Počíta rôzne druhy znakov a spracúva argumenty a súbory v 16-bitovom MS-DOS Turbo Assembleri.' } },
  { id: 'castlecall', repo: 'castlecall', fields: ['software', 'art3d'], interests: ['games', 'visual'],
    title: 'Castle Call', tag: { en: 'OpenGL 3D exploration', sk: '3D prieskum v OpenGL' },
    desc: { en: 'University OpenGL project: a small 3D world to explore, with models, lighting and camera written in C++.', sk: 'Školský projekt v OpenGL: malý 3D svet na preskúmanie, s modelmi, osvetlením a kamerou písanými v C++.' } },
  { id: 'clustering', repo: 'clustering', fields: ['ai'], interests: ['data', 'learning'],
    title: 'K-means clustering', tag: { en: 'Centroid clustering demo', sk: 'Demo zhlukovania centroidmi' },
    desc: { en: 'Demonstration of K-means centroid clustering over generated points.', sk: 'Ukážka zhlukovania K-means pomocou centroidov nad generovanými bodmi.' } },
  { id: 'zengarden', repo: 'zengarden', fields: ['ai'], interests: ['data', 'learning'],
    title: 'Zen garden', tag: { en: 'Tabu search evolution', sk: 'Evolúcia cez tabu search' },
    desc: { en: 'An attempt to solve the zen garden puzzle with tabu search and evolutionary methods.', sk: 'Pokus o vyriešenie hlavolamu zen záhrada pomocou tabu search a evolučných metód.' } },
  { id: 'astar-8puzzle', repo: 'astar_8puzzle', fields: ['ai', 'software'], interests: ['learning', 'data'],
    title: 'A* 8-puzzle', tag: { en: 'Informed search', sk: 'Informované prehľadávanie' },
    desc: { en: 'Solves the 8-puzzle with A* and different heuristics.', sk: 'Rieši hlavolam 8-puzzle pomocou A* a rôznych heuristík.' } },
  { id: 'privateshare', repo: 'PrivateShare', fields: ['software'], interests: ['automation'],
    title: 'PrivateShare', tag: { en: 'Share YouTube videos to e-mails', sk: 'Zdieľanie YouTube videí na e-maily' },
    desc: { en: 'Electron front end that quickly sets shared e-mails for many YouTube videos. Archived.', sk: 'Electron rozhranie na rýchle nastavenie zdieľaných e-mailov pre viacero YouTube videí. Archivované.' } },
  { id: 'ipv4calc', repo: 'ipv4calc', fields: ['systems', 'software'], interests: ['infra', 'learning'],
    title: 'IPv4 calculator', tag: { en: 'Network and broadcast in C', sk: 'Sieť a broadcast v C' },
    desc: { en: 'Small C program that calculates network, broadcast and number of connectable devices from any IP and mask. There is a written walkthrough of the maths.', sk: 'Malý C program, ktorý z ľubovoľnej IP a masky vypočíta sieť, broadcast a počet pripojiteľných zariadení. K matematike je písaný postup.' },
    links: [{ label: { en: 'Walkthrough', sk: 'Postup' }, href: 'doc:ipv4-calc' }] },
  { id: 'zprpr1', repo: 'zprpr1', fields: ['software'], interests: ['learning'],
    title: 'ZPRPR1', tag: { en: 'First C programming classes', sk: 'Prvé hodiny programovania v C' },
    desc: { en: 'School projects and exercises from very basic programming classes in C.', sk: 'Školské projekty a cvičenia z úplných základov programovania v C.' } },

  // ---------------- not (only) on GitHub: code ----------------
  { id: 'strukshow', worked: ['2020-06-01', '2020-08-03', 64], tools: ['Svelte', 'CockpitCMS', 'SCSS', 'PHP'], lang: 'Svelte', year: 2020, fields: ['software', 'design'], interests: ['web'], image: `${P}/strukshow.jpg`,
    title: 'StrukShow.com', tag: { en: 'Personal website with CockpitCMS', sk: 'Osobný web s CockpitCMS' },
    desc: { en: 'A complete modern personal website built on CockpitCMS and Svelte, with developer documentation covering hierarchy, CMS, Svelte, performance, SEO and deployment.', sk: 'Kompletný moderný osobný web postavený na CockpitCMS a Svelte, s vývojárskou dokumentáciou o hierarchii, CMS, Svelte, výkone, SEO a nasadení.' },
    links: [{ label: 'strukshow.com', href: 'https://www.strukshow.com' }, { label: { en: 'Developer docs', sk: 'Vývojárska dokumentácia' }, href: '/strukshow-docs/', only: 'sk' }] },
  { id: 'save-the-princess', worked: ['2020-02-21', '2020-06-24', 125], lang: 'JavaScript', year: 2020, fields: ['software', 'design'], interests: ['games'], image: `${P}/stp.jpg`,
    title: 'Save the Princess', tag: { en: 'Street Fighter style browser game', sk: 'Prehliadačová hra v štýle Street Fighter' },
    desc: { en: 'Vanilla JavaScript fighting game inspired by Street Fighter. First JavaScript project, built on the MVC pattern. Playable in the browser.', sk: 'Bojová hra vo vanilla JavaScripte inšpirovaná Street Fighterom. Prvý JavaScript projekt postavený na MVC. Dá sa hrať v prehliadači.' },
    links: [{ label: { en: 'Play', sk: 'Hrať' }, href: '/_dev/save-the-princess/game.html' }, { label: { en: 'Documentation (PDF)', sk: 'Dokumentácia (PDF)' }, href: '/dl/save-the-princess.pdf', only: 'sk' }] },
  { id: 'quantum', repo: 'quantum_game', lang: 'JavaScript', year: 2026, fields: ['software', 'art3d'], interests: ['games', 'learning', 'visual'], image: `${P}/quantum.png`, tools: ['WebGL'],
    title: { en: 'Psi in the quantum world', sk: 'Psi v kvantovom svete' }, tag: { en: '3D browser game that teaches quantum mechanics', sk: '3D prehliadačová hra, ktorá učí kvantovú mechaniku' },
    desc: { en: 'You are Psíčko, the quantum state ψ, exploring Hilbert Island. Eight portals lead to levels with Euler, Bloch, Feynman, Dirac, Rabi, Bell and Bohr: amplitudes and phase, spin measurement, the Bloch sphere, interference, bra-ket notation, resonance, entanglement and interpretations. A codex collects every symbol along the way. In Slovak, playable in the browser.', sk: 'Si Psíčko, kvantový stav ψ, a skúmaš Hilbertov ostrov. Osem portálov vedie do levelov s Eulerom, Blochom, Feynmanom, Diracom, Rabim, Bellom a Bohrom: amplitúda a fáza, meranie spinu, Blochova guľa, interferencia, bra-ket zápis, rezonancia, previazanosť a interpretácie. Kódex zbiera všetky symboly po ceste. Hrá sa v prehliadači.' },
    links: [{ label: { en: 'Play', sk: 'Hrať' }, href: 'https://quantum.iairu.com' }, { label: { en: 'Majorana Interactive Slides', sk: 'Majorana Interactive Slides' }, href: 'https://majorana.iairu.com' }] },
  { id: 'launchrentals', year: 2025, fields: ['software', 'systems'], interests: ['web', 'data', 'infra'], image: `${P}/rentals.png`, tools: ['Auth0', 'Swagger', 'Scrum'],
    title: 'LaunchRentals', tag: { en: 'Team project: SaaS for rental shops, FIIT STU', sk: 'Tímový projekt: SaaS pre požičovne, FIIT STU' },
    desc: { en: 'All-in-one SaaS for managing rental shops, built by a team of seven engineering students at FIIT STU for TPCup\'25: reservations, inventory, staff and CRM in one system. My part was backend, DevOps and the Scrum master role.', sk: 'All-in-one SaaS na správu požičovní, ktorý vytvoril tím siedmich študentov inžinierskeho štúdia na FIIT STU pre TPCup\'25: rezervácie, inventár, zamestnanci a CRM v jednom systéme. Mojou časťou bol backend, DevOps a rola Scrum mastra.' },
    links: [{ label: 'rentals.iairu.com', href: 'https://rentals.iairu.com' }, { label: { en: 'Team website', sk: 'Tímový web' }, href: '/_dev/launchrentals/index.html' }],
    gallery: ['/_dev/launchrentals/systems.jpg', '/_dev/launchrentals/stretnutie.jpg'] },
  { id: 'ahk-scripts', lang: 'AutoHotkey', year: 2018, fields: ['software'], interests: ['automation'], image: `${P}/service.jpg`,
    title: 'AutoHotkey scripts', tag: { en: '26+ daily automations', sk: '26+ každodenných automatizácií' },
    desc: { en: 'More than 26 AutoHotkey scripts for repetitive digital chores: window layout, keybinds for animation and video software, bulk export, ticket buying and more.', sk: 'Viac ako 26 AutoHotkey skriptov pre opakované digitálne činnosti: rozloženie okien, skratky pre animačný a video softvér, hromadný export, kupovanie lístkov a ďalšie.' },
    links: [{ label: { en: 'Write-up', sk: 'Popis' }, href: 'doc:ahk' }] },
  { id: 'quiz', year: 2026, lang: 'Astro', fields: ['software'], interests: ['learning'], image: `${P}/quiz.png`,
    title: 'Quiz', tag: { en: 'University quizzes', sk: 'Univerzitné kvízy' },
    desc: { en: 'Quizzes for university courses behind a Google sign-in with a @stuba.sk account, with an account area and a leaderboard at quiz.iairu.com.', sk: 'Kvízy pre univerzitné kurzy za Google prihlášením s účtom @stuba.sk, počasie aj sekciu účtov a leaderboard na quiz.iairu.com.' },
    links: [{ label: 'quiz.iairu.com', href: 'https://quiz.iairu.com' }],
    progress: { value: 60, last: '2026-11-27', basis: {
      en: 'Judged from what runs at quiz.iairu.com: sign-in, account area and leaderboard work, while question sets for more courses are still being added. 14 commits between 5 and 27 November.',
      sk: 'Odhad podľa toho, čo beží na quiz.iairu.com: prihlásenie, sekcia účtu a leaderboard fungujú, zatiaľ čo sady otázok pre ďalšie kurzy sa dopĺňajú. 14 commitov od 5. do 27. novembra.' } } },

  // ---------------- art and design ----------------
  { id: 'echo', year: 2026, fields: ['art3d', 'design'], interests: ['visual', 'audio'], image: `${P}/echo.jpg`,
    title: 'Echo', tag: { en: '3D animated music video', sk: '3D animovaný videoklip' },
    desc: { en: 'A 3D animated music video made by me for Brian Struk: the animation, the look and the edit.', sk: '3D animovaný videoklip, ktorý som vytvoril pre Briana Struka: animácia, vizuál aj strih.' },
    links: [{ label: 'brianstruk.com', href: 'https://brianstruk.com' }, { label: { en: 'Music video', sk: 'Videoklip' }, href: 'https://www.youtube.com/watch?v=tlIpi9zFVsc' }],
    embed: 'https://www.youtube-nocookie.com/embed/tlIpi9zFVsc' },
  { id: 'pain-sneaks-in', year: 2026, fields: ['art3d', 'design'], interests: ['visual', 'audio'], image: `${P}/pain-sneaks-in.jpg`,
    title: 'Pain Sneaks In', tag: { en: '3D animation with music by Brian Struk', sk: '3D animácia s hudbou Briana Struka' },
    desc: { en: 'A 3D animated clip made by me in 2026 with the help of Claude Fable 5.2, to music by Brian Struk: a glowing corridor of lit frames rushing toward the title.', sk: '3D animovaný klip, ktorý som vytvoril v roku 2026 s pomocou Claude Fable 5.2, na hudbu Briana Struka: žiariaci tunel osvetlených rámov, ktorý sa rúti k názvu.' },
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/watch?v=2Je3WPwjfI0' }] },
  { id: 'bad-apple', year: 2026, fields: ['art3d', 'design'], interests: ['visual', 'audio'], image: `${P}/bad-apple.jpg`,
    title: 'Bad Apple!! lyric video', tag: { en: 'Animated lyric video, made with Claude Fable 5.2', sk: 'Animované lyric video, vytvorené s Claude Fable 5.2' },
    desc: { en: 'An animated lyric video for Bad Apple!!, made by me in 2026 with the help of Claude Fable 5.2: monochrome kinetic Japanese type drifting through soft grey swirls and particles.', sk: 'Animované lyric video k piesni Bad Apple!!, ktoré som vytvoril v roku 2026 s pomocou Claude Fable 5.2: čiernobiela pohyblivá japonská typografia plávajúca v mäkkých sivých vírivkách a časticiach.' },
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/watch?v=JGqszHCIEac' }] },
  { id: 'zenit', year: 2017, fields: ['design'], interests: ['brand'], image: `${A}/zenit/promo.jpg`, tools: ['Adobe Illustrator'],
    title: 'ZENIT', tag: { en: 'Logo for a graphic design competition', sk: 'Logo pre grafickú súťaž' },
    desc: { en: 'Logo for the ZENIT graphic design competition in Slovakia, created for the competition itself in October 2017, with a design manual.', sk: 'Logo pre slovenskú grafickú súťaž ZENIT, vytvorené v rámci súťaže v októbri 2017, s dizajn manuálom.' },
    logo: `${A}/zenit/logo.svg`, bg: `${A}/zenit/bg.jpg`, gallery: [`${A}/zenit/promo.jpg`],
    links: [{ label: { en: 'Logo (PDF)', sk: 'Logo (PDF)' }, href: '/gfx/dl/zenit/logo.pdf' }, { label: { en: 'Design manual (PDF)', sk: 'Dizajn manuál (PDF)' }, href: '/gfx/dl/zenit/manual.pdf' }] },
  { id: 'domkultury', year: 2017, fields: ['design'], interests: ['brand'], image: `${A}/domkultury/promo.jpg`, tools: ['Adobe Illustrator'],
    title: 'Dom kultúry Javorina', tag: { en: 'Competition logo concept', sk: 'Súťažný koncept loga' },
    desc: { en: 'Competition logo concept for a cultural house, November 2017. They never called back, but the logo is still good.', sk: 'Súťažný koncept loga pre dom kultúry, november 2017. Neozvali sa naspäť, ale logo je stále dobré.' },
    logo: `${A}/domkultury/logo.svg`, bg: `${A}/domkultury/bg.jpg`, gallery: [`${A}/domkultury/promo.jpg`] },
  { id: 'ghast', year: 2017, fields: ['design'], interests: ['brand', 'visual'], image: `${A}/ghast/promo.jpg`, tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    title: 'Ghast Energy', tag: { en: 'Energy drink concept', sk: 'Koncept energetického nápoja' },
    desc: { en: 'Brand and packaging concept for an energy drink, a closing exam project from May 2017.', sk: 'Koncept značky a obalu pre energetický nápoj, klauzúrna práca z mája 2017.' },
    logo: `${A}/ghast/logo.svg`, bg: `${A}/ghast/bg.jpg`, gallery: [`${A}/ghast/promo.jpg`] },
  { id: 'kooptn', year: 2018, fields: ['design'], interests: ['brand'], image: `${A}/kooptn/promo.jpg`, tools: ['Adobe Illustrator'],
    title: { en: 'School cooperation', sk: 'Spolupráca škôl' }, tag: { en: 'Logo for a cooperation of schools', sk: 'Logo pre spolok škôl' },
    desc: { en: 'The task was to invent a logo for a cooperation of schools that had no name yet, February 2018. Includes the drafts and the defence.', sk: 'Úlohou bolo vymyslieť logo pre spolok škôl, ktorý ešte nemal názov, február 2018. Obsahuje návrhy aj obhajobu.' },
    logo: `${A}/kooptn/logo.svg`, bg: `${A}/kooptn/bg.jpg`, gallery: [`${A}/kooptn/promo.jpg`, `${A}/kooptn/promo2.jpg`],
    links: [{ label: { en: 'Logo (PDF)', sk: 'Logo (PDF)' }, href: '/gfx/dl/kooptn/logo.pdf' }, { label: { en: 'Drafts 1 (PDF)', sk: 'Návrhy 1 (PDF)' }, href: '/gfx/dl/kooptn/navrhy-1.pdf' }, { label: { en: 'Drafts 2 (PDF)', sk: 'Návrhy 2 (PDF)' }, href: '/gfx/dl/kooptn/navrhy-2.pdf' }, { label: { en: 'Defence (PDF)', sk: 'Obhajoba (PDF)' }, href: '/gfx/dl/kooptn/obhajoba.pdf' }] },
  { id: 'drot', year: 2018, fields: ['design'], interests: ['brand', 'web'], image: `${A}/drot/promo.jpg`, tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    title: 'Drôt', tag: { en: 'Social network concept on the theme of "thread"', sk: 'Návrh sociálnej siete na tému „vlákno“' },
    desc: { en: 'Brand and interface concept for a social network themed around a thread, a closing exam project from May 2018.', sk: 'Koncept značky a rozhrania sociálnej siete na tému vlákna, klauzúrna práca z mája 2018.' },
    logo: `${A}/drot/logo.svg`, bg: `${A}/drot/bg.jpg`, gallery: [`${A}/drot/promo.jpg`, `${A}/drot/promo2.jpg`] },
  { id: 'slniecko', year: 2018, fields: ['design'], interests: ['brand'], image: `${A}/slniecko/promo.jpg`, tools: ['Adobe Illustrator'],
    title: 'Slniečko', tag: { en: 'Travel agency logo concept', sk: 'Koncept loga cestovnej kancelárie' },
    desc: { en: 'Logo concept for the travel agency Slniečko ("little sun"), November 2018.', sk: 'Koncept loga pre cestovnú kanceláriu Slniečko, november 2018.' },
    logo: `${A}/slniecko/logo.svg`, bg: `${A}/slniecko/bg.jpg`, gallery: [`${A}/slniecko/promo.jpg`] },
  { id: 'web-designs', year: 2018, fields: ['design', 'software'], interests: ['web', 'brand'], image: `${A}/branokuzelnik.jpg`, tools: ['HTML', 'CSS', 'Adobe Photoshop'],
    title: { en: 'Website designs', sk: 'Návrhy webov' }, tag: { en: 'BS servis, Braňo Kúzelník, BUST design', sk: 'BS servis, Braňo Kúzelník, BUST design' },
    desc: { en: 'Early client websites designed and coded by hand: a textile service, a magician and a design studio.', sk: 'Prvé klientske weby navrhnuté a naprogramované ručne: textilný servis, kúzelník a dizajnérske štúdio.' },
    gallery: [`${A}/bolstrun.jpg`, `${A}/branokuzelnik.jpg`, `${A}/bustdesign.jpg`, `${A}/iairu.jpg`] },
  { id: 'comics', year: 2024, fields: ['design', 'art3d'], interests: ['visual'], image: `${P}/comic.png`, tools: ['Procreate', 'Clip Studio Paint'],
    title: { en: 'Comic book', sk: 'Komiks' }, tag: { en: 'Sample pages', sk: 'Ukážkové strany' },
    desc: { en: 'Some sample pages from my comic book.', sk: 'Niekoľko ukážkových strán z môjho komiksu.' },
    gallery: srcs('comics'), thumbs: thumbs('comics'), alts: alts('comics') },
  { id: 'illustration', year: 2022, fields: ['design'], interests: ['visual'], tools: ['Procreate', 'Clip Studio Paint'],
    title: { en: 'Illustration', sk: 'Ilustrácia' }, tag: { en: 'Selected illustrations, mostly from around 2022', sk: 'Vybrané ilustrácie, väčšinou z okolia roku 2022' },
    desc: { en: 'Selected illustrations from my work, mostly dated around 2022.', sk: 'Vybrané ilustrácie z mojej tvorby, väčšinou datované okolo roku 2022.' },
    gallery: srcs('illustration'), thumbs: thumbs('illustration'), alts: alts('illustration') },
  { id: 'sketches', year: 2024, fields: ['design', 'art3d'], interests: ['visual'], tools: ['Procreate', 'Clip Studio Paint'],
    title: { en: 'Sketches', sk: 'Skice' }, tag: { en: 'From the ayu_animations account', sk: 'Z účtu ayu_animations' },
    desc: { en: 'Sketches related to my animations, published as ayu_animations.', sk: 'Skice súvisiace s mojimi animáciami, zverejnené ako ayu_animations.' },
    gallery: srcs('sketches'), thumbs: thumbs('sketches'), alts: alts('sketches') },
  { id: 'environment-paintings', year: 2022, fields: ['design', 'art3d'], interests: ['visual'], tools: ['Procreate', 'Clip Studio Paint'],
    title: { en: 'Environment paintings', sk: 'Maľby prostredí' }, tag: { en: 'Background art for my animation', sk: 'Pozadia pre moju animáciu' },
    desc: { en: 'Sample environment paintings, mostly background art for my animation.', sk: 'Ukážkové maľby prostredí, väčšinou pozadia pre moju animáciu.' },
    gallery: srcs('paintings'), thumbs: thumbs('paintings'), alts: alts('paintings') },
  { id: 'painting-costume', year: 2017, fields: ['design'], interests: ['visual', 'maker'], tools: ['Acrylic', 'Oil', 'EVA foam'],
    title: { en: 'Painting & costume making', sk: 'Maľba a kostýmy' }, tag: { en: 'Traditional craft', sk: 'Tradičné remeslo' },
    desc: { en: 'Acrylic and oil on canvas, focused on expressionism and portraits, plus hand-built costumes and props from fabric and EVA foam.', sk: 'Akryl a olej na plátne so zameraním na expresionizmus a portréty, plus ručne vyrobené kostýmy a rekvizity z látky a EVA peny.' } },
  { id: 'layf-animation', year: 2016, fields: ['art3d', 'design'], interests: ['visual'], image: `${P}/layf/cover.jpg`, tools: ['Blender', 'Clip Studio Paint'],
    title: { en: 'layf (animated series)', sk: 'layf (animovaný seriál)' }, tag: { en: 'In the making since 2016', sk: 'Vzniká od roku 2016' },
    desc: { en: 'An animated series I have worked on extensively since early 2016, about the time I started learning Japanese (unrelated). Restarted from scratch in 2020 for artistic improvement and mostly on hiatus since 2021.', sk: 'Animovaný seriál, na ktorom intenzívne pracujem od začiatku roku 2016, približne v čase, keď som sa začal učiť japončinu (nesúvisí). V roku 2020 som ho začal úplne odznova kvôli umeleckému zlepšeniu a od roku 2021 je väčšinou pozastavený.' },
    long: { en: 'Two runs of the same idea. The first ran from 2016 to 2019: short everyday scenes from a childhood in Slovakia, drawn frame by frame, with 15 episodes finished and many more planned. The 2020 restart redrew the world from scratch, which is where the environment paintings and sketches on this site come from.', sk: 'Dva behy jedného nápadu. Prvý trval od roku 2016 do 2019: krátke každodenné scény z detstva na Slovensku, kreslené po políčkach, s 15 dokončenými epizódami a mnohými ďalšími v pláne. Reštart v roku 2020 prekreslil svet od základov, odtiaľ pochádzajú aj maľby prostredí a skice na tejto stránke.' },
    story: [
      { h: { en: 'Finished: the first 15 episodes', sk: 'Dokončené: prvých 15 epizód' },
        p: { en: 'Episodes 1 to 7 were taken all the way to a rendered cut, and their source files are kept: the intro, First breath, A stroll, B\'day, Rip, First steps, Eating paper, A distant summer trip, Car breakdown, Left outside, Glorious kakao, Nuclear shelter, House showcase, Preschool part 1 and Upstairs room. Each is a small family scene, with sound effects and timing fixed in the edit.', sk: 'Epizódy 1 až 7 boli dotiahnuté až do vyrenderovaného strihu a ich zdrojové súbory sú uschované: intro, First breath, A stroll, B\'day, Rip, First steps, Eating paper, A distant summer trip, Car breakdown, Left outside, Glorious kakao, Nuclear shelter, House showcase, Preschool part 1 a Upstairs room. Každá je malá rodinná scénka so zvukovými efektmi a načasovaním doladeným v strihu.' } },
      { h: { en: 'Unfinished: episodes 8 to 16', sk: 'Nedokončené: epizódy 8 až 16' },
        p: { en: 'These have a written plot and storyboard, and some have most of their scenes drawn. Keys and Lockout (10): a kid finds a box of keys, locks every door, hides upstairs, the key jams, and dad rescues the day with the neighbour\'s ladder through an open window. Fishes and Aquarium (11): a day at grandma\'s ends with a goldfish in a sphere tank, then a shelf that is too high. Tourism of nearby hills (12-1) is a mushroom walk, Orechy (12-3) a bike ride to pick walnuts, and Tatry 2004 (12-2) a storm night followed by the morning TV news. High Tatras Nightmare (14) is a family mountain trip that goes wrong, with seven full-size scene paintings. Preschool 2 has an ant episode and a silent night-time burglary. The scenes of Focus on mom\'s job, in two versions, exist as storyboard and rough animation. None of these got a final render.', sk: 'Tieto majú napísaný dej a storyboard a niektoré majú väčšinu scén nakreslenú. Keys a Lockout (10): decko nájde krabicu s kľúčmi, zamkne všetky dvere, schová sa hore, kľúč sa zasekne a oco všetko zachráni susedovým rebríkom cez otvorené okno. Fishes a Aquarium (11): deň u babky sa skončí zlatou rybkou v guľatom akváriu a potom príde príliš vysoká polica. Tourism of nearby hills (12-1) je hubárska prechádzka, Orechy (12-3) cesta na bicykli po orechy a Tatry 2004 (12-2) búrková noc s ranným televíznym spravodajstvom. High Tatras Nightmare (14) je rodinný výlet do hôr, ktorý nevyjde, so siedmimi maľbami scén v plnej veľkosti. Preschool 2 má epizódu o mravcoch a tichý nočný vlam. Scény Focus on mom\'s job, v dvoch verziách, existujú ako storyboard a hrubá animácia. Žiadna z nich nedostala finálny render.' } },
      { h: { en: 'Only started: episodes 17 to 44', sk: 'Len rozbehnuté: epizódy 17 až 44' },
        p: { en: 'Titles and set-ups for Grandma, Italy, Ireland, the first elementary class, school club, family PC, satellite TV, forest races, window change and more, usually just a folder with timelapses or a rough 3D room. The last block, 23 to 44, is a side track of MMO atmosphere studies for Metin2, 4Story, Perfect World and World of Warcraft zones, kept as reference screens and early paint-overs.', sk: 'Názvy a východiská pre Babku, Taliansko, Írsko, prvú triedu základnej školy, školský krúžok, rodinné PC, satelit, lesné preteky, výmenu okien a ďalšie, väčšinou len priečinok s timelapsmi alebo hrubá 3D izba. Posledný blok, 23 až 44, je vedľajšia vetva štúdií atmosféry MMO hier pre Metin2, 4Story, Perfect World a zóny World of Warcraft, uchovaná ako referenčné obrázky a prvé paint-overy.' } },
      { h: { en: 'How an episode was made', sk: 'Ako vznikala epizóda' },
        p: { en: 'The notes in the archive give the pipeline: storyline first, 3D backgrounds in Blender rendered at 4K and above, then storyboard, line animation, in-betweens and colour in TVPaint, composite in After Effects, sound and timing in Vegas, and a final pass of grading, sub-pixel RGB split, motion blur and light film grain, encoded at a very high bitrate. Around that sits an asset library of about 600 MB: characters, 3D models of the hospital, a school, a train and the Zlatovce area, painted environments of real places, car models, sound effects and colour palettes. Next to the episodes is a small music album, Boundaries v1, with eight tracks and two suites marked incomplete.', sk: 'Poznámky v archíve dávajú celý postup: najprv dej, potom 3D pozadia v Blenderi renderované v 4K a viac, následne storyboard, línie animácie, medzifázy a farby v TVPainte, kompozícia v After Effects, zvuk a načasovanie vo Vegase a záverečné úpravy: grading, sub-pixelový RGB split, motion blur a jemné filmové zrno, enkódované s veľmi vysokým bitrate. Okolo toho stojí knižnica podkladov okolo 600 MB: postavy, 3D modely nemocnice, školy, vlaku a okolia Zlatoviec, maľované prostredia skutočných miest, modely áut, zvukové efekty a farebné palety. Popri epizódach je malý hudobný album Boundaries v1 s ôsmimi skladbami a dvoma suitami označenými ako nedokončené.' } },
    ],
    gallery: [...L.map((x) => `${P}/layf/${x[0]}.jpg`), ...srcs('animation')], thumbs: [...L.map((x) => `${P}/layf/${x[0]}_t.jpg`), ...thumbs('animation')], alts: [...L.map((x) => x[1]), ...alts('animation')], galleryTitle: { en: 'Paintings and work in progress', sk: 'Maľby a rozpracované' } },

  // ---------------- research and presentations ----------------
  { id: 'find-a-cat-thesis', lang: 'PHP', year: 2024, fields: ['software', 'systems'], interests: ['data', 'web'], worked: ['2022-09-20', '2024-05-16', 605], tools: ['Laravel', 'MySQL', 'Docker', 'Bootstrap'], image: `${P}/finacatthesis.png`,
    title: { en: 'Find A Cat: Bachelor thesis', sk: 'Find A Cat: bakalárska práca' }, tag: { en: 'Bachelor thesis in Informatics, FIIT STU', sk: 'Bakalárska práca z informatiky, FIIT STU' },
    desc: { en: 'My Bachelor thesis: exploratory data analysis and a redesigned, modular evidence system for animal (cat pedigree) databases, implemented in Laravel with a Docker image.', sk: 'Moja bakalárska práca: prieskumná analýza dát a prepracovaný, modulárny evidenčný systém pre databázy zvierat (rodokmene mačiek), implementovaný v Laraveli s Docker image.' },
    links: [{ label: { en: 'Read the summary', sk: 'Prečítať zhrnutie' }, href: 'doc:find-a-cat-thesis' }, { label: { en: 'Thesis (PDF)', sk: 'Práca (PDF)' }, href: '/dl/find-a-cat-thesis.pdf' }, { label: { en: 'Presentation (PDF)', sk: 'Prezentácia (PDF)' }, href: '/dl/find-a-cat-presentation.pdf' }, { label: 'CRZP.sk', href: 'http://CRZP.sk' }] },
  { id: 'right-to-repair', year: 2020, fields: ['hardware'], interests: ['maker', 'learning'], worked: ['2020-12-03', '2020-12-08', 5], tools: ['Presentation'], image: `${P}/righttorepair.png`,
    title: { en: 'Right to Repair', sk: 'Právo na opravu' }, tag: { en: 'A presentation, and the dark side of Apple', sk: 'Prezentácia a tmavá stránka Applu' },
    desc: { en: 'A presentation covering the Right to Repair and, on a related note, the dark side of Apple.', sk: 'Prezentácia o práve na opravu a, v súvislosti s tým, o tmavej stránke Applu.' },
    links: [{ label: { en: 'Video', sk: 'Video' }, href: 'https://www.youtube.com/watch?v=x2ToofrDWzw' }, { label: { en: 'Slides (PDF)', sk: 'Snímky (PDF)' }, href: '/dl/right-to-repair-prez.pdf' }] },
];

const KNOWN_LANG = { 'Jupyter Notebook': 'Python (notebook)' };

// Picture order: a hand-picked one, else one taken from the project's GitHub repository
// (src/data/repo-images.json). With neither, image is null and the card/detail page draws a
// simple SVG stand-in (components/ProjectThumb.astro) from the project's field and interest.
export const projects = raw.map((p) => {
  const r = p.repo ? gh[p.repo] : null;
  if (p.repo && !r) throw new Error(`projects.js: repo ${p.repo} missing from repos.json (run npm run sync:repos)`);
  const language = p.lang !== undefined ? p.lang : r ? (KNOWN_LANG[r.language] ?? r.language) : null;
  const links = (p.links || []).map((l) => ({ ...l }));
  return {
    ...p,
    image: p.image ?? p.thumbs?.[0] ?? (repoImages[p.id] ? `/img/repos/${p.id}.jpg` : null),
    language,
    stars: r ? r.stars : 0,
    year: p.year ?? Number(r.created.slice(0, 4)),
    updated: r ? r.pushed : null,
    repoUrl: r ? r.url : null,
    fork: r ? r.fork : false,
    archived: r ? r.archived : false,
    links,
  };
}).sort((a, b) => b.stars - a.stars || (b.updated || `${b.year}`).localeCompare(a.updated || `${a.year}`) || a.id.localeCompare(b.id));

export const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

/** Hand-picked work, best first. Shown on the home page and at the top of the project list's default order. */
export const picks = ['nightjar-gift', 'notepadex', 'honeypot-ids', 'dolisty', 'tpfanctrl3', 'findacat'].map((id) => byId[id]);
/** Default order of the project list: the picks, then by stars. */
export const ordered = [...picks, ...projects.filter((p) => !picks.includes(p))];

/** Count items per key for a facet, only counting keys present. */
export function facet(list, pick) {
  const m = new Map();
  for (const p of list) for (const k of [].concat(pick(p) ?? [])) m.set(k, (m.get(k) || 0) + 1);
  return m;
}

/** Projects with a progress bar: hand-ranked ones first (rank 1 = biggest investment), then the rest by most recent activity. */
export const inFocus = projects.filter((p) => p.progress).sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99) || b.progress.last.localeCompare(a.progress.last) || b.progress.value - a.progress.value);
