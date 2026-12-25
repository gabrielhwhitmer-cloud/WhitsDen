import React from 'react';
import { WelcomeLetter } from '../types';
import { Back, CopyPrint, PageHead, Row } from './ui';

const letterText = (l: WelcomeLetter) =>
  `${l.title.toUpperCase()}\nFrom: ${l.author} (${l.setting})\nOn the envelope: "${l.envelopeNote}"\n\n` +
  l.content.join('\n\n') + (l.postscript ? `\n\n${l.postscript}` : '') + `\n\nwhitsden.com`;

const PAPER = { 'yellow-pad': 'yellow-legal-pad-bg', kraft: 'parchment-letter-bg', cream: 'lined-paper-bg', parchment: 'lined-paper-bg' };

export const WelcomeLettersView: React.FC<{ letters: WelcomeLetter[]; openId?: string }> = ({ letters, openId }) => {
  const at = letters.findIndex((l) => l.id === openId);
  const letter = letters[at];

  if (!letter) {
    return (
      <div className="df-narrow">
        <PageHead title="Welcome Letters">
          Handwritten notes left on the nightstand, taped to the porch door, or tucked under a lamp.
        </PageHead>
        <ul className="df-list">
          {letters.map((l) => <Row key={l.id} href={`#letters/${l.id}`} title={l.title} note={`${l.author} · ${l.setting}`} />)}
        </ul>
      </div>
    );
  }

  const next = letters[at + 1];
  return (
    <div className="df-narrow">
      <Back href="#letters">All letters</Back>
      <article className={`wd-paper df-paper df-letter ${PAPER[letter.paperTone] || 'lined-paper-bg'}`}>
        <header>
          <h1>{letter.title}</h1>
          <p>From {letter.author} · {letter.setting}</p>
        </header>
        {letter.id === 'let-christmas-eve' && (
          <img src="/assets/fox-kits-snow.webp" width={1200} height={800}
            alt="Two little fox kits playing in the snow, one in a green scarf and one in a red hat, with a cozy cabin glowing behind them" />
        )}
        <div className="font-handwriting">
          <p className="df-envelope">“{letter.envelopeNote}”</p>
          {letter.content.map((paragraph, idx) => (
            <p key={idx}>
              {paragraph.split('Goodnight Gospel').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && <a href="https://bedtime.whitsden.com">Goodnight Gospel</a>}
                </React.Fragment>
              ))}
            </p>
          ))}
          {letter.postscript && <p className="df-ps">{letter.postscript}</p>}
        </div>
        {letter.id === 'let-christmas-eve' && (
          <img src="/assets/stockings-hearth.webp" width={1200} height={800} loading="lazy"
            alt="Six knitted stockings hung on a stone fireplace mantel, with a warm fire, wrapped gifts, cookies and milk, and a quilt on the rocking chair" />
        )}
      </article>
      <CopyPrint text={() => letterText(letter)} />
      {next && <ul className="df-list df-next"><Row href={`#letters/${next.id}`} title={next.title} note="Next letter" /></ul>}
    </div>
  );
};
