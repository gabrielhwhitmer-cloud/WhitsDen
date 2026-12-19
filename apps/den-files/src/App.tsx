/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SiteBar from './components/SiteBar';
import React, { useState, useEffect, useRef } from 'react';
import { downloadText } from './utils/export';
import { 
  NavSection, 
  TraditionBag, 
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
function sectionFromHash(): NavSection {
  const section = window.location.hash.slice(1);
  return NAV_SECTIONS.includes(section as typeof NAV_SECTIONS[number]) ? section as NavSection : 'home';
}

export default function App() {
  const [activeSection, setSection] = useState<NavSection>(sectionFromHash);
  function setActiveSection(section: NavSection) {
    if (section === 'home') window.location.hash = 'home';
    else window.location.hash = section;
    setSection(section);
  }
  useEffect(() => {
    const onHashChange = () => setSection(sectionFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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
  const [selectedBag, setSelectedBag] = useState<TraditionBag | null>(null);

  // Welcome Letters State
  const [welcomeLetters, setWelcomeLetters] = useState<WelcomeLetter[]>(() => {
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
  const handleAddCustomLetter = (newLetter: WelcomeLetter) => {
    setWelcomeLetters([newLetter, ...welcomeLetters]);
  };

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

  const packedRatio = {
    packed: packingItems.filter((i) => i.packed).length,
    total: packingItems.length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-950 text-stone-100 font-sans selection:bg-amber-800 selection:text-white">
      {/* Top Navigation Bar */}
      <SiteBar />
      <Header
        activeSection={activeSection}
        setActiveSection={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        savedKitsCount={customLists.length}
        packedRatio={packedRatio}
        onOpenAbout={() => setAboutModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        {storageIssues.length > 0 && (
          <aside role="alert" className="mb-6 rounded-2xl border border-amber-500/50 bg-stone-900 p-4 text-sm text-amber-200">
            <strong>Local storage could not be read or saved.</strong> Some changes may be available only in this tab.
            Unreadable existing data has been left untouched.
            <button type="button" onClick={backupData} className="ml-2 underline font-bold">Download current data backup</button>
          </aside>
        )}
        {activeSection === 'home' && (
          <HeroHome
            setActiveSection={setActiveSection}
            featuredTraditions={TRADITION_BAGS}
            featuredLetter={welcomeLetters[0]}
            featuredRecipe={MEMAW_RECIPES[0]}
            memories={memories}
            recentGuestEntries={guestEntries}
            packedRatio={packedRatio}
            onSelectTradition={(bag) => {
              setSelectedBag(bag);
              setActiveSection('traditions');
            }}
          />
        )}

        {activeSection === 'memaws' && (
          <GoingToMemawsView
            packingItems={packingItems}
            onTogglePackingItem={handleTogglePackingItem}
            onAddPackingItem={handleAddPackingItem}
            onDeletePackingItem={handleDeletePackingItem}
            onResetPackingList={handleResetPackingList}
            recipes={MEMAW_RECIPES}
            memories={memories}
            onAddMemory={handleAddMemory}
          />
        )}

        {activeSection === 'letters' && (
          <WelcomeLettersView
            letters={welcomeLetters}
          />
        )}

        {activeSection === 'kitchen' && (
          <KitchenRecipesView recipes={MEMAW_RECIPES} />
        )}

        {(activeSection === 'traditions' || activeSection === 'kits') && (
          <TraditionsView
            bags={TRADITION_BAGS}
            selectedBag={selectedBag}
            setSelectedBag={setSelectedBag}
            onOpenListMaker={() => setActiveSection('custom-list')}
          />
        )}

        {(activeSection === 'custom-list' || activeSection === 'kit-builder') && (
          <HandwrittenListMaker
            savedLists={customLists}
            onSaveList={handleSaveCustomList}
          />
        )}

        {activeSection === 'journal' && (
          <JournalView articles={JOURNAL_ARTICLES} />
        )}

        {activeSection === 'ledger' && (
          <GuestbookView
            entries={guestEntries}
            onAddEntry={handleAddGuestEntry}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveSection={setActiveSection}
        onOpenAbout={() => setAboutModalOpen(true)}
      />

      {/* About & Contact Modal */}
      <AboutContactModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />
    </div>
  );
}
