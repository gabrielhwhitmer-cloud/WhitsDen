import React from 'react';
import { MemawRecipe } from '../types';
import { ChristmasDinnerPost } from './ChristmasDinnerPost';
import { Back, CopyPrint, PageHead, Row } from './ui';

const CATEGORIES: MemawRecipe['category'][] = ['Sweet Treats & Candy', 'Heirloom Baking', 'Sunday Dinner', 'Porch Refreshments'];

const makes = (r: MemawRecipe) => r.yieldText || `Serves ${r.servings}`;

const recipeText = (r: MemawRecipe) =>
  `${r.title.toUpperCase()}\nPrep: ${r.prepTime} | Cook: ${r.cookTime} | ${makes(r)}\n\n` +
  `INGREDIENTS\n` + r.ingredients.map((i) => `- ${[i.amount, i.unit, i.item].filter(Boolean).join(' ')}${i.note ? ` (${i.note})` : ''}`).join('\n') +
  `\n\nSTEPS\n` + r.instructions.map((s, n) => `${n + 1}. ${s}`).join('\n') +
  `\n\nNOTES\n${r.handwrittenSecret}\n` + r.tips.map((t) => `- ${t}`).join('\n') + `\n\nwhitsden.com`;

export const KitchenRecipesView: React.FC<{ recipes: MemawRecipe[]; openId?: string }> = ({ recipes, openId }) => {
  const christmas = recipes.filter((r) => r.season === 'christmas');
  if (openId === 'christmas-dinner' && christmas.length > 0) return <ChristmasDinnerPost recipes={recipes} />;

  const r = recipes.find((x) => x.id === openId);
  if (r) {
    return (
      <div className="df-narrow">
        <Back href="#kitchen">All recipes</Back>
        <article className="df-paper df-recipe">
          <header>
            <h1>{r.title}</h1>
            {r.subtitle && <p className="df-sub">{r.subtitle}</p>}
            <dl>
              <div><dt>Prep</dt><dd>{r.prepTime}</dd></div>
              <div><dt>Cook</dt><dd>{r.cookTime}</dd></div>
              <div><dt>{/^serves/i.test(makes(r)) ? 'Serves' : 'Makes'}</dt><dd>{makes(r).replace(/^(Yield|Serves|Makes):?\s*/i, '')}</dd></div>
            </dl>
          </header>
          <p>{r.story}</p>
          <p className="df-secret font-handwriting">{r.handwrittenSecret}</p>
          <h2>Ingredients</h2>
          <ul className="df-ingredients">
            {r.ingredients.map((i, n) => (
              <li key={n}>
                <b>{i.amount} {i.unit}</b> {i.item}
                {i.note && <small>{i.note}</small>}
              </li>
            ))}
          </ul>
          <h2>Steps</h2>
          <ol className="df-steps">{r.instructions.map((s, n) => <li key={n}>{s}</li>)}</ol>
          {r.tips.length > 0 && (
            <>
              <h2>Memaw’s notes</h2>
              <ul className="df-tips">{r.tips.map((t, n) => <li key={n}>{t}</li>)}</ul>
            </>
          )}
        </article>
        <CopyPrint text={() => recipeText(r)} />
      </div>
    );
  }

  return (
    <>
      <PageHead title="Memaw’s Kitchen">
        Southern mountain cooking passed down across four generations. No shortcuts and no mystery ingredients.
      </PageHead>
      {christmas.length > 0 && (
        <a className="df-pic wide" href="#kitchen/christmas-dinner">
          <img src="/assets/memaws-table.webp" width={1200} height={800} alt="" />
          <span><strong>Christmas Dinner at Memaw’s</strong>The story and the recipes</span>
        </a>
      )}
      {[
        ...CATEGORIES.map((c) => ({ title: c as string, items: recipes.filter((x) => x.category === c && !x.season) })),
        { title: 'Christmas', items: christmas },
      ].filter((g) => g.items.length > 0).map((g) => (
        <section className="df-block" key={g.title}>
          <h2>{g.title}</h2>
          <ul className="df-list two">
            {g.items.map((x) => <Row key={x.id} href={`#kitchen/${x.id}`} title={x.title} note={x.subtitle} />)}
          </ul>
        </section>
      ))}
    </>
  );
};
