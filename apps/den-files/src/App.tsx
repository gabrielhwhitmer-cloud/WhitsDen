/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SiteBar from './components/SiteBar';
import React, { useState, useEffect } from 'react';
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

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [selectedBag, setSelectedBag] = useState<TraditionBag | null>(null);

  // Welcome Letters State
  const [welcomeLetters, setWelcomeLetters] = useState<WelcomeLetter[]>(() => {
    try {
      const saved = localStorage.getItem('whitsden_welcome_letters');
      if (!saved) return WELCOME_LETTERS;
      // Built-in letters always come fresh from the site, so edits and seasonal letters reach returning visitors.
      // Only letters a visitor wrote themselves are kept from their saved copy.
      const mine = (JSON.parse(saved) as WelcomeLetter[]).filter((l) => !BUILT_IN_LETTER_IDS.includes(l.id));
      return [...mine, ...WELCOME_LETTERS];
    } catch {
      return WELCOME_LETTERS;
    }
  });

  // Saved Custom Packing Lists
  const [customLists, setCustomLists] = useState<CustomPackingList[]>(() => {
    try {
      const saved = localStorage.getItem('whitsden_custom_lists');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Packing Items State
  const [packingItems, setPackingItems] = useState<PackingItem[]>(() => {
    try {
      const saved = localStorage.getItem('whitsden_packing_items_v5');
      if (saved) {
        const old = JSON.parse(saved) as PackingItem[];
        const packedIds = new Set(old.filter((i) => i.packed).map((i) => i.id));
        const mine = old.filter((i) => i.isCustom);
        return [...INITIAL_PACKING_ITEMS.map((i) => ({ ...i, packed: packedIds.has(i.id) })), ...mine];
      }
      return INITIAL_PACKING_ITEMS;
    } catch {
      return INITIAL_PACKING_ITEMS;
    }
  });

  // Memories State
  const [memories, setMemories] = useState<ScrapbookMemory[]>(() => {
    try {
      const saved = localStorage.getItem('whitsden_memories');
      return saved ? JSON.parse(saved) : SCRAPBOOK_MEMORIES;
    } catch {
      return SCRAPBOOK_MEMORIES;
    }
  });

  // Guestbook Entries State
  const [guestEntries, setGuestEntries] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem('whitsden_guestbook_v2');
      return saved ? JSON.parse(saved) : INITIAL_GUESTBOOK_ENTRIES;
    } catch {
      return INITIAL_GUESTBOOK_ENTRIES;
    }
  });

  // LocalStorage sync effects
  useEffect(() => {
    try {
      localStorage.setItem('whitsden_welcome_letters', JSON.stringify(welcomeLetters));
    } catch {}
  }, [welcomeLetters]);

  useEffect(() => {
    try {
      localStorage.setItem('whitsden_custom_lists', JSON.stringify(customLists));
    } catch {}
  }, [customLists]);

  useEffect(() => {
    try {
      localStorage.setItem('whitsden_packing_items_v5', JSON.stringify(packingItems));
    } catch {}
  }, [packingItems]);

  useEffect(() => {
    try {
      localStorage.setItem('whitsden_memories', JSON.stringify(memories));
    } catch {}
  }, [memories]);

  useEffect(() => {
    try {
      localStorage.setItem('whitsden_guestbook_v2', JSON.stringify(guestEntries));
    } catch {}
  }, [guestEntries]);

  // Handlers
  const handleAddCustomLetter = (newLetter: WelcomeLetter) => {
    setWelcomeLetters([newLetter, ...welcomeLetters]);
  };

  const handleSaveCustomList = (newList: CustomPackingList) => {
    setCustomLists((previous) => {
      const exists = previous.some((list) => list.id === newList.id);
      return exists
        ? previous.map((list) => list.id === newList.id ? newList : list)
        : [newList, ...previous];
    });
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
