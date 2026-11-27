# Jujutsu Kaisen Verse

An interactive fan encyclopedia, part of [Anime Verse](https://rith-1437.github.io/anime-verse/). Static HTML, CSS and JavaScript: no build step to view it, works from a web server or straight from the file system.

## Pages
`index.html` (dashboard) sits at the site root. Every other page lives in `html/`:

| Page | Path |
| --- | --- |
| Archive: characters, sorcerers, cursed spirits, cursed objects, cursed tools, clans & organizations | `html/archive.html` |
| Special Grade database | `html/grades.html` |
| Cursed Technique explorer | `html/techniques.html` |
| Domain Expansion gallery | `html/domains.html` |
| Clan genealogy | `html/clans.html` |
| Relationship map | `html/network.html` |
| Story timeline | `html/timeline.html` |

## What's inside
- 67 characters and curses (57 characters, 10 cursed spirits and shikigami), 58 of them anime-safe
- 34 cursed techniques (27 anime-safe) and 12 Domain Expansions (6 anime-safe)
- 4 cursed objects, 6 cursed tools, 10 clans, schools and factions
- 123 relationships (103 anime-safe) and 60 timeline events (45 anime-safe) across 11 arcs

## Spoilers
Anime-safe by default: Season 1, Jujutsu Kaisen 0 and Season 2 (through the Shibuya Incident). The **Manga spoilers** switch reveals later material. Manga-only records are marked `sp: "m"`; manga-only details live in fields ending in `M` (`bioM`, `statusM`, `parentsM`, `titlesM`, `usersM`…), and tree groups can list `membersM`. Sealed text is not put in the page until it is revealed, and sealed records, events and arcs are addressed by opaque `sealed-…` tokens in the page and in URLs, so an id can't give a name away. Details still being verified carry `canon: "check"` and show a **Needs check** badge.

The name "Kenjaku" is only given in the manga, so his record id is `pseudo-geto` and the anime-safe name is "Pseudo-Geto".

## Keyboard
`Ctrl K` or `/` opens search (arrow keys move, `Enter` opens). In a profile, `←` `→` step through records, and on the tab row they switch tabs (`Home`/`End` too). `Esc` closes. Tab stays inside open dialogs.

## Layout
- `index.html` at the root, every other page in `html/`. Pages set `<body data-root="../">` and `js/config.js` sets `site.pagesDir: "html/"`; the engine's `V.href()` turns site-root paths (`archive.html#tools`, `assets/…`) into ones that work from the current page, over `http://` or `file://`.
- `js/config.js`: everything specific to this universe (record types, ranks, relation kinds, profile rows, filters, page settings).
- `js/data/*.js`: the records.
- `js/engine/`: the shared Verse engine (core, shell, viewer and one script per page type). The same engine runs the other new universe, so fixes can be copied across.
- `css/engine.css` (shared layout) and `css/theme.css` (this site's look).
- `tools/build_pages.py`: rebuilds every page from `tools/site.json` (index.html to the root, the rest to `html/`, with relative paths fixed per folder). Never edit the generated HTML by hand.
- `tools/check_site.py`: checks the layout, every local link and asset from each page's folder, the page links in `js/config.js` and the media index.

## Adding artwork
No artwork ships yet; every record shows a generated sigil. To add art, save it as `assets/<folder>/<record-id>.webp` (folders: characters/, spirits/, weapons/, techniques/, backgrounds/), then run:

```
python tools/build_media_index.py
python tools/check_site.py
```
