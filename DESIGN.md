---
name: iairu.com
description: The iairu 2027 identity. Black and white carry everything, one red marks what matters, set in lowercase IBM Plex.
colors:
  red: "#f2282c"
  bg: "#000000"
  bg2: "#0b0b0b"
  bg3: "#161616"
  ink: "#ffffff"
  soft: "rgb(255 255 255 / .68)"
  bg-light: "#ffffff"
  bg2-light: "#f6f6f6"
  bg3-light: "#ececec"
  ink-light: "#000000"
  soft-light: "rgb(0 0 0 / .64)"
typography:
  sans: "IBM Plex Sans Variable"
  mono: "IBM Plex Mono"
---

# Design system: iairu.com

The public brand book is at `/en/brand/`. This file covers how the site applies it. The tokens live in `src/styles/global.css`, and `npm run check:brand` fails the build when the palette or logo goes missing.

## Colour

- **Black and white** carry surfaces, text, tags, stars, taglines, selected chips and progress bars. Greys are black or white at reduced opacity.
- **Red `#f2282c`** is the only accent. Use it for the logo half-circle, the primary button, the bar beside the home headline, the underline of the active tab, the small corner mark on cards, link underlines, focus outlines and hover borders.
- **Red is never small text.** It is 4.1:1 on white, under the 4.5:1 that small text needs. Text on a red button is black.
- Keep red under about 10% of any screen. One primary button per group.
- Dark and light follow the same rules. `--accent` is the ink colour in both (white on dark, black on light); `--accent-fill` and `--red` are red in both.
- **Projects keep their own colours inside their own picture or sample.** The Open Mincho samples are white on the font's blue `#14149c`; the Nightjar, Dolisty and NotepadEX pictures use those brands. Those colours do not spread to the page around them.
- Field classes (`.c-blue`, `.c-cyan` and so on) are kept as hooks from the earlier design. They all resolve to black or white. Do not give fields their own colours.

## Type

- IBM Plex Sans for text. IBM Plex Mono for numbers, labels, dates and breadcrumbs.
- Everything renders in lowercase through CSS. Write normal capitalisation in the source, because search engines, screen readers and shared links use it.
- `h1` is for project names and the home headline. `.page-title` is the smaller `h1` of section pages. Every page shows its title.

## Shape and depth

- Square corners, one hairline border per framed element, no shadows, gradients or glows on cards and buttons.
- Two thin vertical rails run just outside the content column.

## Layout

- `.wrap` is at most 1200px, `.narrow` at most 780px. The gutter is 16 to 40px.
- The header has two sticky rows: logo, search, language and theme; then the tabs.
- At 640px and below, the search shrinks to an icon, the language switch stays, and the Home tab is hidden because the logo leads home. The other five tabs fit a 360px screen in both languages.
- The project filters sit beside the list on wide screens. At 900px and below they collapse behind a button, and the search field stays visible.

## Motion

Hover changes are short and small. `prefers-reduced-motion` switches all animation off.

## Do

- Check both themes and both languages, at 360px and 1440px.
- Keep tap targets at 36px or more.

## Don't

- Add a second accent colour.
- Set small text in red.
- Bring back the IBM Carbon blue and purple palette. The brand check rejects it.
