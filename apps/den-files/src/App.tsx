/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SiteBar from './components/SiteBar';
import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { downloadText } from './utils/export';
import { 
  NavSection, 
  CustomPackingList, 
  PackingItem, 
  ScrapbookMemory, 
  GuestbookEntry, 
  WelcomeLetter 
} from './types';
import { 
  TRADITION_BAGS, 
  INITIAL_PACKING_ITEMS, 
  MEMAW_RECIPES, 
  WELCOME_LETTERS, 
  BUILT_IN_LETTER_IDS, 
  SCRAPBOOK_MEMORIES, 
  JOURNAL_ARTICLES, 
  INITIAL_GUESTBOOK_ENTRIES 
} from './data/mockData';
import { Header } from './components/Header';
import { HeroHome } from './components/HeroHome';
import { GoingToMemawsView } from './components/GoingToMemawsView';
import { WelcomeLettersView } from './components/WelcomeLettersView';
import { KitchenRecipesView } from './components/KitchenRecipesView';
import { TraditionsView } from './components/TraditionsView';
import { HandwrittenListMaker } from './components/HandwrittenListMaker';
import { JournalView } from './components/JournalView';
import { GuestbookView } from './components/GuestbookView';
import { AboutContactModal } from './components/AboutContactModal';
import { Footer } from './components/Footer';

const NAV_SECTIONS = ['home', 'memaws', 'letters', 'kitchen', 'traditions', 'custom-list', 'journal', 'ledger', 'kits', 'kit-builder'] as const;
interface Route { section: NavSection; item?: string }
// #kitchen opens the list; #kitchen/<id> opens one recipe. The Back button works because every page has its own address.
function routeFromHash(): Route {
  const [section, item] = window.location.hash.slice(1).split('/');
  if (!NAV_SECTIONS.includes(section as typeof NAV_SECTIONS[number])) return { section: 'home' };
  const alias: Record<string, NavSection> = { kits: 'traditions', 'kit-builder': 'custom-list' };
  return { section: alias[section] || (section as NavSection), item };
}

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);
  const { section: activeSection, item: openItem } = route;
  const scrollPlaces = useRef<Record<string, number>>({});
  const currentHash = useRef(window.location.hash);
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const remember = () => { if (window.location.hash === currentHash.current) scrollPlaces.current[currentHash.current] = window.scrollY; };
    const onHashChange = () => setRoute(routeFromHash());
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('scroll', remember);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);
  // Leaving one item returns to the same spot in its list; everything else starts at the top.
  useLayoutEffect(() => {
    const from = currentHash.current;
    const to = window.location.hash;
    if (from === to) return;
    currentHash.current = to;
    window.scrollTo({ top: from.startsWith(`${to}/`) ? scrollPlaces.current[to] || 0 : 0, behavior: 'instant' });
  }, [route]);

  const readFailures = useRef(new Set<string>());
  const [storageIssues, setStorageIssues] = useState<string[]>([]);
  function readArray(key: string): unknown[] | null {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return null;
      const data = JSON.parse(raw);
      if (!Array.isArray(data) || !data.every(item => item && typeof item === 'object' && typeof item.id === 'string')) {
        throw new Error('Expected an array of records');
      }
      if (key === 'whitsden_custom_lists' && !data.every(list =>
        Array.isArray(list.items) && typeof list.title === 'string' && typeof list.plannerName === 'string' &&
        typeof list.introNote === 'string' && typeof list.createdAt === 'string' &&
        ['day', 'overnight', 'weekend'].includes(list.tripLength) &&
        ['ruled', 'parchment', 'yellow-pad'].includes(list.paperStyle))) {
        throw new Error('Invalid notebook data');
      }
      return data;
    } catch {
      readFailures.current.add(key);
      return null;
    }
  }
  function persist(key: string, data: unknown): boolean {
    let success = false;
    try {
      // Never overwrite unreadable existing data with fallback defaults.
      if (readFailures.current.has(key)) throw new Error('Existing data could not be read');
      localStorage.setItem(key, JSON.stringify(data));
      success = true;
    } catch { /* show the warning below */ }
    setStorageIssues(previous => {
      const present = previous.includes(key);
      if (success && present) return previous.filter(item => item !== key);
      if (!success && !present) return [...previous, key];
      return previous;
    });
    return success;
  }
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  // Welcome Letters State
  const [welcomeLetters] = useState<WelcomeLetter[]>(() => {
    try {
      const saved = readArray('whitsden_welcome_letters');
      if (!saved) return WELCOME_LETTERS;
      // Built-in letters always come fresh from the site, so edits and seasonal letters reach returning visitors.
      // Only letters a visitor wrote themselves are kept from their saved copy.
      const mine = (saved as WelcomeLetter[]).filter((l) => !BUILT_IN_LETTER_IDS.includes(l.id));
      return [...mine, ...WELCOME_LETTERS];
    } catch {
      readFailures.current.add('whitsden_welcome_letters');
      return WELCOME_LETTERS;
    }
  });

  // Saved Custom Packing Lists
  const [customLists, setCustomLists] = useState<CustomPackingList[]>(() => {
    try {
      const saved = readArray('whitsden_custom_lists');
      return saved ? saved as CustomPackingList[] : [];
    } catch {
      return [];
    }
  });

  // Packing Items State
  const [packingItems, setPackingItems] = useState<PackingItem[]>(() => {
    try {
      const saved = readArray('whitsden_packing_items_v5');
      if (saved) {
        const old = saved as PackingItem[];
        const packedIds = new Set(old.filter((i) => i.packed).map((i) => i.id));
        const mine = old.filter((i) => i.isCustom);
        return [...INITIAL_PACKING_ITEMS.map((i) => ({ ...i, packed: packedIds.has(i.id) })), ...mine];
      }
      return INITIAL_PACKING_ITEMS;
    } catch {
      readFailures.current.add('whitsden_packing_items_v5');
      return INITIAL_PACKING_ITEMS;
    }
  });

  // Memories State
  const [memories, setMemories] = useState<ScrapbookMemory[]>(() => {
    try {
      const saved = readArray('whitsden_memories');
      return saved ? saved as ScrapbookMemory[] : SCRAPBOOK_MEMORIES;
    } catch {
      return SCRAPBOOK_MEMORIES;
    }
  });

  // Guestbook Entries State
  const [guestEntries, setGuestEntries] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = readArray('whitsden_guestbook_v2');
      return saved ? saved as GuestbookEntry[] : INITIAL_GUESTBOOK_ENTRIES;
    } catch {
      return INITIAL_GUESTBOOK_ENTRIES;
    }
  });

  // Keep local data in memory if a write fails, and expose a backup action.
  useEffect(() => { persist('whitsden_welcome_letters', welcomeLetters); }, [welcomeLetters]);
  useEffect(() => { persist('whitsden_custom_lists', customLists); }, [customLists]);
  useEffect(() => { persist('whitsden_packing_items_v5', packingItems); }, [packingItems]);
  useEffect(() => { persist('whitsden_memories', memories); }, [memories]);
  useEffect(() => { persist('whitsden_guestbook_v2', guestEntries); }, [guestEntries]);

  const backupData = () => downloadText('WhitsDen-local-backup.json',
    JSON.stringify({ welcomeLetters, customLists, packingItems, memories, guestEntries }, null, 2), 'application/json');

  // Handlers
  const handleSaveCustomList = (newList: CustomPackingList): boolean => {
    const next = customLists.some(list => list.id === newList.id)
      ? customLists.map(list => list.id === newList.id ? newList : list)
      : [newList, ...customLists];
    setCustomLists(next);
    return persist('whitsden_custom_lists', next);
  };

  const handleTogglePackingItem = (id: string) => {
    setPackingItems(
      packingItems.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item))
    );
  };

  const handleAddPackingItem = (
    text: string, 
    category: PackingItem['category'], 
    tripType: PackingItem['tripType'] = 'both', 
    forWhom: PackingItem['forWhom'] = 'all',
    tip?: string
  ) => {
    let section: PackingItem['section'] = 'dont-forget';
    const sectionIds = ['night-before', 'absolutes', 'documents', 'medicine', 'vehicle', 'dont-forget', 'clothes', 'toiletries', 'little-ones', 'pets', 'food', 'car', 'entertainment', 'nice-to-have', 'leaving'];
    if (sectionIds.includes(category)) {
      section = category as PackingItem['section'];
    }

    const newItem: PackingItem = {
      id: `custom-pack-${Date.now()}`,
      text,
      category,
      section,
      tripType,
      forWhom,
      tip,
      isKidEssential: forWhom === 'kids' || category === 'kids',
      packed: false,
      isCustom: true,
    };
    setPackingItems([...packingItems, newItem]);
  };

  const handleDeletePackingItem = (id: string) => {
    setPackingItems(packingItems.filter((i) => i.id !== id));
  };

  const handleResetPackingList = () => {
    setPackingItems((previous) => previous.map((item) => ({ ...item, packed: false })));
  };

  const handleAddMemory = (memory: ScrapbookMemory) => {
    setMemories([memory, ...memories]);
  };

  const handleAddGuestEntry = (entry: GuestbookEntry) => {
    setGuestEntries([entry, ...guestEntries]);
  };

  return (
    <div className="df-app">
      <SiteBar />
      <Header active={activeSection} />
      <main id="main" className="df-main">
        {storageIssues.length > 0 && (
          <aside role="alert" className="df-alert">
            <strong>Local storage could not be read or saved.</strong> Some changes may be available only in this tab.
            Unreadable existing data has been left untouched.{' '}
            <button type="button" onClick={backupData}>Download current data backup</button>
          </aside>
        )}
        {activeSection === 'home' && (
          <HeroHome letter={welcomeLetters[0]} hasChristmas={MEMAW_RECIPES.some((r) => r.season === 'christmas')} />
        )}
        {activeSection === 'memaws' && (
          <GoingToMemawsView
            tab={openItem}
            packingItems={packingItems}
            onTogglePackingItem={handleTogglePackingItem}
            onAddPackingItem={handleAddPackingItem}
            onDeletePackingItem={handleDeletePackingItem}
            onResetPackingList={handleResetPackingList}
            memories={memories}
            onAddMemory={handleAddMemory}
          />
        )}
        {activeSection === 'letters' && <WelcomeLettersView letters={welcomeLetters} openId={openItem} />}
        {activeSection === 'kitchen' && <KitchenRecipesView recipes={MEMAW_RECIPES} openId={openItem} />}
        {activeSection === 'traditions' && <TraditionsView bags={TRADITION_BAGS} openId={openItem} />}
        {activeSection === 'custom-list' && (
          <HandwrittenListMaker savedLists={customLists} onSaveList={handleSaveCustomList} />
        )}
        {activeSection === 'journal' && <JournalView articles={JOURNAL_ARTICLES} />}
        {activeSection === 'ledger' && <GuestbookView entries={guestEntries} onAddEntry={handleAddGuestEntry} />}
      </main>
      <Footer onOpenAbout={() => setAboutModalOpen(true)} />
      <AboutContactModal isOpen={aboutModalOpen} onClose={() => setAboutModalOpen(false)} />
    </div>
  );
}
