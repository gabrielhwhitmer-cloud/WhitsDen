"""Put finished pictures on the site: python3 ops/art/add_pictures.py FOLDER
FOLDER holds stories/<slug>.png and poems/<slug>.png. Each one replaces the painted
placeholder for that story or poem, and is taken off the paint list."""
import pathlib
import re
import sys
from PIL import Image

root = pathlib.Path(__file__).resolve().parents[2]
src = pathlib.Path(sys.argv[1])
listing = root / "content/art.txt"
lines = listing.read_text(encoding="utf-8").splitlines()
for shelf, folder in (("stories", "kits"), ("poems", "denfire")):
    for f in sorted((src / shelf).glob("*.*")):
        text = root / "content" / folder / f"{f.stem}.txt"
        if f.suffix.lower() not in (".png", ".jpg", ".jpeg", ".webp"):
            continue
        if not text.exists():
            print("no such page, skipped:", shelf, f.name)
            continue
        im = Image.open(f).convert("RGB")
        im = im.resize((1400, round(1400 * im.height / im.width)), Image.LANCZOS)
        im.save(root / "assets" / shelf / f"{f.stem}.webp", quality=84, method=6)
        lines = [l for l in lines if l.split("|")[0].strip() != f"{shelf}/{f.stem}"]
        head, sep, body = text.read_text(encoding="utf-8").partition("\n---\n")
        text.write_text(re.sub(r"^art:.*\n?", "", head, flags=re.M).rstrip("\n") + sep + body, encoding="utf-8")
        print("added", shelf, f.stem)
listing.write_text("\n".join(lines) + "\n", encoding="utf-8")
