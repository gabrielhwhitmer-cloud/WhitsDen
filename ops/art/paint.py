"""Paints the storybook scenes used by newer poems and stories.
scene("night house moon fox2", seed) -> an SVG string. The first word sets the light; the rest are things in the scene."""
import math
import random

W, H = 1400, 933
#          sky top    sky mid    sky low    far        mid        near       front      light
LIGHT = {
    "night":  ("#0b1030", "#1d2a5e", "#4a4a86", "#2b3568", "#1f2850", "#161c3b", "#0c1026", "#ffd98a"),
    "dusk":   ("#2a2350", "#a4486a", "#ffb067", "#7a4a78", "#553763", "#38274c", "#1f1733", "#ffd27a"),
    "dawn":   ("#5b7fb8", "#f2b6a0", "#ffe3b0", "#a58aa8", "#7f7a93", "#4f6a63", "#2f4a42", "#fff0c4"),
    "day":    ("#4f9fd8", "#9fd3ee", "#eaf6ee", "#86b3b5", "#6da878", "#4f9455", "#2f6b3c", "#fff6cf"),
    "autumn": ("#5f8fb5", "#f0c98f", "#ffe6b8", "#b08a6a", "#c0703a", "#9a4a26", "#5a2c1b", "#fff0c0"),
    "winter": ("#6f8fb8", "#b9cfe4", "#f3f1ee", "#a9bdd4", "#cfdcea", "#e6eef6", "#f8fbff", "#fff3d6"),
    "storm":  ("#232c3a", "#475569", "#8493a0", "#4b5b66", "#3d4f50", "#2b3f3b", "#1a2a28", "#f4f0c8"),
}


def ridge(rnd, y, amp, rough=5):
    ph = [(rnd.uniform(0, 6.28), rnd.uniform(.5, 1.3) * (i + 1), amp / (i + 1.2)) for i in range(rough)]
    return lambda x: y + sum(a * math.sin(p + f * x / W * 6.28) for p, f, a in ph)


def hill(fn, fill):
    pts = " ".join(f"{x},{fn(x):.0f}" for x in range(0, W + 1, 20))
    return f'<polygon points="0,{H} {pts} {W},{H}" fill="{fill}"/>'


def pine(x, y, h, c, snow=False):
    o = f'<path d="M{x-h*.03:.0f} {y:.0f}h{h*.06:.0f}v{-h*.2:.0f}h{-h*.06:.0f}z" fill="#3a2618"/>'
    for i, w in enumerate((.30, .24, .17)):
        t = y - h * (.12 + i * .26)
        o += f'<path d="M{x-h*w:.0f} {t:.0f}Q{x:.0f} {t+h*.05:.0f} {x+h*w:.0f} {t:.0f}L{x:.0f} {t-h*.4:.0f}z" fill="{c}"/>'
        if snow:
            o += f'<path d="M{x-h*w*.55:.0f} {t-h*.18:.0f}Q{x:.0f} {t-h*.1:.0f} {x+h*w*.55:.0f} {t-h*.18:.0f}L{x:.0f} {t-h*.4:.0f}z" fill="#fff" opacity=".9"/>'
    return o


def oak(x, y, h, rnd, leaf):
    o = f'<path d="M{x-h*.07:.0f} {y:.0f}C{x-h*.03:.0f} {y-h*.25:.0f} {x-h*.05:.0f} {y-h*.4:.0f} {x-h*.2:.0f} {y-h*.6:.0f}L{x-h*.12:.0f} {y-h*.6:.0f}L{x:.0f} {y-h*.48:.0f}L{x+h*.16:.0f} {y-h*.62:.0f}L{x+h*.22:.0f} {y-h*.58:.0f}C{x+h*.06:.0f} {y-h*.4:.0f} {x+h*.04:.0f} {y-h*.2:.0f} {x+h*.09:.0f} {y:.0f}z" fill="#3b2417"/>'
    for _ in range(46):
        a, r = rnd.uniform(0, 6.28), rnd.random() ** .5
        o += f'<circle cx="{x+math.cos(a)*r*h*.42:.0f}" cy="{y-h*.74+math.sin(a)*r*h*.25:.0f}" r="{rnd.uniform(.06,.12)*h:.0f}" fill="{rnd.choice(leaf)}" opacity=".93"/>'
    return o


def fox(x, y, h, scarf, flip=False, back=True):
    """A kit sitting with its back to us, looking at the view."""
    s = h / 112
    return (f'<g transform="translate({x:.0f} {y:.0f}) scale({-s if flip else s:.3f} {s:.3f})">'
            '<ellipse cx="6" cy="1" rx="48" ry="6" fill="#000" opacity=".22"/>'
            '<path d="M14 -3C46 6 72 -12 66 -42C64 -52 58 -56 52 -54C54 -36 40 -22 14 -20z" fill="#d9682a"/>'
            '<path d="M66 -42C64 -52 58 -56 52 -54C53 -46 51 -39 46 -33C54 -32 62 -34 66 -42z" fill="#fff3e2"/>'
            '<path d="M-24 0C-36 -36 -22 -62 0 -62C22 -62 36 -36 24 0z" fill="#e2752f"/>'
            '<path d="M-10 0C-14 -26 -10 -48 0 -54C10 -48 14 -26 10 0z" fill="#c95d22" opacity=".45"/>'
            '<path d="M-22 -78L-23 -110L-3 -93z" fill="#d9682a"/><path d="M22 -78L23 -110L3 -93z" fill="#d9682a"/>'
            '<path d="M-20 -95L-23 -110L-13 -101z" fill="#3a1c10"/><path d="M20 -95L23 -110L13 -101z" fill="#3a1c10"/>'
            '<path d="M-26 -74C-26 -92 -13 -98 0 -98C13 -98 26 -92 26 -74C22 -58 -22 -58 -26 -74z" fill="#ea8038"/>'
            f'<path d="M-20 -64Q0 -54 20 -64L18 -52Q0 -44 -18 -52z" fill="{scarf}"/><path d="M8 -54l15 4-3 22-11-3z" fill="{scarf}"/></g>')


def house(x, y, s, lit, snow):
    roof = "#eef4fb" if snow else "#5a2f22"
    g = lambda *a: " ".join(f"{v*s:.0f}" for v in a)
    win = "".join(f'<rect x="{a*s:.0f}" y="{-58*s:.0f}" width="{22*s:.0f}" height="{24*s:.0f}" fill="{lit}"/><path d="M{(a+11)*s:.0f} {-58*s:.0f}v{24*s:.0f}M{a*s:.0f} {-46*s:.0f}h{22*s:.0f}" stroke="#4a2a18" stroke-width="{2*s:.1f}"/>' for a in (-62, 40))
    smoke = "".join(f'<circle cx="{(52+i*9)*s:.0f}" cy="{(-150-i*22)*s:.0f}" r="{(7+i*4)*s:.0f}" fill="#fff" opacity="{.32-i*.06:.2f}"/>' for i in range(5))
    return (f'<g transform="translate({x} {y:.0f})"><circle r="{190*s:.0f}" cy="{-40*s:.0f}" fill="url(#glow)" opacity=".55"/>{smoke}'
            f'<rect x="{42*s:.0f}" y="{-140*s:.0f}" width="{20*s:.0f}" height="{60*s:.0f}" fill="#6d5a50"/>'
            f'<rect x="{-80*s:.0f}" y="{-78*s:.0f}" width="{160*s:.0f}" height="{80*s:.0f}" fill="#7a4a2c"/>'
            + "".join(f'<path d="M{-80*s:.0f} {-k*s:.0f}h{160*s:.0f}" stroke="#5c3620" stroke-width="{2*s:.1f}"/>' for k in (16, 32, 48, 64))
            + f'{win}<path d="M{-14*s:.0f} {2*s:.0f}v{-50*s:.0f}h{28*s:.0f}v{50*s:.0f}z" fill="#4a2716"/><circle cx="{8*s:.0f}" cy="{-22*s:.0f}" r="{2.4*s:.1f}" fill="{lit}"/>'
            f'<path d="M{-98*s:.0f} {-74*s:.0f}L0 {-140*s:.0f}L{98*s:.0f} {-74*s:.0f}z" fill="{roof}"/></g>')


def windmill(x, y, s):
    blades = "".join(f'<g transform="rotate({a+18})"><path d="M-3 0h6v-118h-6z" fill="#5a3a26"/><path d="M4 -24h24v-88H4z" fill="#f3e7cf" stroke="#8a6a4a" stroke-width="2"/></g>' for a in (0, 90, 180, 270))
    return (f'<g transform="translate({x} {y:.0f}) scale({s})"><path d="M-36 0L-22 -160H22L36 0z" fill="#8a5c3a"/><path d="M-28 -158Q0 -206 28 -158z" fill="#5a2f22"/>'
            f'<rect x="-9" y="-34" width="18" height="34" fill="#3d2214"/><g transform="translate(0 -166)">{blades}<circle r="8" fill="#3d2214"/></g></g>')


def scene(spec, seed=1):
    light, *things = spec.split()
    T = set(things)
    rnd = random.Random(seed)
    top, mid, low, c1, c2, c3, c4, glow = LIGHT[light]
    snowy = "snow" in T or light == "winter"
    dark = light in ("night", "dusk", "storm")
    if light == "night" and snowy:
        c1, c2, c3, c4 = "#56669a", "#7f90bd", "#a9b8da", "#d3def2"
    fx = 700 + rnd.randint(-190, 190)
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>'
         f'<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset=".45" stop-color="{mid}"/><stop offset=".72" stop-color="{low}"/></linearGradient>'
         f'<radialGradient id="glow"><stop offset="0" stop-color="{glow}" stop-opacity=".95"/><stop offset=".3" stop-color="{glow}" stop-opacity=".4"/><stop offset="1" stop-color="{glow}" stop-opacity="0"/></radialGradient>'
         f'<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{low}" stop-opacity="0"/><stop offset="1" stop-color="{low}" stop-opacity=".42"/></linearGradient>'
         f'<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{low}"/><stop offset="1" stop-color="{mid}"/></linearGradient>'
         '<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>'
         '<radialGradient id="vig" cx=".5" cy=".45" r=".78"><stop offset=".6" stop-color="#1a0d08" stop-opacity="0"/><stop offset="1" stop-color="#1a0d08" stop-opacity=".45"/></radialGradient></defs>'
         f'<rect width="{W}" height="{H}" fill="url(#sky)"/>']
    if light in ("night", "dusk"):
        o += [f'<circle cx="{rnd.randint(0,W)}" cy="{rnd.randint(0,430 if light=="night" else 230)}" r="{rnd.choice([1.2,1.6,2.1,3])}" fill="#fff" opacity="{rnd.uniform(.35,1):.2f}"/>' for _ in range(170 if light == "night" else 60)]
    mx, my = (rnd.choice([330, 1060]), 190)
    if light == "night" or "moon" in T:
        o.append(f'<circle cx="{mx}" cy="{my}" r="260" fill="url(#glow)" opacity=".6"/><circle cx="{mx}" cy="{my}" r="{86 if "moon" in T else 50}" fill="#fff4d0"/><circle cx="{mx-20}" cy="{my-14}" r="12" fill="#e9d9a6" opacity=".6"/><circle cx="{mx+22}" cy="{my+16}" r="8" fill="#e9d9a6" opacity=".6"/>')
    elif light != "storm":
        sy = 430 if light in ("dusk", "dawn") else 190
        o.append(f'<circle cx="{mx}" cy="{sy}" r="360" fill="url(#glow)"/><circle cx="{mx}" cy="{sy}" r="58" fill="#fffbe6"/>')
    if light != "night":
        cc = {"storm": "#333e4c", "dusk": "#f08a7a", "autumn": "#fff3dc"}.get(light, "#ffffff")
        for _ in range(9 if light == "storm" else 5):
            x, y, s = rnd.randint(0, W), rnd.randint(50, 290), rnd.uniform(.7, 1.6)
            o.append(f'<g filter="url(#soft)" opacity="{.8 if light=="storm" else .62}" fill="{cc}">' + "".join(f'<ellipse cx="{x+k*46*s:.0f}" cy="{y+rnd.randint(-14,10)}" rx="{60*s:.0f}" ry="{26*s:.0f}"/>' for k in range(-2, 3)) + "</g>")
    if "mountains" in T:
        for y, a, c in ((330, 120, c1), (400, 90, c2)):
            pts, x = [], -60
            while x < W + 160:
                w = rnd.randint(110, 230)
                pts += [f"{x},{y+rnd.randint(30,a)}", f"{x+w*.45:.0f},{y-rnd.randint(-10,a)}", f"{x+w*.62:.0f},{y-rnd.randint(-30,a//3)}"]
                x += w
            o.append(f'<polygon points="0,{H} {" ".join(pts)} {W},{H}" fill="{c}" opacity=".85"/>')
    far, midh, near = ridge(rnd, 520, 46), ridge(rnd, 610, 40), ridge(rnd, 715, 30, 3)
    o += [hill(far, c1), f'<rect y="430" width="{W}" height="180" fill="url(#mist)"/>', hill(midh, c2)]
    treec = "#2c4a4a" if snowy else {"night": "#141a38", "dusk": "#2b1e40", "storm": "#22332f", "autumn": "#4b5a34"}.get(light, "#2f6a48")
    for _ in range(26):
        x = rnd.randint(0, W)
        o.append(pine(x, midh(x) + 8, rnd.randint(50, 105), treec, snowy))
    side = 1 if fx < 700 else -1
    if "church" in T:
        x = 700 + side * 230; y = midh(x) + 14
        o.append(f'<circle cx="{x}" cy="{y-70:.0f}" r="170" fill="url(#glow)" opacity=".5"/><path d="M{x-60} {y:.0f}v-80l60-46 60 46v80z" fill="#f4ead8"/><path d="M{x-68} {y-76:.0f}L{x} {y-130:.0f}L{x+68} {y-76:.0f}z" fill="#5a4038"/><path d="M{x-16} {y-112:.0f}v-56l16-60 16 60v56z" fill="#f4ead8"/><path d="M{x-18} {y-166:.0f}L{x} {y-236:.0f}L{x+18} {y-166:.0f}z" fill="#5a4038"/><path d="M{x} {y-266:.0f}v34M{x-10} {y-254:.0f}h20" stroke="#5a4038" stroke-width="5"/><path d="M{x-12} {y:.0f}v-34q12-16 24 0v34z" fill="#6d3a22"/><circle cx="{x}" cy="{y-76:.0f}" r="11" fill="{glow}"/>')
    if "house" in T or "porch" in T:
        x = 700 + side * (-280 if "oak" in T else 280)
        o.append(house(x, midh(x) + 42, 1.45, glow if dark or light in ("winter", "autumn", "dawn") else "#cfe6ee", snowy))
    if "windmill" in T:
        x = 700 - side * 400
        o.append(windmill(x, midh(x) + 26, 1.25))
    o.append(hill(near, c3))
    if "road" in T:
        rc = {"winter": "#d5dfea", "night": "#4c5075"}.get(light, "#c9a878")
        o.append(f'<path d="M{fx-190} {H}C{fx-60} 830 {fx+230} 800 {fx+60} 735C{fx-60} 690 {fx+70} 660 {fx+110} {midh(fx+110)+6:.0f}L{fx+124} {midh(fx+124)+6:.0f}C{fx+110} 665 {fx+20} 690 {fx+130} 730C{fx+330} 800 {fx+110} 850 {fx+110} {H}z" fill="{rc}" opacity=".9"/>')
    if "river" in T or "pond" in T:
        if "pond" in T:
            o.append(f'<ellipse cx="{fx}" cy="815" rx="430" ry="72" fill="url(#water)"/>')
            if "moon" in T:
                o.append(f'<ellipse cx="{fx+130}" cy="808" rx="52" ry="22" fill="#fff4d0" opacity=".92"/>')
        else:
            o.append(f'<path d="M0 800C260 740 420 850 700 805S1160 750 1400 800V905C1150 850 960 920 700 895S230 850 0 905z" fill="url(#water)"/>')
        o += [f'<path d="M{x} {y}h{rnd.randint(30,90)}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4"/>' for x, y in ((fx + rnd.randint(-330, 260), rnd.randint(790, 860)) for _ in range(12))]
    if "garden" in T:
        for r in range(4):
            y = 770 + r * 38
            for x in range(40 + r * 14, W, 78 + r * 8):
                o.append(f'<g transform="translate({x+rnd.randint(-6,6)} {y})"><path d="M0 0q-20-26-24-8q8 14 24 8q20-26 24-8q-8 14-24 8q0-30 2-34" fill="#5fa04e" stroke="#3e7436" stroke-width="2"/></g>')
        o.append("".join(f'<rect x="{x}" y="{near(x)-46:.0f}" width="12" height="62" rx="4" fill="#8a6442"/>' for x in range(0, W, 62)) + f'<path d="M0 {near(0)-26:.0f}' + "".join(f'L{x} {near(x)-26:.0f}' for x in range(0, W + 1, 62)) + '" stroke="#8a6442" stroke-width="8" fill="none"/>')
    if "pumpkins" in T:
        for k, s in ((-150, 1.5), (0, 1.1), (110, .6)):
            col = "#8aa04a" if s < 1 else "#e07a24"
            o.append(f'<g transform="translate({fx+k} 868) scale({s})"><ellipse rx="52" ry="38" cy="-34" fill="{col}"/><ellipse rx="26" ry="38" cy="-34" fill="#fff" opacity=".13"/><ellipse rx="52" ry="38" cy="-34" fill="none" stroke="#7a3a10" stroke-width="3" opacity=".5"/><path d="M-4-70q-2-16 12-20l4 6q-8 4-6 14z" fill="#4c6a34"/></g>')
    leaf = {"autumn": ["#d9622b", "#e88a2e", "#c0432a", "#efb03f"], "night": ["#1f3a3f", "#28474a", "#1a3036"], "dusk": ["#5a3a55", "#7a4658", "#4a3050"], "winter": ["#dfe9f4", "#ffffff", "#c9d8e8"]}.get(light, ["#4c9a50", "#6db85c", "#3b8446", "#86c766"])
    if "oak" in T:
        x = 700 + side * 400
        o.append(oak(x, 860, 640, rnd, leaf))
    if "forest" in T:
        for x in (60, 190, 1230, 1360):
            o.append(f'<path d="M{x-26} {H}L{x-16} 0H{x+16}L{x+30} {H}z" fill="{"#3b2a24" if not dark else "#17122a"}"/>')
            o += [f'<circle cx="{x+rnd.randint(-120,120)}" cy="{rnd.randint(-10,150)}" r="{rnd.randint(40,82)}" fill="{rnd.choice(leaf)}" opacity=".94"/>' for _ in range(9)]
    o.append(hill(ridge(rnd, 880, 12, 3), c4))
    if "flowers" in T or light in ("day", "dawn"):
        for _ in range(70 if "flowers" in T else 26):
            x, y = rnd.randint(0, W), rnd.randint(850, 925); c = rnd.choice(["#ffd34d", "#ff8fa3", "#ffffff", "#b58be0", "#ff7a59"])
            o.append(f'<path d="M{x} {y+18}v-18" stroke="#3b7a3f" stroke-width="2.5"/><circle cx="{x}" cy="{y}" r="6.5" fill="{c}"/><circle cx="{x}" cy="{y}" r="2.4" fill="#8a4b14"/>')
    if "boat" in T:
        o.append(f'<g transform="translate({fx} 838) rotate(-4)"><path d="M4-20V-190" stroke="#7a5230" stroke-width="8"/><path d="M8-182Q104-120 90-44L8-36z" fill="#fff4e0"/><path d="M-96-24H100L78 26H-74z" fill="#9aa7b2"/><path d="M-96-24H100" stroke="#dbe3ea" stroke-width="9"/><path d="M-22 4q18-16 36 0l12-9v18l-12-9q-18 16-36 0z" fill="#6b4a30"/></g>')
    if "kite" in T:
        kx, ky = fx + side * 300, 200
        o.append(f'<path d="M{fx+30} 800Q{fx+side*60} 520 {kx} {ky+66}" stroke="#fff" stroke-width="2.5" fill="none" opacity=".85"/><g transform="translate({kx} {ky}) rotate({side*14})"><path d="M0-80L52 0L0 74L-52 0z" fill="#ffd23f"/><path d="M0-80V74M-52 0H52" stroke="#c8871a" stroke-width="4"/><path d="M0 74q26 26 0 50t0 50t0 46" stroke="#d63c3c" stroke-width="6" fill="none"/><path d="M-14 118l28 12v-24zM-14 172l28 12v-24z" fill="#d63c3c"/></g>')
    if "gnome" in T:
        gx = fx - side * 60
        o.append(f'<g transform="translate({gx} 885) scale(1.5)"><ellipse rx="40" ry="6" fill="#000" opacity=".22"/><path d="M-28 0C-32-40-18-62 0-62S32-40 28 0z" fill="#3f7a45"/><path d="M-18-22h12v10h-12zM8-30h12v10H8z" fill="#2f5f37"/><circle cy="-70" r="17" fill="#f1c9a2"/><path d="M-17-68C-22-30-8-20 0-16C8-20 22-30 17-68Q0-54-17-68z" fill="#fbfbf6"/><circle cy="-67" r="4.5" fill="#e09a78"/><circle cx="-6" cy="-74" r="2" fill="#3a2418"/><circle cx="6" cy="-74" r="2" fill="#3a2418"/><path d="M-20-78Q0-90 20-78L30-116Q6-128-20-78z" fill="#c23a34"/><path d="M28-12h26l-4 20H32z" fill="#a9763f"/><path d="M30-12q11-24 22 0" stroke="#a9763f" stroke-width="4" fill="none"/></g>')
    if "puppy" in T:
        o.append(f'<g transform="translate({fx+side*70} 888) scale(1.55)"><ellipse rx="44" ry="6" fill="#000" opacity=".2"/><path d="M24-20q26-6 26-34" stroke="#2b2b30" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-26 0C-32-40-18-56 2-56S34-34 28 0z" fill="#fbf8f2"/><path d="M4-56C24-54 34-32 28-8C16-14 6-34 4-56z" fill="#2b2b30"/><circle cx="-6" cy="-72" r="26" fill="#fbf8f2"/><path d="M-6-98C14-98 22-84 20-68C8-66-2-78-6-98z" fill="#2b2b30"/><path d="M-26-88C-46-84-46-52-34-46C-26-54-22-74-26-88zM14-88C34-84 36-52 24-46C16-54 10-74 14-88z" fill="#2b2b30"/><circle cx="-14" cy="-74" r="3.4" fill="#222"/><circle cx="4" cy="-74" r="3.4" fill="#fff"/><circle cx="4" cy="-74" r="2.6" fill="#222"/><ellipse cx="-6" cy="-63" rx="6" ry="4.4" fill="#222"/><path d="M-10-56q4 14 9 1z" fill="#f07a8a"/></g>')
    if "bridge" in T:
        o.append(f'<g transform="translate({fx-side*30} 842)"><path d="M-190 30Q0-92 190 30" stroke="#6b452a" stroke-width="22" fill="none"/><path d="M-190-30Q0-152 190-30" stroke="#8a5c3a" stroke-width="9" fill="none"/>' + "".join(f'<path d="M{x} {-32+(x/190)**2*61:.0f}v-62" stroke="#8a5c3a" stroke-width="9"/>' for x in range(-180, 181, 60)) + "</g>")
    if "scarecrow" in T:
        o.append(f'<g transform="translate({700-side*190} 860) scale(1.5)"><path d="M0 0v-120M-74-104h148" stroke="#7a5230" stroke-width="8"/><path d="M-66-116h132l-4 24-28-4 8 66h-84l8-66-28 4z" fill="#2f3440"/><path d="M-74-108l-14 8 12 4zM74-108l14 8-12 4z" fill="#e2b04a"/><circle cy="-138" r="22" fill="#e8cf9c"/><path d="M-10-134q10 11 20 0" stroke="#5a3a20" stroke-width="3" fill="none"/><circle cx="-7" cy="-143" r="2.6" fill="#3a2418"/><circle cx="7" cy="-143" r="2.6" fill="#3a2418"/><path d="M-34-154h68l-14-5v-20h-40v20z" fill="#3a2a22"/><path d="M-22-120q22 14 44 0l-2 12q-20 10-40 0z" fill="#3f8f4a"/><path d="M-14-186q4-14 20-12 8-2 12 6l10 3-10 3q-8 12-22 8z" fill="#1c1c24"/><path d="M38-112q4-14 18-12 8-2 11 6l9 3-9 3q-8 10-20 6z" fill="#1c1c24"/></g>')
    if "snowfox" in T:
        o.append(f'<g transform="translate({fx+side*250} 888) scale(1.9)"><ellipse cy="-26" rx="42" ry="32" fill="#f4f8fd"/><circle cy="-74" r="27" fill="#fff"/><path d="M-24-88l-2-30 20 14zM24-88l2-30-20 14z" fill="#fff"/><path d="M-6-66L0-52L6-66z" fill="#dfe9f4"/><circle cx="-10" cy="-78" r="4" fill="#5a3a24"/><circle cx="10" cy="-78" r="4" fill="#5a3a24"/><path d="M-30-96h60l-12-5-3-20h-30l-3 20z" fill="#5a4636"/><path d="M36-14q30-6 36-34-26 2-40 22z" fill="#2f5a44"/></g>')
    if "rabbit" in T:
        o.append(f'<g transform="translate({fx-side*250} 890) scale(1.35)"><ellipse rx="26" ry="4" fill="#000" opacity=".2"/><ellipse cy="-22" rx="24" ry="23" fill="#b79a80"/><circle cy="-52" r="16" fill="#c4a98f"/><path d="M-11-62C-22-104-6-108-3-64zM11-62C22-104 6-108 3-64z" fill="#c4a98f"/><circle cx="20" cy="-10" r="8" fill="#fff"/><circle cx="-6" cy="-54" r="2.4" fill="#2a1a12"/><circle cx="6" cy="-54" r="2.4" fill="#2a1a12"/><ellipse cy="-47" rx="3" ry="2.2" fill="#c96a6a"/></g>')
    if "duckling" in T:
        o.append(f'<g transform="translate({fx+side*130} 892) scale(1.5)"><ellipse rx="20" ry="3" fill="#000" opacity=".2"/><path d="M-20-14Q-6 4 14-4Q26-12 18-20Q4-12 0-22z" fill="#ffd84a"/><circle cx="-6" cy="-30" r="13" fill="#ffe066"/><path d="M-18-30l-12 4 12 4z" fill="#ef8f2e"/><circle cx="-10" cy="-33" r="2.4" fill="#2a1a12"/></g>')
    if "hedgehog" in T:
        o.append(f'<g transform="translate({fx+side*210} 888) scale(1.7)"><ellipse rx="42" ry="5" fill="#000" opacity=".2"/><path d="' + "".join(f"M{math.cos(a)*30:.0f} {-24-math.sin(a)*24:.0f}L{math.cos(a+.08)*50:.0f} {-24-math.sin(a+.08)*42:.0f}L{math.cos(a+.2)*30:.0f} {-24-math.sin(a+.2)*24:.0f}z" for a in [i * .17 for i in range(0, 17)]) + '" fill="#6b4a35"/><ellipse cy="-22" rx="34" ry="25" fill="#7d5840"/><path d="M-20-34Q-52-26-56-10Q-40 2-16 0z" fill="#e8c9a0"/><circle cx="-56" cy="-11" r="4.4" fill="#2a1a12"/><circle cx="-36" cy="-20" r="3" fill="#2a1a12"/></g>')
    if "owl" in T:
        ox = 700 + side * 330
        o.append(f'<g transform="translate({ox} 560)"><path d="M{-side*130} 24Q0 4 {side*70} 20" stroke="#3b2417" stroke-width="16" fill="none" stroke-linecap="round"/><g transform="scale(1.35)"><path d="M-34 8C-42-40-34-78 0-78S42-40 34 8Q0 22-34 8z" fill="#8a6547"/><path d="M-19 8C-24-22-12-38 0-38S24-22 19 8Q0 15-19 8z" fill="#e9d3ad"/><path d="M-32-62L-34-92L-10-76zM32-62L34-92L10-76z" fill="#8a6547"/><circle cx="-14" cy="-54" r="15" fill="#fff3d8"/><circle cx="14" cy="-54" r="15" fill="#fff3d8"/><circle cx="-14" cy="-54" r="7.5" fill="#2a1a12"/><circle cx="14" cy="-54" r="7.5" fill="#2a1a12"/><path d="M-5-46h10L0-34z" fill="#e59a2e"/></g></g>')
    if "fox2" in T or "fox1" in T:
        two = "fox2" in T
        bx = fx + (0 if "puppy" not in T else -side * 90)
        if two:
            o.append(fox(bx - 80, 892, 215, "#c8322e"))
        o.append(fox(bx + (70 if two else 0), 898, 172, "#3f8f4a", flip=two))
    if "fireflies" in T:
        for _ in range(60):
            x, y = rnd.randint(0, W), rnd.randint(480, 900)
            o.append(f'<circle cx="{x}" cy="{y}" r="15" fill="#d7ff7a" opacity=".2"/><circle cx="{x}" cy="{y}" r="4" fill="#f3ffb0"/>')
    if light == "autumn":
        o += [f'<path transform="translate({rnd.randint(0,W)} {rnd.randint(60,900)}) rotate({rnd.randint(0,360)}) scale({rnd.uniform(.6,1.3):.2f})" d="M0-12Q12-2 0 12Q-12-2 0-12z" fill="{rnd.choice(leaf)}"/>' for _ in range(46)]
    if snowy:
        o += [f'<circle cx="{rnd.randint(0,W)}" cy="{rnd.randint(0,H)}" r="{rnd.uniform(1.6,5):.1f}" fill="#fff" opacity="{rnd.uniform(.5,1):.2f}"/>' for _ in range(210)]
    if "rain" in T or light == "storm":
        o += [f'<path d="M{x} {y}l-9 34" stroke="#dbe8f2" stroke-width="2" opacity=".42"/>' for x, y in ((rnd.randint(0, W + 20), rnd.randint(-20, H)) for _ in range(230))]
    o.append(f'<rect width="{W}" height="{H}" fill="url(#vig)"/></svg>')
    return "".join(o)


if __name__ == "__main__":
    # python3 ops/art/paint.py content/art.txt : paints any scene that doesn't have a picture yet
    import io
    import pathlib
    from PIL import Image
    from playwright.sync_api import sync_playwright
    root = pathlib.Path(__file__).resolve().parents[2]
    jobs = []
    for line in (root / "content/art.txt").read_text().splitlines():
        if line.strip() and not line.startswith("#"):
            rel, spec = (p.strip() for p in line.split("|"))
            if not (root / "assets" / f"{rel}.webp").exists():
                jobs.append((rel, spec))
    with sync_playwright() as p:
        try:
            b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
        except Exception:
            b = p.chromium.launch()
        g = b.new_page(viewport={"width": W, "height": H})
        for rel, spec in jobs:
            g.set_content(f'<body style="margin:0">{scene(spec, rel)}</body>')
            Image.open(io.BytesIO(g.screenshot())).convert("RGB").save(root / "assets" / f"{rel}.webp", quality=80, method=5)
    print(f"painted {len(jobs)}")
