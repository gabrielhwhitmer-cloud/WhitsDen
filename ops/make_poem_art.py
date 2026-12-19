"""Generates the original poem artwork (SVG) into assets/poems/. Run: python3 ops/make_poem_art.py"""
import random, math
from pathlib import Path
OUT = Path(__file__).resolve().parent.parent / "assets" / "poems"
W, H = 1200, 520

def sky(c1, c2, c3=None, glow=None, gx=.5, gy=.7):
    stops = f'<stop offset="0" stop-color="{c1}"/>' + (f'<stop offset=".55" stop-color="{c3}"/>' if c3 else '') + f'<stop offset="1" stop-color="{c2}"/>'
    g = f'<radialGradient id="g" cx="{gx}" cy="{gy}" r=".55"><stop offset="0" stop-color="{glow}" stop-opacity=".85"/><stop offset="1" stop-color="{glow}" stop-opacity="0"/></radialGradient><rect width="{W}" height="{H}" fill="url(#g)"/>' if glow else ''
    return f'<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">{stops}</linearGradient></defs><rect width="{W}" height="{H}" fill="url(#s)"/>' + (g if glow else '')

def stars(n, seed, ymax=300, col="#fff3d6"):
    r = random.Random(seed); out = []
    for _ in range(n):
        out.append(f'<circle cx="{r.randint(10,W-10)}" cy="{r.randint(8,ymax)}" r="{r.choice([1,1.2,1.6,2,2.4])}" fill="{col}" opacity="{r.choice([.5,.7,.9])}"/>')
    return "".join(out)

def hills(layers):
    out = []
    for color, base, amp, seed in layers:
        r = random.Random(seed); pts = []
        x = 0
        d = f"M0 {H} L0 {base}"
        step = 120
        for x in range(0, W + step, step):
            y = base - r.randint(0, amp)
            d += f" L{x} {y}"
        d += f" L{W} {H}Z"
        # smooth by using quadratic curve conversion
        xs = list(range(0, W + step, step)); r = random.Random(seed)
        ys = [base - r.randint(0, amp) for _ in xs]
        d = f"M0 {H} L0 {ys[0]}"
        for i in range(1, len(xs)):
            mx = (xs[i-1] + xs[i]) / 2
            d += f" Q{xs[i-1]} {ys[i-1]} {mx} {(ys[i-1]+ys[i])/2}"
        d += f" L{W} {ys[-1]} L{W} {H}Z"
        out.append(f'<path d="{d}" fill="{color}"/>')
    return "".join(out)

def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">{body}</svg>'

def tree(x, y, s=1, trunk="#1a110b", leaf="#7a2d1b", r=None):
    r = r or random.Random(int(x))
    t = f'<path d="M{x-10*s} {y} C{x-8*s} {y-80*s} {x-6*s} {y-120*s} {x-2*s} {y-170*s} L{x+6*s} {y-170*s} C{x+8*s} {y-120*s} {x+12*s} {y-70*s} {x+14*s} {y}Z" fill="{trunk}"/>'
    t += f'<path d="M{x+2*s} {y-120*s} L{x-70*s} {y-190*s} M{x+4*s} {y-100*s} L{x+80*s} {y-170*s}" stroke="{trunk}" stroke-width="{7*s}" fill="none" stroke-linecap="round"/>'
    for _ in range(46):
        lx = x + r.randint(-120, 120) * s; ly = y - 170*s + r.randint(-80, 50) * s
        t += f'<circle cx="{lx:.0f}" cy="{ly:.0f}" r="{r.choice([14,18,22,26])*s:.0f}" fill="{leaf}" opacity="{r.choice([.75,.85,.95])}"/>'
    return t

ART = {}

# Dawn: low sun over misty hills, dew drops
ART["dawn"] = svg(sky("#3a3a62", "#f2b36b", "#c9806a", "#ffe2a8", .5, .82) +
    '<circle cx="600" cy="360" r="74" fill="#ffe9b8" opacity=".95"/>' +
    hills([("#7a5a68", 400, 40, 3), ("#523b4f", 440, 40, 5), ("#2f2438", 480, 34, 9)]) +
    '<g stroke="#2f2438" stroke-width="3" stroke-linecap="round">' + "".join(f'<path d="M{x} 520 q4 -{h} {j} -{h+14}"/>' for x,h,j in [(90,40,-6),(130,52,8),(180,38,-4),(1010,44,6),(1060,56,-8),(1120,40,5),(300,30,4),(900,34,-5)]) + '</g>' +
    "".join(f'<circle cx="{x}" cy="{y}" r="3.2" fill="#fff3d6" opacity=".85"/>' for x,y in [(96,462),(136,452),(184,468),(1016,455),(1064,444),(1124,462),(306,478),(904,472)]) )

# Dusk: sun gone, stars waking, galaxy band
ART["dusk"] = svg(sky("#0d0a1f", "#8a3b3a", "#3b2350", "#e0803f", .5, 1.0) + stars(120, 11, 340) +
    '<path d="M-40 260 C250 120 520 300 760 170 C920 90 1060 140 1260 60" stroke="#c9b6ff" stroke-width="70" fill="none" opacity=".12" stroke-linecap="round"/>' +
    hills([("#3a2441", 430, 36, 21), ("#1d1428", 470, 30, 23)]) +
    '<g fill="#120c1a">' + tree(210, 520, .9, "#120c1a", "#120c1a") + tree(1010, 520, .7, "#120c1a", "#120c1a") + '</g>')

# Mountainside: layered ridges and a lone sitter on a rock
ART["mountainside"] = svg(sky("#2a3556", "#f0b27a", "#b97a78", "#ffd7a0", .72, .5) +
    '<circle cx="860" cy="210" r="46" fill="#ffe7bf" opacity=".95"/>' +
    '<path d="M0 360 L180 210 L300 300 L470 150 L640 320 L800 230 L980 340 L1200 220 L1200 520 L0 520Z" fill="#6a5575" opacity=".85"/>' +
    '<path d="M0 420 L150 330 L290 400 L450 300 L640 420 L840 330 L1010 410 L1200 340 L1200 520 L0 520Z" fill="#46364f"/>' +
    '<path d="M0 480 C200 440 330 470 520 450 C760 425 980 480 1200 440 L1200 520 L0 520Z" fill="#241a2d"/>' +
    '<path d="M250 520 L300 462 L430 450 L470 520Z" fill="#150f1c"/>' +
    '<g fill="#150f1c"><circle cx="372" cy="418" r="11"/><path d="M356 452 C356 430 366 428 372 428 C384 428 390 436 390 452Z"/></g>')

# Today: open road into a bright morning
ART["today"] = svg(sky("#7fb3d6", "#fbe3b0", "#f6cf98", "#fff2c8", .5, .55) +
    '<circle cx="600" cy="250" r="64" fill="#fff6d8"/>' +
    hills([("#9bbf8a", 330, 30, 31), ("#6e9c6a", 380, 26, 33)]) +
    '<path d="M520 520 L585 340 L615 340 L690 520Z" fill="#c79b63"/><path d="M585 340 L600 345 L615 340" fill="#d9b07a"/>' +
    '<path d="M552 520 L596 372 L604 372 L648 520Z" fill="#dcb982" opacity=".6"/>' +
    '<path d="M0 470 C200 440 380 480 520 500 L520 520 L0 520Z" fill="#4f7a4e"/><path d="M1200 460 C1000 450 820 490 690 505 L690 520 L1200 520Z" fill="#4f7a4e"/>')

# Times Like These: old oak, red leaves, falling
r = random.Random(7)
falling = "".join(f'<ellipse cx="{r.randint(60,1140)}" cy="{r.randint(40,470)}" rx="9" ry="5" fill="#c9442a" opacity=".85" transform="rotate({r.randint(0,180)} {r.randint(60,1140)} 200)"/>' for _ in range(26))
ART["times-like-these"] = svg(sky("#2b2238", "#d58b52", "#7a4a4a", "#ffbf80", .5, .9) +
    hills([("#4b3140", 430, 30, 41), ("#2b1d2c", 470, 24, 43)]) + falling +
    tree(600, 520, 1.6, "#1a110b", "#b5381f"))

# Despair: three crosses on a hill under a dim sky
ART["despair"] = svg(sky("#0f1018", "#4a3a44", "#2a2430", "#8b6a70", .5, .72) +
    '<g fill="#e7dcc8" opacity=".35"><circle cx="880" cy="110" r="34"/></g><circle cx="868" cy="104" r="34" fill="#0f1018"/>' +
    '<path d="M0 440 C250 380 450 420 600 400 C780 376 980 420 1200 380 L1200 520 L0 520Z" fill="#16121b"/>' +
    '<g fill="#07060a"><rect x="592" y="250" width="14" height="150"/><rect x="560" y="280" width="78" height="13"/>' +
    '<rect x="474" y="290" width="10" height="110"/><rect x="450" y="312" width="58" height="9"/>' +
    '<rect x="716" y="290" width="10" height="110"/><rect x="692" y="312" width="58" height="9"/></g>' +
    "".join(f'<line x1="{x}" y1="{y}" x2="{x-14}" y2="{y+34}" stroke="#8a93a8" stroke-width="1.4" opacity=".35"/>' for x,y in [(r.randint(20,1180), r.randint(0,420)) for r in [random.Random(5)] for _ in range(70)]))

# Courage: lone figure on a ridge holding a torch against the dark
ART["courage"] = svg(sky("#0c0a16", "#6a2f2a", "#2a1a30", "#e0803f", .5, .98) + stars(60, 19, 230) +
    '<path d="M0 520 L0 400 L220 300 L420 380 L600 330 L800 400 L1000 310 L1200 390 L1200 520Z" fill="#1a1222"/>' +
    '<path d="M430 520 L540 360 L640 360 L780 520Z" fill="#0f0a14"/>' +
    '<g fill="#07050a"><circle cx="590" cy="308" r="13"/><path d="M572 360 C572 332 580 326 590 326 C602 326 608 334 608 360Z"/><path d="M600 334 L632 292" stroke="#07050a" stroke-width="7" stroke-linecap="round"/></g>' +
    '<path d="M632 292 C618 272 626 252 636 238 C644 256 656 266 648 288Z" fill="#ffb347"/><path d="M634 284 C628 272 634 262 638 254 C642 264 646 270 642 284Z" fill="#fff1b8"/>' +
    '<circle cx="636" cy="270" r="90" fill="#ff9a3c" opacity=".16"/>')

# Tick Tock: pendulum clock face with gears
tick = "".join(f'<line x1="{600+190*math.sin(math.radians(a)):.1f}" y1="{260-190*math.cos(math.radians(a)):.1f}" x2="{600+(168 if a%90==0 else 178)*math.sin(math.radians(a)):.1f}" y2="{260-(168 if a%90==0 else 178)*math.cos(math.radians(a)):.1f}" stroke="#e9c987" stroke-width="{5 if a%90==0 else 2.5}" stroke-linecap="round"/>' for a in range(0,360,30))
def gear(cx, cy, rr, n, col):
    d = ""
    for i in range(n):
        a = 2*math.pi*i/n
        d += f'<rect x="{cx-7}" y="{cy-rr-14}" width="14" height="22" fill="{col}" transform="rotate({math.degrees(a):.1f} {cx} {cy})"/>'
    return d + f'<circle cx="{cx}" cy="{cy}" r="{rr}" fill="{col}"/><circle cx="{cx}" cy="{cy}" r="{rr*.45}" fill="#150f1c"/>'
ART["tick-tock"] = svg(sky("#1a1226", "#3b2536", None, "#c9803f", .5, .5) +
    gear(250, 380, 54, 12, "#6a4a30") + gear(960, 150, 44, 10, "#6a4a30") + gear(1040, 400, 36, 9, "#4a3524") +
    '<circle cx="600" cy="260" r="205" fill="#241a2c" stroke="#b98a45" stroke-width="8"/><circle cx="600" cy="260" r="192" fill="none" stroke="#e9c987" stroke-width="1.5" opacity=".5"/>' + tick +
    '<line x1="600" y1="260" x2="600" y2="132" stroke="#f1e4c9" stroke-width="7" stroke-linecap="round"/><line x1="600" y1="260" x2="690" y2="302" stroke="#f1e4c9" stroke-width="10" stroke-linecap="round"/><circle cx="600" cy="260" r="12" fill="#e5903f"/>')

# Unchained: broken chain, a bird flying free toward the light
def link(x, y, rot, op=1):
    return f'<ellipse cx="{x}" cy="{y}" rx="46" ry="26" fill="none" stroke="#8d8aa0" stroke-width="12" transform="rotate({rot} {x} {y})" opacity="{op}"/>'
ART["unchained"] = svg(sky("#201b3a", "#f0a860", "#8a5a76", "#ffd9a0", .78, .35) +
    '<circle cx="940" cy="190" r="52" fill="#ffe9bf" opacity=".95"/>' +
    hills([("#3a2848", 450, 30, 51), ("#1d1428", 490, 22, 53)]) +
    link(190, 330, 8) + link(268, 352, -12) + link(344, 346, 10) +
    '<path d="M392 342 l22 -16 M400 360 l24 12" stroke="#8d8aa0" stroke-width="10" stroke-linecap="round"/>' +
    link(520, 300, -18, .9) + link(596, 276, 14, .8) +
    '<path d="M760 250 C800 200 850 190 890 214 C856 214 822 232 800 262 C850 238 900 238 930 258 C890 258 850 280 826 316 C806 290 790 270 760 250Z" fill="#120c1a"/>')

for k, v in ART.items():
    (OUT / f"{k}.svg").write_text(v)
print("wrote", len(ART), "images")
