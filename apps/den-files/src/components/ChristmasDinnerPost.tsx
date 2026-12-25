import React from 'react';
import { MemawRecipe } from '../types';
import { Back, PageHead, Row } from './ui';

type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string; recipes?: string[] };

const BLOCKS: Block[] = [
  { kind: 'p', text: "Some of my fondest memories of Christmas aren't of the presents beneath the tree, but of the hours spent in Memaw's kitchen." },
  { kind: 'p', text: 'Growing up, you never needed a clock to know what time it was on Christmas morning. You could tell by the smells coming from the kitchen. First came the buttery sweetness of freshly baked bread, followed by the familiar smell of onions, celery, and sage. By midday, the sweet, smoky aroma of the Christmas ham had found its way into every room of the house.' },
  { kind: 'p', text: 'Memaw had been preparing for Christmas dinner long before any of us had finished opening our presents. Her apron was dusted with flour, the countertops were covered with bowls, and there never seemed to be quite enough room in the oven. Somehow, though, everything made it to the table warm.' },
  { kind: 'p', text: 'Papaw always claimed that his job was to supervise. Memaw insisted his job was to stay out of the way. Neither was particularly good at convincing the other.' },

  { kind: 'h', text: 'A Little Bit of Everything' },
  { kind: 'p', text: "There was no mistaking the centerpiece of Memaw's Christmas table. Her cranberry-glazed ham glistened beneath a rich, ruby-red coating of brown sugar, honey, and cranberries. Papaw would carve it at the head of the table, occasionally sneaking a little piece for himself under the excuse of making sure it was good enough for everybody else." },
  { kind: 'p', text: 'And then there were the potatoes.' },
  { kind: 'p', text: "Memaw's cheesy potatoes were something special. She would peel and cube fresh potatoes, chop up an onion and a green bell pepper, and mix everything together with cheddar cheese, butter, and plenty of heavy cream. Nothing fancy, just honest ingredients baked until the potatoes were tender and the cheese was golden and bubbling around the edges." },
  { kind: 'p', text: 'I remember wondering why we needed mashed potatoes when we already had an entire dish of cheesy potatoes. Of course, nobody was willing to give up either one, so both remained on the Christmas menu.' },
  { kind: 'p', text: "My mashed potatoes have always been a little simpler. Butter, salt, cream, and potatoes. That's all they ever needed. With a generous helping of Memaw's homemade brown gravy poured over the top, there was hardly a better comfort food in the house." },

  { kind: 'h', text: 'The Dishes That Never Changed' },
  { kind: 'p', text: "Memaw's cornbread dressing was rich with butter and sage, with just enough crispness around the edges. Her green bean casserole was creamy underneath a golden blanket of crispy fried onions. There were soft, buttery dinner rolls for soaking up whatever gravy remained on your plate, and baked macaroni and cheese with those wonderful crispy corner pieces that the little ones always argued over." },
  { kind: 'p', text: 'Then came the sweet potato soufflé.' },
  { kind: 'p', text: 'Light and creamy, with hints of vanilla, cinnamon, and nutmeg, it was topped with a buttery brown sugar and pecan crust. It tasted suspiciously like dessert, but Uncle C always maintained that because it contained sweet potatoes, it was perfectly reasonable to have a second helping before the pies came out.' },
  { kind: 'p', text: 'None of us cared to argue with that logic.' },

  { kind: 'h', text: 'There Was Always Room for Pie' },
  { kind: 'p', text: 'No matter how full everyone claimed to be, Memaw knew better than to put away the dessert plates.' },
  { kind: 'p', text: 'There was her pecan pie, rich and buttery with toasted pecans; double-crust apple pie filled with warm cinnamon-spiced apples; old-fashioned chocolate pie piled high with whipped cream; and coconut cream pie with toasted coconut scattered across the top like little flakes of snow.' },
  { kind: 'p', text: 'The coffee would be poured, the children would return to their toys, and the grown-ups would settle into conversations that somehow lasted long after the sun had gone down.' },
  { kind: 'p', text: 'The dishes could wait a little longer.' },

  { kind: 'h', text: 'More Than a Christmas Dinner' },
  { kind: 'p', text: "As I've grown older, I've come to appreciate just how much love went into those meals. It wasn't simply the hours spent peeling potatoes, kneading dough, or stirring gravy. It was knowing everyone's favorite dish. It was making enough for unexpected company. It was insisting that nobody leave the house hungry, and sending them home with leftovers even when they swore they couldn't eat another bite." },
  { kind: 'p', text: 'Before we ate, Papaw would bow his head and thank the Lord for the food, for the family gathered around the table, and, above all, for the gift of His Son.' },
  { kind: 'p', text: "That was Christmas at Memaw's." },
  { kind: 'p', text: 'Now that I have little ones of my own, I hope they grow up remembering those same things. Not how perfectly the table was set or whether the rolls turned out just right, but how it felt to be surrounded by family, laughter, warmth, and love.' },
  { kind: 'p', text: 'So pull out your favorite casserole dishes, dust off the rolling pin, and make a little room in the oven.' },
  { kind: 'p', text: "From our family's kitchen to yours, here are the recipes that make Christmas dinner at Whit's Den." },
];

// Recipe groups shown after the story, and the order they appear in.
const GROUPS: { title: string; ids: string[] }[] = [
  { title: 'The Centerpiece', ids: ['rec-xmas-ham', 'rec-xmas-cranberry'] },
  { title: 'Potatoes and Gravy', ids: ['rec-xmas-cheesypotatoes', 'rec-xmas-mashed', 'rec-xmas-gravy'] },
  {
    title: 'The Dishes That Never Changed',
    ids: ['rec-xmas-dressing', 'rec-xmas-greenbeans', 'rec-xmas-rolls', 'rec-xmas-mac', 'rec-xmas-sweetpotato'],
  },
  { title: 'Always Room for Pie', ids: ['rec-xmas-pecanpie', 'rec-xmas-applepie', 'rec-xmas-chocolatepie', 'rec-xmas-coconutpie'] },
];

export const ChristmasDinnerPost: React.FC<{ recipes: MemawRecipe[] }> = ({ recipes }) => {
  const byId = new Map(recipes.map((r) => [r.id, r]));
  const groups = GROUPS.map((g) => ({
    title: g.title,
    items: g.ids.map((id) => byId.get(id)).filter((r): r is MemawRecipe => !!r),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="df-narrow">
      <Back href="#kitchen">All recipes</Back>
      <article className="df-article df-story">
        <img src="/assets/memaws-table.webp" width={1200} height={800}
          alt="Memaw's Christmas table set for dinner: a glazed ham, mashed potatoes, stuffing, green bean casserole, rolls, pies, milk and iced tea, with a fire and a lit tree behind" />
        <PageHead title="Christmas Dinner at Memaw’s">By Papa Whit</PageHead>
        <p className="df-center">
          <button type="button" className="df-btn"
            onClick={() => document.getElementById('christmas-recipes')?.scrollIntoView({ behavior: 'smooth' })}>
            Skip to the recipes
          </button>
        </p>
        {BLOCKS.map((b, i) => (b.kind === 'h' ? <h2 key={i}>{b.text}</h2> : <p key={i}>{b.text}</p>))}
      </article>
      <section id="christmas-recipes" className="df-anchor">
        {groups.map((g) => (
          <div className="df-block" key={g.title}>
            <h2>{g.title}</h2>
            <ul className="df-list">
              {g.items.map((r) => <Row key={r.id} href={`#kitchen/${r.id}`} title={r.title} note={r.subtitle} />)}
            </ul>
          </div>
        ))}
        <p className="df-signoff font-handwriting">
          May your table be full, your home be warm, and your heart be grateful.<br />Merry Christmas,<br />Papa Whit
        </p>
      </section>
    </div>
  );
};
