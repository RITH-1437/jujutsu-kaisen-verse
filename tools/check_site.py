"""Static checks for the site layout: index.html at the root, every other
page in html/ (tools/site.json "pagesDir").
- every local href/src in every page resolves from that page's own folder;
- every page named in tools/site.json was built where it belongs, and no
  stray page is left at the root;
- every page link in js/config.js (nav, quick links, home cards) points at a
  page that exists;
- every path in the media index exists, and every image under assets/ is
  named after a record."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = json.loads((ROOT / "tools" / "site.json").read_text(encoding="utf-8"))
PAGES_DIR = SITE.get("pagesDir", "")
bad = []


def where(name):
    return ROOT / (name if name == "index.html" or not PAGES_DIR else PAGES_DIR + name)


pages = [where(name) for name in SITE["pages"]]
for page in pages:
    if not page.exists():
        bad.append(f"missing page {page.relative_to(ROOT).as_posix()}")
for stray in ROOT.glob("*.html"):
    if stray.name != "index.html" and PAGES_DIR:
        bad.append(f"stray page at the root: {stray.name} (pages belong in {PAGES_DIR})")

for page in [p for p in pages if p.exists()]:
    text = page.read_text(encoding="utf-8")
    rel = page.relative_to(ROOT).as_posix()
    for ref in re.findall(r'(?:href|src)="([^"#?]+)', text):
        if ref.startswith(("http://", "https://", "mailto:", "data:")):
            continue
        if not (page.parent / ref).resolve().exists():
            bad.append(f"{rel}: missing {ref}")
    root = re.search(r'<body[^>]*data-root="([^"]*)"', text)
    want = "" if page.parent == ROOT else "../"
    if (root.group(1) if root else "") != want:
        bad.append(f"{rel}: data-root should be {want!r}")

config = (ROOT / "js" / "config.js").read_text(encoding="utf-8")
for target in sorted(set(re.findall(r'"([\w-]+\.html)(?:[#?][^"]*)?"', config))):
    if not where(target).exists():
        bad.append(f"config.js links to {target}, which was not built")

index = (ROOT / "js" / "media-index.js").read_text(encoding="utf-8")
paths = re.findall(r'"(assets/[^"]+)"', index)
for p in paths:
    if not (ROOT / p).exists():
        bad.append(f"media-index: missing {p}")
data = "".join(p.read_text(encoding="utf-8") for p in (ROOT / "js" / "data").glob("*.js"))
ids = set(re.findall(r'\bid: "([^"]+)"', data))
for p in paths:
    if Path(p).stem not in ids:
        bad.append(f"asset {p} does not match any record id")
print("\n".join(bad) or f"OK: {len(pages)} pages (index.html + {len(pages) - 1} in {PAGES_DIR or 'the root'}), "
      f"{len(paths)} indexed images, {len(ids)} record ids")
sys.exit(1 if bad else 0)
