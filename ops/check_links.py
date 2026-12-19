"""Check first-party links and assets in the generated deployment."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re
import sys

ROOT = Path(__file__).resolve().parents[1] / "dist"
errors = set()
count = 0

def check(value, source):
    global count
    url = urlsplit(value)
    if url.scheme or url.netloc or not url.path:
        return
    path = unquote(url.path)
    target = (ROOT / path.lstrip("/")) if path.startswith("/") else source.parent / path
    if target.is_dir():
        target /= "index.html"
    count += 1
    if not target.is_file():
        errors.add((str(source.relative_to(ROOT)), value))

class Links(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.source = source
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if value and key in ("href", "src", "poster"):
                check(value, self.source)
            if value and key == "style":
                css_urls(value, self.source)

def css_urls(text, source):
    for match in re.findall(r"""url\(["']?([^)"']+)["']?\)""", text):
        check(match.strip(), source)

for path in ROOT.rglob("*.html"):
    Links(path).feed(path.read_text(encoding="utf-8"))
for path in ROOT.rglob("*.css"):
    css_urls(path.read_text(encoding="utf-8"), path)
for path in ROOT.rglob("*.js"):
    for match in re.findall(r"/assets/[A-Za-z0-9_./-]+\.(?:webp|png|jpg|svg|js)", path.read_text(encoding="utf-8")):
        check(match, path)
for line in (ROOT / "_redirects").read_text().splitlines():
    if line and not line.startswith("#"):
        check(line.split()[1], ROOT / "_redirects")
for source, value in sorted(errors):
    print(f"Broken local URL: {source}: {value}")
print(f"Checked {count} references; {len(errors)} missing targets")
sys.exit(bool(errors))
