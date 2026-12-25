import { copyText, downloadText, printText } from '../utils/export';
import React, { useState, useEffect } from 'react';
import { PackingItem, ScrapbookMemory } from '../types';
import { MEMAW_HOUSE_RULES, MEMAW_BIG_RULE } from '../data/mockData';
import confetti from 'canvas-confetti';
import { PageHead } from './ui';

const TABS = [
  { id: 'pack', label: 'Packing' },
  { id: 'rules', label: 'Rules' },
  { id: 'games', label: 'Games' },
  { id: 'album', label: 'Album' },
];

interface GoingToMemawsViewProps {
  tab?: string;
  packingItems: PackingItem[];
  onTogglePackingItem: (id: string) => void;
  onAddPackingItem: (
    text: string, 
    category: PackingItem['category'], 
    tripType?: PackingItem['tripType'], 
    forWhom?: PackingItem['forWhom'],
    tip?: string
  ) => void;
  onDeletePackingItem: (id: string) => void;
  onResetPackingList: () => void;
  memories: ScrapbookMemory[];
  onAddMemory: (memory: ScrapbookMemory) => void;
}

type PackingSectionId = 'night-before' | 'absolutes' | 'documents' | 'medicine' | 'vehicle' | 'dont-forget' | 'clothes' | 'toiletries' | 'little-ones' | 'pets' | 'food' | 'car' | 'entertainment' | 'nice-to-have' | 'leaving';

const PACKING_SECTIONS_CONFIG: { id: PackingSectionId; title: string }[] = [
  { id: 'night-before', title: 'The Night Before' },
  { id: 'absolutes', title: 'Absolute Must-Haves' },
  { id: 'documents', title: 'Money & Papers' },
  { id: 'medicine', title: 'Medicine & First Aid' },
  { id: 'vehicle', title: 'Check the Car' },
  { id: 'dont-forget', title: 'Don’t Forget' },
  { id: 'clothes', title: 'Clothes' },
  { id: 'toiletries', title: 'Toiletries' },
  { id: 'little-ones', title: 'If You Have Little Ones' },
  { id: 'pets', title: 'If You Have a Pet' },
  { id: 'food', title: 'Food & Drinks' },
  { id: 'car', title: 'In the Car' },
  { id: 'entertainment', title: 'Entertainment' },
  { id: 'nice-to-have', title: 'Nice to Have' },
  { id: 'leaving', title: 'Before You Leave the House' },
];

const WaterTowerIcon: React.FC<{ isMarked?: boolean }> = ({ isMarked }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`w-7 h-7 transition-transform ${
      isMarked ? 'stroke-[2.2]' : ''
    }`}
  >
    {/* Tank Body: Elevated cylinder/tank with dome */}
    <ellipse cx="12" cy="6" rx="5.5" ry="2.5" fill="currentColor" fillOpacity={isMarked ? '0.25' : '0.2'} />
    <path d="M6.5 6v4.5c0 1.38 2.46 2.5 5.5 2.5s5.5-1.12 5.5-2.5V6" fill="currentColor" fillOpacity={isMarked ? '0.25' : '0.2'} />
    <ellipse cx="12" cy="6" rx="5.5" ry="2.5" />
    <ellipse cx="12" cy="10.5" rx="5.5" ry="2.5" />
    {/* 4 Steel Tower Support Legs */}
    <line x1="7.5" y1="13" x2="5.5" y2="22" />
    <line x1="16.5" y1="13" x2="18.5" y2="22" />
    <line x1="10.5" y1="13" x2="9.5" y2="22" />
    <line x1="13.5" y1="13" x2="14.5" y2="22" />
    {/* Horizontal and Cross Bracing */}
    <line x1="6.8" y1="17.5" x2="17.2" y2="17.5" />
    <line x1="6.8" y1="17.5" x2="18.5" y2="22" />
    <line x1="17.2" y1="17.5" x2="5.5" y2="22" />
  </svg>
);

const AmericanFlagIcon: React.FC<{ isMarked?: boolean }> = ({ isMarked }) => (
  <svg 
    viewBox="0 0 24 24" 
    className="w-7 h-6 transition-transform drop-shadow-sm my-0.5"
  >
    {/* Flagpole */}
    <line x1="2.5" y1="2" x2="2.5" y2="22" stroke={isMarked ? "#1c1917" : "#d6d3d1"} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="2.5" cy="2" r="1.2" fill={isMarked ? "#1c1917" : "#f59e0b"} />
    
    {/* Flag Cloth with Red and White Stripes */}
    <g transform="translate(3.5, 3)">
      <rect width="18" height="12" rx="0.75" fill="#dc2626" />
      {/* 3 alternating white stripes */}
      <rect y="1.85" width="18" height="1.85" fill="#ffffff" />
      <rect y="5.54" width="18" height="1.85" fill="#ffffff" />
      <rect y="9.23" width="18" height="1.85" fill="#ffffff" />
      {/* Blue Canton Box */}
      <rect width="8" height="6.5" rx="0.5" fill="#1d4ed8" />
      {/* White Stars */}
      <circle cx="2.2" cy="2" r="0.65" fill="#ffffff" />
      <circle cx="5.8" cy="2" r="0.65" fill="#ffffff" />
      <circle cx="4" cy="3.25" r="0.65" fill="#ffffff" />
      <circle cx="2.2" cy="4.5" r="0.65" fill="#ffffff" />
      <circle cx="5.8" cy="4.5" r="0.65" fill="#ffffff" />
      {/* Crisp Outline */}
      <rect width="18" height="12" rx="0.75" fill="none" stroke={isMarked ? "#1c1917" : "#57534e"} strokeWidth="0.6" />
    </g>
  </svg>
);

interface BingoTile {
  text: string;
  icon?: string;
  isWaterTower?: boolean;
  isAmericanFlag?: boolean;
  isSpecial?: boolean;
  isFree?: boolean;
}

// 5x5 Classic Bingo Layout (25 tiles) with Free Space positioned in the exact geometric center (Index 12: Row 3, Column 3)
// Carefully balanced with ~75% common roadside finds + ~25% special backroad discoveries
const CAR_BINGO_TILES: BingoTile[] = [
  // --- ROW 1 (0 to 4) ---
  { text: 'Tractor', icon: '🚜' },
  { text: 'Water Tower', isWaterTower: true, isSpecial: true },
  { text: 'Dog in a Car', icon: '🐶' },
  { text: 'Old Wooden Barn', icon: '🛖', isSpecial: true },
  { text: 'School Bus', icon: '🚌' },

  // --- ROW 2 (5 to 9) ---
  { text: 'Cows on Hillside', icon: '🐄' },
  { text: 'American Flag', isAmericanFlag: true },
  { text: 'Motorcycle', icon: '🏍️' },
  { text: 'Hay Bales', icon: '🌾' },
  { text: 'Police or Fire Truck', icon: '🚒' },

  // --- ROW 3 (10 to 14) — FREE SPACE IN EXACT CENTER AT INDEX 12 ---
  { text: 'Roadside Peach Stand', icon: '🍑' },
  { text: 'Red Classic Pickup', icon: '🛻', isSpecial: true },
  { text: 'FREE SPACE (Memaw’s Porch)', icon: '🏡', isFree: true },
  { text: 'Horses in Pasture', icon: '🐎' },
  { text: 'Bridge over River', icon: '🌉', isSpecial: true },

  // --- ROW 4 (15 to 19) ---
  { text: 'Out-of-State Plate', icon: '🚘' },
  { text: 'Train Crossing', icon: '🚂', isSpecial: true },
  { text: 'Deer or Wild Turkeys', icon: '🦌' },
  { text: 'Camper or RV', icon: '🚐' },
  { text: 'Windmill or Grain Silo', icon: '🌾', isSpecial: true },

  // --- ROW 5 (20 to 24) ---
  { text: 'Construction Digger', icon: '🚧' },
  { text: 'Gravel Country Church', icon: '⛪', isSpecial: true },
  { text: 'Mailbox with Flag Up', icon: '📬' },
  { text: 'Big Semi Truck', icon: '🚛' },
  { text: 'Wildflower Patch', icon: '🌻' },
];

const ROAD_TRIP_QUESTIONS = [
  "What is the first thing you want to eat as soon as you walk through Memaw’s screen door?",
  "What is the funniest memory you have from previous holiday dinners?",
  "If Memaw asked you to sing a song on the front porch, what are you singing?",
  "What old family heirloom in her house do you find most fascinating?",
  "Which road trip snack is an absolute non-negotiable for this highway stretch?",
  "What advice has Memaw given you that you still think about regularly?",
];

export const GoingToMemawsView: React.FC<GoingToMemawsViewProps> = ({
  tab,
  packingItems,
  onTogglePackingItem,
  onAddPackingItem,
  onDeletePackingItem,
  onResetPackingList,
  memories,
  onAddMemory,
}) => {
  const activeTab = TABS.some((t) => t.id === tab) ? tab : 'pack';

  // Packing list state & filtering
  const [tripTypeFilter, setTripTypeFilter] = useState<'all' | 'day' | 'overnight'>('day');

  // Which checklist sections are open
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ 'absolutes': true });
  const toggleSection = (id: string) => setOpenSections((p) => (p[id] ? {} : { [id]: true }));
  const [openTips, setOpenTips] = useState<Record<string, boolean>>({});
  const [showMore, setShowMore] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const readFlag = (k: string) => { try { return localStorage.getItem(k) === '1'; } catch { return false; } };
  const saveFlag = (k: string, v: boolean) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch { /* ignore */ } };
  const [withLittleOnes, setWithLittleOnes] = useState(() => readFlag('whitsden_pack_littleones'));
  const [withPets, setWithPets] = useState(() => readFlag('whitsden_pack_pets'));
  const [hidePacked, setHidePacked] = useState(() => readFlag('whitsden_pack_hidepacked'));

  // Custom Item Form
  const [newItemText, setNewItemText] = useState('');
  const [newItemTip, setNewItemTip] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<PackingItem['category']>('dont-forget');
  const [newItemTripType, setNewItemTripType] = useState<PackingItem['tripType']>('both');
  const [newItemForWhom, setNewItemForWhom] = useState<PackingItem['forWhom']>('all');
  const [copiedChecklist, setCopiedChecklist] = useState(false);

  // Road trip game state (Index 12 is the exact center FREE SPACE in 5x5 grid)
  const [bingoState, setBingoState] = useState<Record<number, boolean>>({ 12: true });
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // Memory creation modal state
  const [memoryModalOpen, setMemoryModalOpen] = useState(false);
  const [newMemTitle, setNewMemTitle] = useState('');
  const [newMemLocation, setNewMemLocation] = useState('Memaw’s Porch');
  const [newMemCaption, setNewMemCaption] = useState('');
  const [newMemMoments, setNewMemMoments] = useState('');

  // Helper to resolve an item's canonical section
  const getItemSection = (item: PackingItem): PackingSectionId => {
    const known = PACKING_SECTIONS_CONFIG.some((s) => s.id === item.section);
    if (item.section && known) return item.section as PackingSectionId;
    if (item.category === 'overnight' || item.tripType === 'overnight') return 'clothes';
    if (item.category === 'treats' || item.category === 'keepsakes' || item.category === 'make-memaw-smile') return 'nice-to-have';
    if (item.category === 'roadtrip' || item.category === 'adventure') return 'car';
    return 'dont-forget';
  };

  // Filter items based on active criteria
  const filteredPackingItems = packingItems.filter((item) => {
    const itemSec = getItemSection(item);
    if (itemSec === 'little-ones' && !withLittleOnes) return false;
    if (itemSec === 'pets' && !withPets) return false;

    // Trip type check
    const matchTrip = 
      tripTypeFilter === 'all' || 
      item.tripType === 'both' || 
      item.tripType === tripTypeFilter;

    return matchTrip;
  });

  const packedCount = filteredPackingItems.filter((i) => i.packed).length;
  const totalCount = filteredPackingItems.length;
  const progressPercent = totalCount > 0 ? Math.round((packedCount / totalCount) * 100) : 0;

  // Celebrate on 100% packed
  useEffect(() => {
    if (progressPercent === 100 && totalCount > 0) {
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ea580c', '#d97706', '#fbbf24', '#16a34a'],
        });
      } catch {
        // ignore
      }
    }
  }, [progressPercent, totalCount]);

  const handleToggleBingo = (idx: number) => {
    const BINGO_LINES = [
      // Rows
      [0, 1, 2, 3, 4],
      [5, 6, 7, 8, 9],
      [10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19],
      [20, 21, 22, 23, 24],
      // Columns
      [0, 5, 10, 15, 20],
      [1, 6, 11, 16, 21],
      [2, 7, 12, 17, 22],
      [3, 8, 13, 18, 23],
      [4, 9, 14, 19, 24],
      // Diagonals
      [0, 6, 12, 18, 24],
      [4, 8, 12, 16, 20],
    ];

    setBingoState((prev) => {
      const nextState = {
        ...prev,
        [idx]: !prev[idx],
      };
      if (!prev[idx]) {
        const completedLine = BINGO_LINES.some((line) => line.every((cell) => nextState[cell]));
        if (completedLine) {
          try {
            confetti({
              particleCount: 75,
              spread: 65,
              origin: { y: 0.65 },
              colors: ['#ea580c', '#d97706', '#fbbf24', '#22c55e', '#38bdf8'],
            });
          } catch {}
        }
      }
      return nextState;
    });
  };

  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    onAddPackingItem(
      newItemText.trim(), 
      newItemCategory, 
      newItemTripType, 
      newItemForWhom,
      newItemTip.trim() || undefined
    );
    setNewItemText('');
    setNewItemTip('');
  };

  const getPackingListText = () => {
    const tripLabel = tripTypeFilter === 'day' ? 'DAY VISIT' : tripTypeFilter === 'overnight' ? 'OVERNIGHT SLEEPOVER' : 'COMPLETE TRIP';
    
    let text = `ROAD TRIP PACKING LIST — ${tripLabel}\n` +
      `Progress: ${packedCount}/${totalCount} Packed (${progressPercent}%)\n\n`;

    PACKING_SECTIONS_CONFIG.forEach((sec) => {
      const secItems = filteredPackingItems.filter((i) => getItemSection(i) === sec.id);
      if (secItems.length > 0) {
        text += `\n${sec.title.toUpperCase()}:\n`;
        secItems.forEach((i) => {
          text += `[${i.packed ? 'X' : ' '}] ${i.text}`;
          if (i.tip) text += ` — Tip: "${i.tip}"`;
          text += `\n`;
        });
      }
    });

    text += `\n“In this house, you are loved. Even when you make a mistake.”\nCurated with love at whitsden.com`;

    return text;
  };

  const handleCopyPackingList = async () => {
    if (!(await copyText(getPackingListText()))) return;
    setCopiedChecklist(true);
    setTimeout(() => setCopiedChecklist(false), 2500);
  };

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemTitle.trim()) return;

    const newMemory: ScrapbookMemory = {
      id: `mem-${Date.now()}`,
      title: newMemTitle.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      location: newMemLocation.trim() || 'Memaw’s House',
      caption: newMemCaption.trim() || 'Another unforgettable family moment.',
      tags: ['Family', 'Memaw', 'The Den Files'],
      imageUrl: '/assets/photos/1511632765486-a01980e01a18.webp',
      favoriteMoments: newMemMoments.split(',').map((s) => s.trim()).filter(Boolean),
    };

    onAddMemory(newMemory);
    setMemoryModalOpen(false);
    setNewMemTitle('');
    setNewMemCaption('');
    setNewMemMoments('');
  };

  return (
    <div>
      <PageHead title="Going to Memaw’s">Pack the car, mind the house rules, and keep your eyes out the window.</PageHead>
      <nav className="df-tabs" aria-label="Going to Memaw’s">
        {TABS.map((t) => (
          <a key={t.id} id={`memaw-tab-${t.id}`} href={t.id === 'pack' ? '#memaws' : `#memaws/${t.id}`} aria-current={t.id === activeTab ? 'page' : undefined}>{t.label}</a>
        ))}
      </nav>

      {activeTab === 'pack' && (
        <div className="df-narrow df-pack">
          <div className="df-seg" role="group" aria-label="Trip length">
            <button type="button" aria-pressed={tripTypeFilter === 'day'} onClick={() => setTripTypeFilter('day')}>Day trip</button>
            <button type="button" aria-pressed={tripTypeFilter === 'overnight'} onClick={() => setTripTypeFilter('overnight')}>Overnight</button>
          </div>
          <div className="df-checks">
            {[
              { label: 'Little ones are coming', on: withLittleOnes, set: (v: boolean) => { setWithLittleOnes(v); saveFlag('whitsden_pack_littleones', v); } },
              { label: 'A pet is coming', on: withPets, set: (v: boolean) => { setWithPets(v); saveFlag('whitsden_pack_pets', v); } },
              { label: 'Hide what’s packed', on: hidePacked, set: (v: boolean) => { setHidePacked(v); saveFlag('whitsden_pack_hidepacked', v); } },
            ].map((c) => (
              <label key={c.label}><input type="checkbox" checked={c.on} onChange={() => c.set(!c.on)} /> {c.label}</label>
            ))}
          </div>

          <div className="df-progress">
            <span>{packedCount} of {totalCount} packed</span>
            <progress max={totalCount || 1} value={packedCount} aria-label="Packed" />
          </div>

          <div className="df-sections">
            {PACKING_SECTIONS_CONFIG.map((sec) => {
              const secAll = filteredPackingItems.filter((i) => getItemSection(i) === sec.id);
              if (secAll.length === 0) return null;
              const secItems = hidePacked ? secAll.filter((i) => !i.packed) : secAll;
              const done = secAll.filter((i) => i.packed).length;
              const isOpen = !!openSections[sec.id];
              return (
                <section key={sec.id} id={`packing-section-${sec.id}`}>
                  <h2>
                    <button type="button" onClick={() => toggleSection(sec.id)} aria-expanded={isOpen}>
                      <span>{sec.title}</span>
                      <small>{done === secAll.length ? 'Done' : `${done}/${secAll.length}`}</small>
                    </button>
                  </h2>
                  {isOpen && (
                    <ul>
                      {secItems.length === 0 && <li className="df-dim">All packed here.</li>}
                      {secItems.map((item) => (
                        <li key={item.id} id={`packing-item-${item.id}`}>
                          <label className={item.packed ? 'done' : ''}>
                            <input type="checkbox" checked={item.packed} onChange={() => onTogglePackingItem(item.id)} />
                            <span>{item.text}</span>
                          </label>
                          {item.tip && (
                            <button type="button" className="df-link" aria-expanded={!!openTips[item.id]}
                              onClick={() => setOpenTips((p) => ({ ...p, [item.id]: !p[item.id] }))}>Tip</button>
                          )}
                          {item.isCustom && (
                            <button type="button" className="df-link" onClick={() => onDeletePackingItem(item.id)}>Remove</button>
                          )}
                          {item.tip && openTips[item.id] && <p>{item.tip}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>

          {showAddForm ? (
            <form onSubmit={handleAddNewItem} className="df-form">
              <label>Item
                <input type="text" value={newItemText} onChange={(e) => setNewItemText(e.target.value)} />
              </label>
              <label>Note (optional)
                <input type="text" value={newItemTip} onChange={(e) => setNewItemTip(e.target.value)} />
              </label>
              <label>Where it goes
                <select value={newItemCategory} onChange={(e) => setNewItemCategory(e.target.value as PackingItem['category'])}>
                  {PACKING_SECTIONS_CONFIG.filter((sec) => (sec.id !== 'little-ones' || withLittleOnes) && (sec.id !== 'pets' || withPets))
                    .map((sec) => <option key={sec.id} value={sec.id}>{sec.title}</option>)}
                </select>
              </label>
              <label>Trip
                <select value={newItemTripType} onChange={(e) => setNewItemTripType(e.target.value as PackingItem['tripType'])}>
                  <option value="both">Day and overnight</option>
                  <option value="day">Day trip only</option>
                  <option value="overnight">Overnight only</option>
                </select>
              </label>
              <button type="submit" className="df-btn">Add item</button>
            </form>
          ) : (
            <button type="button" className="df-btn quiet" onClick={() => setShowAddForm(true)}>Add your own item</button>
          )}

          <div className="df-actions">
            <button type="button" className="df-btn quiet" onClick={() => printText(getPackingListText())}>Print</button>
            <button type="button" className="df-btn quiet" onClick={handleCopyPackingList}>{copiedChecklist ? 'Copied' : 'Copy'}</button>
            <button type="button" className="df-btn quiet" onClick={() => downloadText('Road Trip Packing List.txt', getPackingListText())}>Download</button>
            <button type="button" className="df-btn quiet" onClick={() => { if (window.confirm('Clear all your checkmarks and start over?')) onResetPackingList(); }}>Start over</button>
          </div>
          <p className="df-dim df-center">Your checkmarks stay on your own phone.</p>
        </div>
      )}

      {activeTab === 'rules' && (
        <div className="df-narrow">
          <section className="df-rule top"><p>{MEMAW_BIG_RULE}</p></section>
          <ol className="df-rules">
            {MEMAW_HOUSE_RULES.map((item) => (
              <li key={item.rule}><strong>{item.rule}</strong><span>{item.subtext}</span></li>
            ))}
          </ol>
        </div>
      )}

      {activeTab === 'games' && (
        <div className="df-games">
          <section>
            <h2>Backroads car bingo</h2>
            <p className="df-dim">Tap what you spot. Five in a row wins.</p>
            <div className="df-bingo">
              {CAR_BINGO_TILES.map((tile, idx) => (
                <button key={idx} id={`bingo-tile-${idx}`} type="button" aria-pressed={!!bingoState[idx]} onClick={() => handleToggleBingo(idx)}>
                  <span aria-hidden="true">
                    {tile.isWaterTower ? <WaterTowerIcon isMarked={!!bingoState[idx]} /> : tile.isAmericanFlag ? <AmericanFlagIcon isMarked={!!bingoState[idx]} /> : tile.icon}
                  </span>
                  {tile.isFree ? 'Free: Memaw’s Porch' : tile.text}
                </button>
              ))}
            </div>
            <button type="button" className="df-btn quiet" onClick={() => setBingoState({ 12: true })}>New game</button>
          </section>
          <section>
            <h2>Car ride questions</h2>
            <p className="df-question">{ROAD_TRIP_QUESTIONS[currentQuestionIdx]}</p>
            <button type="button" className="df-btn quiet" onClick={() => setCurrentQuestionIdx((prev) => (prev + 1) % ROAD_TRIP_QUESTIONS.length)}>Next question</button>
          </section>
        </div>
      )}

      {activeTab === 'album' && (
        <div>
          <div className="df-album">
            {memories.map((mem) => (
              <figure key={mem.id}>
                <img src={mem.imageUrl} alt="" loading="lazy" />
                <figcaption>
                  <strong>{mem.title}</strong>
                  <small>{mem.location} · {mem.date}</small>
                  <p>{mem.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="df-center"><button type="button" className="df-btn quiet" onClick={() => setMemoryModalOpen(true)}>Add a memory</button></p>
          <p className="df-dim df-center">Anything you add stays on your own device.</p>
          {/* Add Memory Modal */}
          {memoryModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-sm">
              <div className="w-full max-w-lg bg-stone-900 rounded-3xl border border-amber-900/60 p-6 sm:p-8 space-y-5 shadow-2xl">
                <h3 className="font-serif-heading text-2xl font-bold text-stone-100">
                  Add a Family Memory
                </h3>

                <form onSubmit={handleCreateMemory} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Memory Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Catching Lightning Bugs with Cousins"
                      value={newMemTitle}
                      onChange={(e) => setNewMemTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Location</label>
                    <input
                      type="text"
                      placeholder="e.g. The Screened Back Porch"
                      value={newMemLocation}
                      onChange={(e) => setNewMemLocation(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Caption / Story Note</label>
                    <textarea
                      rows={2}
                      placeholder="What was the feeling or quote that made this moment special?"
                      value={newMemCaption}
                      onChange={(e) => setNewMemCaption(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Highlights (comma separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Peach cobbler seconds, Playing acoustic guitar, Watching lightning bugs"
                      value={newMemMoments}
                      onChange={(e) => setNewMemMoments(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="pt-3 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setMemoryModalOpen(false)}
                      className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold"
                    >
                      Pin to Album
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
