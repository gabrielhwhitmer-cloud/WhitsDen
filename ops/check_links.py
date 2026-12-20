"""Check first-party links and assets in the generated deployment."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / "dist"
errors = set()
count = 0

def check(value, source):
    global count
    url = urlsplit(value)
    if url.netloc not in ("", "www.whitsden.com", "whitsden.com") or url.scheme not in ("", "http", "https") or not url.path:
        return
    path = unquote(url.path)
    target = (ROOT / path.lstrip("/")) if path.startswith("/") else source.parent / path
    if target.is_dir():
        target /= "index.html"
    count += 1
    if not target.is_file() and not target.with_suffix(".html").is_file():
        errors.add((str(source.relative_to(ROOT)), value))

CANONICAL_ORIGIN = "https://www.whitsden.com"
canonical_errors = []
sitemap_urls = {
    loc.text for loc in ET.parse(ROOT / "sitemap.xml").findall(".//{*}loc")
}
canonical_urls = set()

class Links(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.source = source
        self.canonical = []
        self.og_urls = []
    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "link" and attributes.get("rel") == "canonical":
            self.canonical.append(attributes.get("href"))
        if tag == "meta" and attributes.get("property") == "og:url":
            self.og_urls.append(attributes.get("content"))
        for key, value in attrs:
            if value and key in ("href", "src", "poster"):
                check(value, self.source)
            if value and key == "style":
                css_urls(value, self.source)

def css_urls(text, source):
    for match in re.findall(r"""url\(["']?([^)"']+)["']?\)""", text):
        check(match.strip(), source)

for path in ROOT.rglob("*.html"):
    links = Links(path)
    links.feed(path.read_text(encoding="utf-8"))
    if path.name == "index.html":
        parent = path.parent.relative_to(ROOT).as_posix()
        expected = CANONICAL_ORIGIN + ("/" if parent == "." else f"/{parent}/")
        canonical_urls.add(expected)
        if links.canonical != [expected] or links.og_urls != [expected]:
            canonical_errors.append(f"{path.relative_to(ROOT)}: expected canonical and og:url {expected}")
if sitemap_urls != canonical_urls:
    canonical_errors.append("Sitemap entries do not match canonical page URLs")
if f"Sitemap: {CANONICAL_ORIGIN}/sitemap.xml" not in (ROOT / "robots.txt").read_text():
    canonical_errors.append("robots.txt points to a different sitemap origin")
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
for error in canonical_errors:
    print(f"Canonical URL error: {error}")
print(f"Verified {len(canonical_urls)} index page canonical URLs, Open Graph URLs and sitemap entries")
sys.exit(bool(errors or canonical_errors))
