import React from 'react';
import { WelcomeLetter } from '../types';
import { MEMAW_BIG_RULE } from '../data/mockData';
import { Row } from './ui';

export const HeroHome: React.FC<{ letter: WelcomeLetter; hasChristmas: boolean }> = ({ letter, hasChristmas }) => (
  <>
    <div className="df-banner" role="img" aria-label="The family cabin in the mountains" />
    <header className="df-head df-home-head">
      <h1>The Den Files</h1>
      <p className="df-tag">Where generations gather, stories live, and recipes are passed down.</p>
      <p>Letters from Memaw and Papaw, real family recipes, and everything you need for the trip up the mountain.</p>
    </header>

    <div className="df-pair">
      <a className="wd-paper df-paper lined-paper-bg df-note" href={`#letters/${letter.id}`}>
        <small>A letter from {letter.author}</small>
        <strong>{letter.title}</strong>
        <span className="font-handwriting">{letter.content[0]}</span>
        <em>Read the letter</em>
      </a>
      {hasChristmas ? (
        <a className="df-pic" href="#kitchen/christmas-dinner">
          <img src="/assets/memaws-table.webp" width={1200} height={800} alt="" />
          <span><strong>Christmas Dinner at Memaw’s</strong>The story and the recipes</span>
        </a>
      ) : (
        <a className="df-pic" href="#memaws">
          <img src="/assets/stories/going-to-memaws.webp" width={1400} height={933} alt="" />
          <span><strong>Going to Memaw’s</strong>Pack the car and come on up</span>
        </a>
      )}
    </div>

    <section className="df-block">
      <h2>Come on in</h2>
      <ul className="df-list two">
        <Row href="#memaws" title="Going to Memaw’s" note="Packing list, house rules and car games" />
        <Row href="#kitchen" title="Memaw’s Kitchen" note="Family recipes, sweets and Sunday dinner" />
        <Row href="#letters" title="Welcome Letters" note="Handwritten notes left around the house" />
        <Row href="#traditions" title="Traditions" note="The bags we carry, and why" />
        <Row href="#custom-list" title="List Maker" note="Write your own list on notebook paper" />
        <Row href="https://bedtime.whitsden.com" title="Goodnight Gospel" note="Tonight’s five-minute Bible story" />
      </ul>
    </section>

    <section className="df-rule">
      <p>{MEMAW_BIG_RULE}</p>
      <a href="#memaws/rules">Memaw’s house rules</a>
    </section>
  </>
);
