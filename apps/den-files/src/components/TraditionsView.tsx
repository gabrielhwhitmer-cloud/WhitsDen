import React from 'react';
import { TraditionBag } from '../types';
import { Back, CopyPrint, PageHead, Row } from './ui';

const bagText = (b: TraditionBag) =>
  `${b.title.toUpperCase()}\n${b.tagline}\n\n${b.story}\n\nWHAT WE PACK\n` +
  b.items.map((i) => `[ ] ${i.name}\n    ${i.storyWhy}`).join('\n') + `\n\nMemaw’s advice: ${b.memawAdvice}\n\nwhitsden.com`;

export const TraditionsView: React.FC<{ bags: TraditionBag[]; openId?: string }> = ({ bags, openId }) => {
  const bag = bags.find((b) => b.id === openId);
  if (!bag) {
    return (
      <div className="df-narrow">
        <PageHead title="Traditions">
          The bags our family carries to the hills, the porch swing and Papaw’s workbench, and the reason behind every item.
        </PageHead>
        <ul className="df-list">
          {bags.map((b) => <Row key={b.id} href={`#traditions/${b.id}`} title={b.title} note={b.tagline} />)}
        </ul>
      </div>
    );
  }
  return (
    <div className="df-narrow">
      <Back href="#traditions">All traditions</Back>
      <article className="df-article">
        <PageHead title={bag.title}>{bag.tagline}</PageHead>
        <p>{bag.story}</p>
        <blockquote><p>{bag.memawAdvice}</p><cite>Memaw’s advice</cite></blockquote>
        <h2>What we pack, and why</h2>
        <p className="df-dim">All of it goes in the {bag.carrierType}.</p>
        <ul className="df-why">
          {bag.items.map((i) => (
            <li key={i.id}>
              <h3>{i.name}</h3>
              <p>{i.storyWhy}</p>
              <p className="font-handwriting">“{i.memorySnippet}”</p>
            </li>
          ))}
        </ul>
        <h2>What we remember</h2>
        <ul className="df-tips">{bag.familyMemories.map((m, n) => <li key={n}>{m}</li>)}</ul>
      </article>
      <CopyPrint text={() => bagText(bag)} />
    </div>
  );
};
