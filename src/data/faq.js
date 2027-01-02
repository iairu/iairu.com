// Answer-ready questions for the projects people ask about most. Each answer stands on its own (no "it", no "see above"),
// so search snippets, AI Overviews and chat assistants can quote it as is. Rendered on the project page,
// emitted as FAQPage JSON-LD, and repeated in /llms-full.txt. Only state facts that are also true on the project's own site.
// `features` feeds SoftwareApplication.featureList.
const q = (en, sk) => ({ en, sk });

export const faq = {
  notepadex: {
    features: [q('Same menus, dialogs and shortcuts as Notepad++', 'Rovnaké menu, dialógy a skratky ako Notepad++'), q('Written in Rust', 'Napísané v Ruste'), q('Free software under GPL-3.0', 'Slobodný softvér pod GPL-3.0')],
    items: [
      { q: q('What is NotepadEX?', 'Čo je NotepadEX?'),
        a: q('NotepadEX is Notepad++ rebuilt in Rust by Ondrej "iairu" Špánik. It keeps the same menus, dialogs and keyboard shortcuts, so Notepad++ users should not be able to tell it apart.', 'NotepadEX je Notepad++ prestavaný v Ruste od Ondreja „iairu“ Špánika. Má rovnaké menu, dialógy a klávesové skratky, takže používatelia Notepad++ by ho nemali rozoznať.') },
      { q: q('Is NotepadEX free?', 'Je NotepadEX zadarmo?'),
        a: q('Yes. NotepadEX is free software released under the GPL-3.0 licence, and its source code is on GitHub.', 'Áno. NotepadEX je slobodný softvér vydaný pod licenciou GPL-3.0 a jeho zdrojový kód je na GitHube.') },
      { q: q('Which platforms does NotepadEX support?', 'Aké platformy NotepadEX podporuje?'),
        a: q('Windows comes first. Plugins, themes and more platforms are planned after Notepad++ parity is reached.', 'Najprv Windows. Pluginy, témy a ďalšie platformy sú v pláne po dosiahnutí parity s Notepad++.') },
      { q: q('Is NotepadEX ready to use?', 'Je NotepadEX pripravený na používanie?'),
        a: q('It is still in early development. The editor core and the main Notepad++ menus, dialogs and shortcuts are in place; Find in Files, Document Map, Function List, macros, sessions, preferences and a first public release are still to come.', 'Je stále v ranom vývoji. Jadro editora a hlavné menu, dialógy a skratky Notepad++ sú hotové; Hľadať v súboroch, Mapa dokumentu, Zoznam funkcií, makrá, relácie, nastavenia a prvé verejné vydanie ešte chýbajú.') },
      { q: q('Where can I find NotepadEX?', 'Kde nájdem NotepadEX?'),
        a: q('The website is notepadex.com and the source code is at github.com/iairu/notepadex.', 'Web je notepadex.com a zdrojový kód je na github.com/iairu/notepadex.') },
    ],
  },
  dolisty: {
    features: [q('Nested subtasks', 'Vnorené podúlohy'), q('A mind map for every task', 'Myšlienková mapa ku každej úlohe'), q('List, board, calendar, matrix and timeline views', 'Zobrazenia zoznam, tabuľa, kalendár, matica a časová os'), q('Habits and karma', 'Návyky a karma'), q('Private end-to-end encrypted sync without an account', 'Súkromná šifrovaná synchronizácia bez účtu'), q('23 languages', '23 jazykov')],
    items: [
      { q: q('What is Dolisty?', 'Čo je Dolisty?'),
        a: q('Dolisty is a free, open-source to-do app for Windows, Linux, Android and the web, made by Ondrej "iairu" Špánik. It was formerly called twodolisty.', 'Dolisty je bezplatná to-do aplikácia s otvoreným kódom pre Windows, Linux, Android a web od Ondreja „iairu“ Špánika. Predtým sa volala twodolisty.') },
      { q: q('Is Dolisty free, and do I need an account?', 'Je Dolisty zadarmo a potrebujem účet?'),
        a: q('Dolisty is free and open source under the MIT licence. It needs no account; sync is private and end-to-end encrypted.', 'Dolisty je zadarmo a s otvoreným kódom pod licenciou MIT. Nepotrebuje účet; synchronizácia je súkromná a šifrovaná end-to-end.') },
      { q: q('What can Dolisty do?', 'Čo Dolisty vie?'),
        a: q('Nested subtasks, a mind map for every task, list, board, calendar, matrix and timeline views, habits, karma and encrypted sync. The interface is available in 23 languages.', 'Vnorené podúlohy, myšlienkovú mapu ku každej úlohe, zobrazenia zoznam, tabuľa, kalendár, matica a časová os, návyky, karmu a šifrovanú synchronizáciu. Rozhranie je v 23 jazykoch.') },
      { q: q('Where can I use Dolisty?', 'Kde môžem Dolisty používať?'),
        a: q('On the web at dolisty.app, and as an app for Windows and Linux. The Android build is still being finished.', 'Na webe na dolisty.app a ako aplikáciu pre Windows a Linux. Build pre Android sa ešte dokončuje.') },
    ],
  },
  'open-mincho-font': {
    features: [q('Three families: smooth, Crisp and one-pixel Pixel', 'Tri rodiny: hladká, Crisp a jednopixelová Pixel'), q('Regular, bold, italic and bold italic', 'Normálny, tučný, kurzíva a tučná kurzíva'), q('Covers 238 languages, including Slovak, Vietnamese, Russian, Hindi, Chinese, Japanese and Korean', 'Pokrýva 238 jazykov vrátane slovenčiny, vietnamčiny, ruštiny, hindčiny, čínštiny, japončiny a kórejčiny'), q('Built only from openly licensed fonts', 'Postavený len z otvorene licencovaných fontov')],
    items: [
      { q: q('What is Open Mincho Mono?', 'Čo je Open Mincho Mono?'),
        a: q('Open Mincho Mono is an open monospaced Mincho pixel font for code, made in the spirit of MS Mincho. It has crisp one-pixel strokes at small sizes and smooth outlines at large ones.', 'Open Mincho Mono je otvorený monospace pixelový font Mincho pre kód, vytvorený v duchu MS Mincho. Má ostré jednopixelové ťahy v malých veľkostiach a hladké obrysy vo veľkých.') },
      { q: q('Is there a free alternative to MS Mincho?', 'Existuje bezplatná náhrada MS Mincho?'),
        a: q('Yes. Open Mincho Mono is an openly licensed stand-in for MS Mincho in text and code, built only from open fonts (Arphic Public License).', 'Áno. Open Mincho Mono je otvorene licencovaná náhrada MS Mincho pre text a kód, postavená len z otvorených fontov (Arphic Public License).') },
      { q: q('Which languages and styles does Open Mincho Mono cover?', 'Aké jazyky a štýly Open Mincho Mono pokrýva?'),
        a: q('It covers 238 languages, including Slovak, Vietnamese, Russian, Hindi, Chinese, Japanese and Korean. There are three families (smooth, Crisp and Pixel), each in regular, bold, italic and bold italic.', 'Pokrýva 238 jazykov vrátane slovenčiny, vietnamčiny, ruštiny, hindčiny, čínštiny, japončiny a kórejčiny. Sú tri rodiny (hladká, Crisp a Pixel), každá v normálnom, tučnom, kurzíve a tučnej kurzíve.') },
      { q: q('Where can I get Open Mincho Mono?', 'Kde získam Open Mincho Mono?'),
        a: q('The font and its build source are on GitHub at github.com/iairu/OpenMinchoFont.', 'Font a jeho zdroj na zostavenie sú na GitHube na github.com/iairu/OpenMinchoFont.') },
    ],
  },
};
