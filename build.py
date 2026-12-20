#!/usr/bin/env python3
"""Build the Whit's Den static site.

Source text lives in ./content (plain .txt files with a small header),
site art lives in ./assets and ./fonts, and the finished site is written to ./dist.
Run:  python3 build.py
"""
import html
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CONTENT = ROOT / "content"
OUT = ROOT / "dist"
SITE = "https://www.whitsden.com"
EMAIL = "papawhit@whitsden.com"
FORM = ("https://docs.google.com/forms/d/e/"
        "1FAIpQLSflAk67HYCef4-f6I36mRLnwMPiSLT1Q7-wNcg87pJxrvGyJA/viewform")
YEAR_RANGE = "2022–2026"


# ---------------------------------------------------------------- helpers
def esc(s):
    return html.escape(s, quote=False)


def attr(s):
    return html.escape(s, quote=True)


def read_doc(path):
    """Split a content file into (meta dict, body text)."""
    raw = path.read_text(encoding="utf-8")
    head, _, body = raw.partition("\n---\n")
    meta = {}
    for line in head.splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip()
    return meta, body.strip("\n")


def smart(text):
    """Typographic quotes for story prose."""
    out = []
    prev = ""
    for ch in text:
        if ch == '"':
            out.append("\u201c" if (prev == "" or prev.isspace() or prev in "([{") else "\u201d")
        elif ch == "'":
            out.append("\u2018" if (prev == "" or prev.isspace() or prev in "([{\u201c") else "\u2019")
        else:
            out.append(ch)
        prev = ch
    s = "".join(out)
    return s.replace("...", "\u2026")


def inline(text, smartquotes=False):
    t = esc(text)
    if smartquotes:
        t = smart(t.replace("&quot;", '"').replace("&#x27;", "'"))
    return re.sub(r"\*([^*]+)\*", r"<em>\1</em>", t)


# ---------------------------------------------------------------- layout
FLAME = ('<svg class="flame" viewBox="0 0 24 32" aria-hidden="true" focusable="false">'
         '<path d="M12 1c1 5 7 8 7 16a7 7 0 0 1-14 0c0-3 1.5-5 3-6.5.3 2 1.2 3 2.2 3.5C9.5 9 10.5 4.5 12 1z" '
         'fill="currentColor"/><path d="M12 15c.6 2.4 3 3.4 3 6a3 3 0 0 1-6 0c0-1.6 1.4-2.6 3-6z" '
         'fill="#fff4dc" opacity=".75"/></svg>')

ORNAMENT = (f'<div class="ornament" aria-hidden="true"><span></span>{FLAME}<span></span></div>')

NAV = [
    ("The Denfire", "/denfire/"),
    ("Whits Kits", "/whits-kits/"),
    ("The Den Files", "/den-files/"),
    ("Goodnight Gospel", "/goodnight-gospel/"),
    ("Contact", "/contact/"),
]


def page(*, title, desc, path, body, active="", og_image="/assets/og.jpg", body_class="", jsonld=""):
    full_title = title if title.startswith("Whit") else f"{title} · Whit’s Den"
    cur = ' aria-current="page"'
    nav_html = "".join(
        '<a href="%s"%s>%s</a>' % (href, cur if active == href else "", esc(label))
        for label, href in NAV
    )
    canonical = f"{SITE}{path}"
    denfire_style = '<link rel="stylesheet" href="/assets/denfire.css">' if body_class.startswith("denfire-") else ""
    denfire_script = '<script src="/assets/denfire.js" defer></script>' if body_class.startswith("denfire-") else ""
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(full_title)}</title>
<meta name="description" content="{attr(desc)}">
<meta name="theme-color" content="#0c0a09">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Whit’s Den">
<meta property="og:title" content="{attr(full_title)}">
<meta property="og:description" content="{attr(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE}{og_image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="/assets/favicon-64.png" sizes="64x64">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/fonts/eb-garamond-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/cinzel-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>(function(){{var d=document.documentElement;d.className+=" js";try{{var s=localStorage.getItem("wd-theme");if(s==="day"||s==="dusk"||s==="night"){{d.setAttribute("data-theme",s);return}}}}catch(e){{}}var n=new Date(),h=n.getHours()+n.getMinutes()/60,y=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5),k=Math.cos(2*Math.PI*(y-172)/365),sr=6.5-1.3*k,ss=18.5+1.5*k,t="night";if(h>=sr+1&&h<ss-1.5)t="day";else if((h>=sr-1&&h<sr+1)||(h>=ss-1.5&&h<ss+1.5))t="dusk";d.setAttribute("data-theme",t)}})()</script>
<link rel="stylesheet" href="/style.css">{denfire_style and chr(10) + denfire_style}
{jsonld}
</head>
<body class="{body_class}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="/" aria-label="Whit’s Den home">
      <img src="/assets/logo-256.png" width="42" height="52" alt="">
      <span>Whit’s Den</span>
    </a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav id="site-nav" class="nav" aria-label="Main">{nav_html}</nav>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="site-footer">
  <div class="wrap foot">
    <div class="foot-brand">
      <img src="/assets/logo-256.png" width="56" height="70" alt="Whit’s Den fox and W logo" loading="lazy">
      <p class="foot-name">Whit’s Den</p>
      <p class="foot-tag">Stories · Poems · Novels · Reflections</p>
    </div>
    <div class="foot-links">
      <p class="foot-h">Explore</p>
      <a href="/denfire/">The Denfire</a>
      <a href="/whits-kits/">Whits Kits</a>
      <a href="/den-files/">The Den Files</a>
      <a href="/contact/">Contact</a>
    </div>
    <div class="foot-links">
      <p class="foot-h">Good to know</p>
      <a href="/terms-of-use/">Terms of Use</a>
      <a href="/privacy-policy/">Privacy Policy</a>
      <a href="mailto:{EMAIL}">{EMAIL}</a>
      <a href="https://bedtime.whitsden.com" rel="noopener">Goodnight Gospel</a>
    </div>
  </div>
  <div class="wrap legal">
    <div class="theme-pick" role="group" aria-label="Page lighting"><b>Light</b><button type="button" data-t="auto">Auto</button><button type="button" data-t="day">Day</button><button type="button" data-t="dusk">Dusk</button><button type="button" data-t="night">Night</button></div>
    <p>© {YEAR_RANGE} Whit’s Den. All rights reserved.</p>
    <p>All stories, characters, artwork, illustrations, and other original content on this website are the property of Whit’s Den unless otherwise noted. Content may not be reproduced, copied, modified, distributed, or used commercially without permission.</p>
  </div>
</footer>
<script src="/site.js" defer></script>
<script src="/assets/seasonal.js" defer></script>{denfire_script and chr(10) + denfire_script}
</body>
</html>
"""


def write(rel, text):
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding="utf-8")


def crumbs(items):
    parts = []
    for i, (label, href) in enumerate(items):
        if href:
            parts.append(f'<a href="{href}">{esc(label)}</a>')
        else:
            parts.append(f'<span aria-current="page">{esc(label)}</span>')
    return '<nav class="crumbs" aria-label="Breadcrumb">' + '<span class="sep">/</span>'.join(parts) + "</nav>"


def prevnext(items, i, base, noun):
    prev = items[i - 1] if i > 0 else None
    nxt = items[i + 1] if i < len(items) - 1 else None
    def cell(it, cls, lab):
        if not it:
            return '<span class="pn-empty"></span>'
        return (f'<a class="{cls}" href="{base}{it["slug"]}/"><small>{lab}</small>'
                f'<strong>{esc(it["title"])}</strong></a>')
    return ('<nav class="prevnext" aria-label="More ' + noun + '">'
            + cell(prev, "pn-prev", "← Previous") + cell(nxt, "pn-next", "Next →") + "</nav>")


# ---------------------------------------------------------------- content loading
def load_collection(folder):
    items = []
    for f in sorted((CONTENT / folder).glob("*.txt")):
        meta, body = read_doc(f)
        meta["slug"] = meta.get("slug", f.stem)
        meta["body"] = body
        meta["order"] = int(meta.get("order", 99))
        items.append(meta)
    items.sort(key=lambda m: m["order"])
    return items


def stanzas(text):
    return [blk.splitlines() for blk in re.split(r"\n\s*\n", text.strip())]


def render_poem(item):
    form = item.get("form", "poem")
    body = item["body"]
    if form == "multi":
        sections = re.split(r"^## ", body, flags=re.M)
        out = []
        for sec in sections:
            if not sec.strip():
                continue
            head, _, rest = sec.partition("\n")
            out.append(f'<section class="poem-part"><h2>{esc(head.strip())}</h2>')
            out.append(poem_block(rest.strip()))
            out.append("</section>")
        return "\n".join(out)
    if form == "prose":
        paras = [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip()]
        return '<div class="poem prose-poem">' + "".join(f"<p>{inline(p)}</p>" for p in paras) + "</div>"
    if form == "couplets":
        lines = [l for l in body.splitlines() if l.strip()]
        return '<div class="poem couplets">' + "".join(f"<p>{inline(l)}</p>" for l in lines) + "</div>"
    return poem_block(body)


def poem_block(text):
    st = stanzas(text)
    return '<div class="poem">' + "".join(
        '<p class="stanza">' + "<br>".join(inline(l) for l in s) + "</p>" for s in st
    ) + "</div>"


# ---------------------------------------------------------------- pages
def build():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    for d in ("assets", "fonts"):
        shutil.copytree(ROOT / d, OUT / d)
    shutil.copy(ROOT / "favicon.ico", OUT / "favicon.ico")
    shutil.copy(ROOT / "style.css", OUT / "style.css")
    shutil.copy(ROOT / "site.js", OUT / "site.js")

    poems = load_collection("denfire")
    stories = load_collection("kits")
    urls = ["/", "/denfire/", "/whits-kits/", "/den-files/", "/contact/", "/terms-of-use/", "/privacy-policy/"]

    # ---- home
    home = f"""
<section class="hero">
  <div class="hero-bg" style="background-image:url('/assets/hero-desk.webp')"></div>
  <div class="wrap hero-inner">
    <img class="hero-logo" src="/assets/logo-640.webp" width="300" height="376" alt="Whit’s Den: a fox curled around a W">
    <h1>Whit’s Den</h1>
    <p class="hero-tag">Stories <i>·</i> Poems <i>·</i> Novels <i>·</i> Reflections</p>
    <p class="hero-sub">Poems from The Denfire and bedtime adventures with the Whits Kits.</p>
    <div class="hero-cta">
      <a class="btn" href="/denfire/">Come Sit By The Denfire</a>
      <a class="btn ghost" href="/whits-kits/">Meet The Kits</a>
    </div>
  </div>
</section>

<section class="wrap section">
  <div class="cards two">
    <a class="card feature" href="/denfire/">
      <div class="card-img" style="background-image:url('/assets/banner-denfire-16x9.webp')"></div>
      <div class="card-body">
        <p class="eyebrow">Poems and reflections</p>
        <h2>The Denfire</h2>
        <p>Stories, poems and thoughts from the den. Sit by the fire and read a few: Dawn, Dusk, Courage, Tick Tock and more.</p>
        <span class="more">Enter The Denfire →</span>
      </div>
    </a>
    <a class="card feature" href="/whits-kits/">
      <div class="card-img kits-img" style="background-image:url('/assets/stories/going-to-memaws.webp')" role="img" aria-label="Maisie, Papa Whit, Papaw and Memaw outside the grandparents’ house"></div>
      <div class="card-body">
        <p class="eyebrow">Stories for the family</p>
        <h2>Whits Kits</h2>
        <p>Adventures with Maisie and Archie: a creek, a garden, a gnome who never hurries, and a purple slide.</p>
        <span class="more">Read the adventures →</span>
      </div>
    </a>
  </div>
</section>

<section class="wrap section gg-row">
  <a class="card feature gg-card" href="/goodnight-gospel/">
    <div class="card-img" style="background-image:url('/assets/goodnight-art.webp')"></div>
    <div class="card-body">
      <p class="eyebrow">A bedtime story every night</p>
      <h2>Goodnight Gospel</h2>
      <p>A five-minute Bible story for the family: a story, a few verses, a question and a prayer. A new one every night.</p>
      <span class="more">Meet Goodnight Gospel →</span>
    </div>
  </a>
</section>

<section class="branch">
  <div class="wrap branch-grid">
    <div class="branch-text">
      <p class="eyebrow">The family branch</p>
      <h2>One branch, one family</h2>
      <p>Every family has a story, and this is ours.</p>
      <p>Each figure along the golden branch represents a member of our family, unique in who we are yet rooted in the same love.</p>
      <p>Whit’s Den is where our adventures are remembered, our traditions are treasured, and our stories are kept for the generations to come.</p>
    </div>
    <img class="branch-img" src="/assets/family-branch-wide.webp" width="1400" height="425" loading="lazy"
         alt="A glowing golden branch growing out from the Whit’s Den fox logo, with a mermaid, a gnome girl, a small dinosaur and an owl resting on its leaves">
    <p class="branch-cta"><a class="btn ghost" href="/den-files/">Explore The Den Files</a></p>
  </div>
</section>

<section class="wrap section">
  <div class="section-head"><p class="eyebrow">Start reading</p><h2>A few from the fire</h2></div>
  <div class="cards three">
    {''.join(poem_card(p) for p in [x for x in poems if x['slug'] in ('dawn','courage','times-like-these')])}
  </div>
</section>
"""
    org = ('<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite",'
           '"name":"Whit’s Den","url":"https://www.whitsden.com/","description":"Stories, poems, novels and reflections from one family’s den."}</script>')
    write("index.html", page(title="Whit’s Den", desc="Stories, poems, novels and reflections from Whit’s Den. Poems from The Denfire and bedtime adventures with Maisie and Archie.",
                              path="/", body=home, body_class="home", jsonld=org))

    # ---- denfire index
    cards = "".join(denfire_card(p) for p in poems)
    idx = f"""
<section class="denfire-welcome wrap">
  <div class="denfire-welcome-copy">
    <h1 class="denfire-visually-hidden">The Denfire</h1>
    <p class="denfire-invitation">Come sit by the fire.</p>
    <p>A quiet place for poetry, stories and reflections on faith, family and the passing of time.</p>
    <a class="btn ghost" href="#poetry">Browse the poems</a>
  </div>
  <img src="/assets/banner-denfire-16x9.webp" width="1672" height="941" alt="">
</section>
<section class="wrap section denfire-library" id="poetry">
  <div class="denfire-library-head">
    <h2>Poetry</h2>
    <span class="denfire-count">{len(poems)} poems</span>
  </div>
  <div class="denfire-filters" hidden role="group" aria-label="Browse poems by theme">
    <button type="button" data-filter="all" aria-pressed="true">All</button>
    <button type="button" data-filter="nature" aria-pressed="false">Nature</button>
    <button type="button" data-filter="faith" aria-pressed="false">Faith</button>
    <button type="button" data-filter="family" aria-pressed="false">Family</button>
    <button type="button" data-filter="hope" aria-pressed="false">Hope</button>
    <button type="button" data-filter="struggle" aria-pressed="false">Struggle</button>
    <button type="button" data-filter="saved" aria-pressed="false">Saved</button>
  </div>
  <p class="denfire-local-note" hidden>Saved poems and reading progress are kept on this device.</p>
  <div class="cards three denfire-grid">{cards}</div>
  <p class="denfire-empty" hidden role="status">No poems in this collection yet.</p>
</section>"""
    write("denfire/index.html", page(title="The Denfire", desc="Poems and reflections from The Denfire at Whit’s Den: Dawn, Dusk, Mountainside, Today, Times Like These, Despair, Courage, Tick Tock and Unchained.",
                                     path="/denfire/", body=idx, active="/denfire/", og_image="/assets/og.jpg", body_class="denfire-library-page"))

    # ---- poem pages
    for i, p in enumerate(poems):
        body = f"""
<article class="reading poem-page denfire-reader" data-poem="{attr(p['slug'])}">
  <header class="poem-head">
    {crumbs([("Home", "/"), ("The Denfire", "/denfire/"), (p["title"], None)])}
    <h1>{esc(p["title"])}</h1>
    {ORNAMENT}
  </header>
  <div class="reader-tools" hidden role="group" aria-label="Reading tools">
    <div class="reader-actions">
      <button type="button" data-action="smaller" aria-label="Decrease text size">A−</button>
      <button type="button" data-action="larger" aria-label="Increase text size">A+</button>
      <button type="button" data-action="focus" aria-pressed="false">Quiet mode</button>
      <button type="button" data-action="save" aria-pressed="false">Save poem</button>
      <button type="button" data-action="listen" hidden>Read aloud</button>
      <button type="button" data-action="stop" hidden>Stop</button>
    </div>
    <div class="reader-progress"><progress max="100" value="0" aria-label="Reading progress"></progress><span>0%</span></div>
    <button type="button" data-action="resume" hidden>Resume reading</button>
    <p class="reader-status" role="status"></p>
  </div>
  <img class="poem-art" src="/assets/poems/{p['slug']}.webp" width="1400" height="933" alt="Illustration for the poem {esc(p['title'])}">
  <div class="reader-text">{render_poem(p)}</div>
  {ORNAMENT}
  {prevnext(poems, i, "/denfire/", "poems")}
  <p class="back"><a href="/denfire/">← All poems in The Denfire</a></p>
</article>"""
        desc = f"“{p['teaser']}” {p['title']}, a poem from The Denfire at Whit’s Den."
        write(f"denfire/{p['slug']}/index.html", page(title=p["title"], desc=desc[:300], path=f"/denfire/{p['slug']}/", body=body, active="/denfire/", body_class="denfire-poem-page", og_image=f"/assets/poems/{p['slug']}.webp"))
        urls.append(f"/denfire/{p['slug']}/")

    # ---- kits index
    scards = []
    for s in stories:
        scards.append(f"""
<a class="card story-card" href="/whits-kits/{s['slug']}/">
  <div class="card-img story-thumb" style="background-image:url('/assets/stories/{s['slug']}.webp')" role="img" aria-label="Illustration for {esc(s['title'])}"></div>
  <div class="card-body">
    <p class="eyebrow">Whits Kits · {s['order']} of {len(stories)}</p>
    <h2>{esc(s['title'])}</h2>
    <p>{esc(s['teaser'])}</p>
    <span class="more">Read the story →</span>
  </div>
</a>""")
    kits = f"""
<section class="page-hero kits-hero" style="background-image:url('/assets/kits-hills.svg')">
  <div class="wrap">
    <p class="eyebrow">Stories for the family</p>
    <h1>Whits Kits</h1>
    <p class="lede">Adventures with Maisie and Archie</p>
  </div>
</section>
<section class="wrap section">
  <div class="cards one">{''.join(scards)}</div>
</section>"""
    write("whits-kits/index.html", page(title="Whits Kits", desc="Whits Kits: adventures with Maisie and Archie. Going to Memaw’s, Badger Lawrence, Meeting Toby, The Purple Slide and Olaf the Gnome.",
                                        path="/whits-kits/", body=kits, active="/whits-kits/"))

    # ---- story pages
    for i, s in enumerate(stories):
        paras = [l for l in s["body"].splitlines() if l.strip()]
        ptml = "".join(f"<p>{inline(p, True)}</p>" for p in paras)
        body = f"""
<article class="reading story">
  <header class="story-head">
    {crumbs([("Home", "/"), ("Whits Kits", "/whits-kits/"), (s["title"], None)])}
    <p class="eyebrow">Whits Kits</p>
    <h1>{esc(s["title"])}</h1>
    {ORNAMENT}
  </header>
  <img class="story-art" src="/assets/stories/{s['slug']}.webp" width="1400" height="933" alt="Illustration for the story {esc(s['title'])}">
  <div class="prose">{ptml}</div>
  {ORNAMENT}
  <p class="the-end">The end</p>
  {prevnext(stories, i, "/whits-kits/", "stories")}
  <p class="back"><a href="/whits-kits/">← All Whits Kits stories</a></p>
</article>"""
        write(f"whits-kits/{s['slug']}/index.html", page(title=s["title"], desc=s["teaser"][:300], path=f"/whits-kits/{s['slug']}/", body=body, active="/whits-kits/"))
        urls.append(f"/whits-kits/{s['slug']}/")

    # ---- den files
    den = f"""
<section class="page-hero plain-hero">
  <div class="wrap">
    <p class="eyebrow">Family heirloom · Memaw’s kitchen &amp; letters</p>
    <h1>The Den Files</h1>
    <p class="lede">Where generations gather, stories live, and recipes are passed down.</p>
  </div>
</section>
<section class="wrap section narrow">
  <p class="big">Welcome to <strong>The Den Files</strong>, the digital hearth, woodshop, and family chronicle founded by Papa Whit. Step inside to read handwritten welcome letters from Memaw &amp; Papaw, bake authentic pulled honey taffy, or pack your bag for the timeless front porch visit.</p>
  <div class="cards two den-cards">
    <div class="card"><div class="card-body"><p class="eyebrow">Letters</p><h2>Welcome letters</h2><p>Handwritten notes from Memaw, tucked on the guest room nightstand.</p></div></div>
    <div class="card"><div class="card-body"><p class="eyebrow">Recipes</p><h2>Memaw’s honey treats</h2><p>Old-fashioned pulled honey taffy, golden amber turning to pearl under buttered hands.</p></div></div>
  </div>
  <div class="notice">
    <h2>The full Den Files are moving in</h2>
    <p>The letters, recipes and packing lists are being carried over to their new home here at Whit’s Den. Check back soon.</p>
    <p class="rule">“In this house, you are loved. Even when you make a mistake.” <span>Memaw’s core rule</span></p>
  </div>
</section>"""
    # /den-files/ is the React app in apps/den-files, built and copied in by build_all.sh


    # ---- goodnight gospel
    gg = f"""
<section class="page-hero plain-hero">
  <div class="wrap">
    <p class="eyebrow">A bedtime story every night</p>
    <h1>Goodnight Gospel</h1>
    <p class="lede">A short Bible story to end the day, made for reading together.</p>
  </div>
</section>
<section class="wrap section narrow gg-page">
  <a class="gg-shot-link" href="https://bedtime.whitsden.com" aria-label="Open Goodnight Gospel"><img class="gg-shot" src="/assets/goodnight-app.webp" width="584" height="900" alt="Goodnight Gospel on a phone, showing tonight’s story"><span class="gg-tap">Tap to open</span></a>
  <h2>About five minutes</h2>
  <p>Each night has a story, a few Bible verses, a question to talk about, and a prayer. There is a calendar to find any night, and a button to go back to last night’s story.</p>
  <p class="gg-cta"><a class="btn" href="https://bedtime.whitsden.com">Open tonight’s story</a></p>
  <p class="muted">Goodnight Gospel opens on its own page at bedtime.whitsden.com. Add it to your phone’s home screen to have it ready each evening.</p>
</section>"""
    write("goodnight-gospel/index.html", page(title="Goodnight Gospel", desc="Goodnight Gospel: a five-minute Bible story, a few verses, a question and a prayer, every night.", path="/goodnight-gospel/", body=gg, active="/goodnight-gospel/"))
    urls.append("/goodnight-gospel/")

    # ---- contact
    contact = f"""
<section class="page-hero plain-hero">
  <div class="wrap">
    <p class="eyebrow">Say hello</p>
    <h1>Contact</h1>
    <p class="lede">Questions, feedback, or a word about a story? Send a note to the den.</p>
  </div>
</section>
<section class="wrap section narrow">
  <p>You can write directly to <a href="mailto:{EMAIL}">{EMAIL}</a>, or use the form below. Please don’t send passwords, financial details, or other sensitive personal information. See the <a href="/privacy-policy/">Privacy Policy</a> and <a href="/terms-of-use/">Terms of Use</a>.</p>
  <div class="form-frame">
    <iframe src="{FORM}?embedded=true" title="Contact Whit’s Den (Google Form)" loading="lazy" height="1100">
      Loading… <a href="{FORM}">Open the contact form</a>
    </iframe>
  </div>
  <p class="small">The form is provided by Google Forms. If it does not load, <a href="{FORM}" rel="noopener">open it in a new tab</a>.</p>
</section>"""
    write("contact/index.html", page(title="Contact", desc="Contact Whit’s Den: questions, feedback, stories and artwork, or website issues.", path="/contact/", body=contact, active="/contact/"))

    # ---- legal
    for slug in ("terms-of-use", "privacy-policy"):
        meta, body = read_doc(CONTENT / "legal" / f"{slug}.txt")
        out, in_list = [], False
        def close_list():
            nonlocal in_list
            if in_list:
                out.append("</ul>")
                in_list = False
        for line in body.splitlines():
            if not line.strip():
                continue
            if line.startswith("### "):
                close_list(); out.append(f"<h3>{esc(line[4:])}</h3>")
            elif line.startswith("## "):
                close_list(); out.append(f"<h2>{esc(line[3:])}</h2>")
            elif line.startswith("- "):
                if not in_list:
                    out.append("<ul>"); in_list = True
                out.append(f"<li>{esc(line[2:])}</li>")
            else:
                close_list()
                if line.strip() == "@@email":
                    out.append(f'<p><a href="mailto:{EMAIL}">{EMAIL}</a></p>')
                elif line.strip() == "@@contactblock":
                    out.append(f'<p>Whit’s Den<br>Email: <a href="mailto:{EMAIL}">{EMAIL}</a><br>Website: <a href="/">whitsden.com</a></p>')
                else:
                    t = esc(line).replace("@@emailinline", f'<a href="mailto:{EMAIL}">{EMAIL}</a>')
                    out.append(f"<p>{t}</p>")
        close_list()
        lb = f"""
<section class="page-hero plain-hero short"><div class="wrap"><h1>{esc(meta['title'])}</h1><p class="lede">Effective Date: {esc(meta['effective'])}</p></div></section>
<article class="wrap section narrow legal-doc">{''.join(out)}</article>"""
        write(f"{slug}/index.html", page(title=meta["title"], desc=f"{meta['title']} for whitsden.com.", path=f"/{slug}/", body=lb))

    # ---- 404
    nf = f"""
<section class="page-hero plain-hero"><div class="wrap">
  <p class="eyebrow">404</p><h1>This page wandered off</h1>
  <p class="lede">The fire is still lit. Let’s get you back to the den.</p>
  <div class="hero-cta"><a class="btn" href="/">Back home</a><a class="btn ghost" href="/denfire/">The Denfire</a></div>
</div></section>"""
    write("404.html", page(title="Page not found", desc="Page not found.", path="/404", body=nf))

    # ---- sitemap, robots, redirects, headers
    sm = "".join(f"<url><loc>{SITE}{u}</loc></url>" for u in urls)
    write("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{sm}</urlset>\n')
    write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    write("build-info.txt", "Whit’s Den build marker: auto-update test 2026-12-18\n")

    red = ["# Old Google Sites addresses -> new pages",
           "/home /  301",
           "/home/ /  301",
           "/home/the-denfire /denfire/ 301",
           "/home/the-denfire/ /denfire/ 301",
           "/home/whits-kits /whits-kits/ 301",
           "/home/whits-kits/ /whits-kits/ 301",
           "/home/whits-kits/the-den-files /den-files/ 301"]
    for p in poems:
        red.append(f"/home/the-denfire/{p['slug']} /denfire/{p['slug']}/ 301")
    for s in stories:
        red.append(f"/home/whits-kits/{s['slug']} /whits-kits/{s['slug']}/ 301")
    write("_redirects", "\n".join(red) + "\n")
    write("_headers", "/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=2592000\n"
                      "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n")
    print(f"built {len(urls)} pages -> {OUT}")


POEM_THEMES = {
    "dawn": ("nature", "hope"),
    "dusk": ("nature",),
    "mountainside": ("nature",),
    "today": ("hope", "faith"),
    "times-like-these": ("nature", "family", "hope"),
    "despair": ("faith", "struggle"),
    "courage": ("hope", "struggle", "family"),
    "tick-tock": ("struggle",),
    "unchained": ("faith", "hope", "struggle"),
}


def denfire_card(p):
    themes = " ".join(POEM_THEMES.get(p["slug"], ()))
    return f'''<article class="denfire-entry" data-themes="{attr(themes)}" data-poem="{attr(p['slug'])}">
  {poem_card(p)}
  <button class="denfire-save" type="button" aria-pressed="false" aria-label="Save {attr(p['title'])}" hidden>Save</button>
</article>'''


def poem_card(p):
    return f"""<a class="card poem-card" href="/denfire/{p['slug']}/">
  <div class="card-img poem-thumb" style="background-image:url('/assets/poems/{p['slug']}.webp')" role="img" aria-label="Illustration for {esc(p['title'])}"></div>
  <div class="card-body"><h3>{esc(p['title'])}</h3><p class="first-line">{esc(p['teaser'])}</p><span class="more">Read →</span></div>
</a>"""


if __name__ == "__main__":
    build()
