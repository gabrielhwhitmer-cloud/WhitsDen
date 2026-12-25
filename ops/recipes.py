"""Turns content/recipes/*.txt into apps/den-files/src/data/moreRecipes.ts
@ id | title | subtitle | prep | cook | yield | category [| christmas]
story line, then the secret line, then:  * amount | unit | item | note   1 step   ! tip"""
import json
import pathlib
import re

root = pathlib.Path(__file__).resolve().parents[1]
cats = {"Sweet Treats & Candy", "Heirloom Baking", "Sunday Dinner", "Porch Refreshments"}
nice = lambda t: re.sub(r"(?<=\w)'(?=\w)|(?<=s)'(?= )", "\u2019", t.strip())
out, seen = [], set()
for f in sorted((root / "content/recipes").glob("*.txt")):
    for blk in re.split(r"^@ ", f.read_text(), flags=re.M)[1:]:
        lines = [l for l in blk.splitlines() if l.strip()]
        rid, title, sub, prep, cook, makes, cat, *season = [nice(x) for x in lines[0].split("|")]
        assert cat in cats and rid not in seen, rid
        seen.add(rid)
        r = {"id": f"rec-{rid}", "title": title, "subtitle": sub, "prepTime": prep, "cookTime": cook,
             "servings": int((re.search(r"\d+", makes) or ["1"])[0]), "yieldText": makes, "category": cat}
        if season:
            r["season"] = season[0]
        r.update(story=nice(lines[1]), handwrittenSecret=nice(lines[2]), ingredients=[], instructions=[], tips=[])
        for l in lines[3:]:
            kind, text = l[0], nice(l[2:])
            if kind == "*":
                p = [x.strip() for x in l[2:].split("|")] + [""]
                i = {"amount": nice(p[0]), "unit": nice(p[1]), "item": nice(p[2])}
                if len(p) > 4:
                    i["note"] = nice(p[3])
                r["ingredients"].append(i)
            elif kind in "1!":
                r["instructions" if kind == "1" else "tips"].append(text)
            else:
                raise SystemExit(f"{rid}: {l}")
        assert r["ingredients"] and r["instructions"] and r["tips"], rid
        out.append(r)
(root / "apps/den-files/src/data/moreRecipes.ts").write_text(
    "// Made by ops/recipes.py from content/recipes. Edit those files, not this one.\n"
    "import { MemawRecipe } from '../types';\n\nexport const MORE_RECIPES: MemawRecipe[] = "
    + json.dumps(out, indent=2, ensure_ascii=False) + ";\n")
print(f"{len(out)} recipes")
