# Jujutsu Kaisen Verse

An interactive fan encyclopedia, part of [Anime Verse](https://rith-1437.github.io/anime-verse/). Static HTML, CSS and JavaScript: no build step, works from a web server or straight from the file system.

## Pages
index (dashboard), archive (characters, sorcerers, cursed spirits, cursed objects, cursed tools, clans & organizations), grades (Special Grade database), techniques (Cursed Technique explorer), domains (Domain Expansion gallery), clans (genealogy), network (relationship map), timeline.

## Spoilers
Anime-safe by default: Season 1, Jujutsu Kaisen 0 and Season 2 (through the Shibuya Incident). The **Manga spoilers** switch reveals later material. Manga-only records are marked `sp: "m"`; manga-only details live in fields ending in `M` (`bioM`, `statusM`, `parentsM`…). Sealed text is not put in the page until it is revealed. Details still being verified carry `canon: "check"` and show a **Needs check** badge.

## Layout
- `js/config.js`: everything specific to this universe (record types, ranks, relation kinds, profile rows, filters, page settings).
- `js/data/*.js`: the records.
- `js/engine/`: the shared Verse engine (core, shell, viewer and one script per page type). The same engine runs the other new universe, so fixes can be copied across.
- `css/engine.css` (shared layout) and `css/theme.css` (this site's look).
- `tools/build_pages.py`: rebuilds the HTML pages from `tools/site.json`.

## Adding artwork
No artwork ships yet; every record shows a generated sigil. To add art, save it as `assets/<folder>/<record-id>.webp` (folders: characters/, spirits/, weapons/, techniques/, backgrounds/), then run:

```
python tools/build_media_index.py
python tools/check_site.py
```
