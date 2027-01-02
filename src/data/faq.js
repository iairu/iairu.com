// Answer-ready questions for the projects people ask about most. Each answer stands on its own (no "it", no "see above"),
// so search snippets, AI Overviews and chat assistants can quote it as is. Rendered on the project page,
// emitted as FAQPage JSON-LD, and repeated in /llms-full.txt. Only state facts that are also true on the project's own site.
// `features` feeds SoftwareApplication.featureList.
const q = (en, sk) => ({ en, sk });

export const faq = {
  notepadex: {
    features: [q('Classic Notepad++ menus, dialogs and shortcuts', 'Klasické menu, dialógy a skratky Notepad++'), q('Written in Rust', 'Napísané v Ruste'), q('Windows, macOS, Linux and a web app', 'Windows, macOS, Linux a webová aplikácia'), q('Git, language servers, a terminal and a debugger', 'Git, jazykové servery, terminál a debugger'), q('Markdown notes, diagrams and a log viewer', 'Markdown poznámky, diagramy a prehliadač logov'), q('Free software under GPL-3.0', 'Slobodný softvér pod GPL-3.0')],
    items: [
      { q: q('What is NotepadEX?', 'Čo je NotepadEX?'),
        a: q('NotepadEX is a fast, native source code editor by Ondrej "iairu" Špánik. It rebuilds Notepad++ in Rust, with the familiar menus, dialogs and keyboard shortcuts, and adds git, language servers, a terminal, Markdown notes and diagrams.', 'NotepadEX je rýchly natívny editor zdrojového kódu od Ondreja „iairu“ Špánika. Je to Notepad++ prestavaný v Ruste so známymi menu, dialógmi a klávesovými skratkami a pridáva git, jazykové servery, terminál, Markdown poznámky a diagramy.') },
      { q: q('Is NotepadEX free?', 'Je NotepadEX zadarmo?'),
        a: q('Yes. NotepadEX is free software released under the GPL-3.0 licence, and its source code is on GitHub.', 'Áno. NotepadEX je slobodný softvér vydaný pod licenciou GPL-3.0 a jeho zdrojový kód je na GitHube.') },
      { q: q('Which platforms does NotepadEX support?', 'Aké platformy NotepadEX podporuje?'),
        a: q('NotepadEX runs on Windows, macOS and Linux, and as a web app in the browser.', 'NotepadEX beží na Windowse, macOS a Linuxe a ako webová aplikácia v prehliadači.') },
      { q: q('Is NotepadEX ready to use?', 'Je NotepadEX pripravený na používanie?'),
        a: q('Yes, as a public beta. NotepadEX can be downloaded now, and new versions come out often. The builds are not signed yet, so Windows and macOS ask before the first start.', 'Áno, ako verejná beta. NotepadEX sa dá stiahnuť už teraz a nové verzie vychádzajú často. Buildy ešte nie sú podpísané, preto sa Windows a macOS pred prvým spustením spýtajú.') },
      { q: q('Does NotepadEX run Notepad++ plugins?', 'Fungujú v NotepadEX pluginy pre Notepad++?'),
        a: q('Yes, on Windows. NotepadEX also supports Zed extensions, its own sandboxed plugins and Lua scripts.', 'Áno, na Windowse. NotepadEX podporuje aj rozšírenia pre Zed, vlastné izolované pluginy a skripty v jazyku Lua.') },
      { q: q('Where can I find NotepadEX?', 'Kde nájdem NotepadEX?'),
        a: q('Downloads and the source code are at github.com/iairu/notepadex, and the website is notepadex.com.', 'Súbory na stiahnutie a zdrojový kód sú na github.com/iairu/notepadex a web je notepadex.com.') },
    ],
  },
  dolisty: {
    features: [q('Nested subtasks', 'Vnorené podúlohy'), q('A mind map for every task', 'Myšlienková mapa ku každej úlohe'), q('List, board, calendar, matrix and timeline views', 'Zobrazenia zoznam, tabuľa, kalendár, matica a časová os'), q('Habits and karma', 'Návyky a karma'), q('Private end-to-end encrypted sync without an account', 'Súkromná šifrovaná synchronizácia bez účtu'), q('25 languages', '25 jazykov')],
    items: [
      { q: q('What is Dolisty?', 'Čo je Dolisty?'),
        a: q('Dolisty is a free, open-source to-do app for Windows, Mac, Linux, Android, iPhone and the web, made by Ondrej "iairu" Špánik. It was formerly called twodolisty.', 'Dolisty je bezplatná to-do aplikácia s otvoreným kódom pre Windows, Mac, Linux, Android, iPhone a web od Ondreja „iairu“ Špánika. Predtým sa volala twodolisty.') },
      { q: q('Is Dolisty free, and do I need an account?', 'Je Dolisty zadarmo a potrebujem účet?'),
        a: q('Dolisty is free and open source under the MIT licence. It needs no account; sync is private and end-to-end encrypted.', 'Dolisty je zadarmo a s otvoreným kódom pod licenciou MIT. Nepotrebuje účet; synchronizácia je súkromná a šifrovaná end-to-end.') },
      { q: q('What can Dolisty do?', 'Čo Dolisty vie?'),
        a: q('Nested subtasks, a mind map for every task, list, board, calendar, matrix and timeline views, habits, karma and encrypted sync. The interface is available in 25 languages.', 'Vnorené podúlohy, myšlienkovú mapu ku každej úlohe, zobrazenia zoznam, tabuľa, kalendár, matica a časová os, návyky, karmu a šifrovanú synchronizáciu. Rozhranie je v 25 jazykoch.') },
      { q: q('Where can I use Dolisty?', 'Kde môžem Dolisty používať?'),
        a: q('On the web at dolisty.app, and as an app for Windows, Mac, Linux, Android and iPhone. The phone apps are not in the app stores yet, so they are installed from the downloaded file.', 'Na webe na dolisty.app a ako aplikáciu pre Windows, Mac, Linux, Android a iPhone. Aplikácie pre telefóny ešte nie sú v obchodoch s aplikáciami, preto sa inštalujú zo stiahnutého súboru.') },
    ],
  },
  'open-mincho-font': {
    features: [q('Three families: smooth, Crisp and one-pixel Pixel', 'Tri rodiny: hladká, Crisp a jednopixelová Pixel'), q('Regular, bold, italic and bold italic', 'Normálny, tučný, kurzíva a tučná kurzíva'), q('Covers more than 200 languages, including Slovak, Vietnamese, Russian, Hindi, Chinese, Japanese and Korean', 'Pokrýva viac ako 200 jazykov vrátane slovenčiny, vietnamčiny, ruštiny, hindčiny, čínštiny, japončiny a kórejčiny'), q('Built only from openly licensed fonts', 'Postavený len z otvorene licencovaných fontov')],
    items: [
      { q: q('What is Open Mincho Mono?', 'Čo je Open Mincho Mono?'),
        a: q('Open Mincho Mono is an open monospaced Mincho pixel font for code, made in the spirit of MS Mincho. It has crisp one-pixel strokes at small sizes and smooth outlines at large ones.', 'Open Mincho Mono je otvorený monospace pixelový font Mincho pre kód, vytvorený v duchu MS Mincho. Má ostré jednopixelové ťahy v malých veľkostiach a hladké obrysy vo veľkých.') },
      { q: q('Is there a free alternative to MS Mincho?', 'Existuje bezplatná náhrada MS Mincho?'),
        a: q('Yes. Open Mincho Mono is an openly licensed stand-in for MS Mincho in text and code, built only from open fonts (Arphic Public License).', 'Áno. Open Mincho Mono je otvorene licencovaná náhrada MS Mincho pre text a kód, postavená len z otvorených fontov (Arphic Public License).') },
      { q: q('Which languages and styles does Open Mincho Mono cover?', 'Aké jazyky a štýly Open Mincho Mono pokrýva?'),
        a: q('It covers more than 200 languages, including Slovak, Vietnamese, Russian, Hindi, Chinese, Japanese and Korean. There are three families (smooth, Crisp and Pixel), each in regular, bold, italic and bold italic.', 'Pokrýva viac ako 200 jazykov vrátane slovenčiny, vietnamčiny, ruštiny, hindčiny, čínštiny, japončiny a kórejčiny. Sú tri rodiny (hladká, Crisp a Pixel), každá v normálnom, tučnom, kurzíve a tučnej kurzíve.') },
      { q: q('Where can I get Open Mincho Mono?', 'Kde získam Open Mincho Mono?'),
        a: q('Open Mincho Mono can be downloaded at openmincho.com, and its source is on GitHub at github.com/iairu/open-mincho-mono.', 'Open Mincho Mono sa dá stiahnuť na openmincho.com a zdroj je na GitHube na github.com/iairu/open-mincho-mono.') },
    ],
  },
};
