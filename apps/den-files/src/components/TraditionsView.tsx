import { copyText } from '../utils/export';
import React, { useState } from 'react';
import { TraditionBag, TraditionItem } from '../types';
import { 
  HeartHandshake, 
  Sparkles, 
  Share2, 
  Check, 
  BookOpen, 
  Search,
  PenTool,
  Compass,
  Heart
} from 'lucide-react';

interface TraditionsViewProps {
  bags: TraditionBag[];
  selectedBag: TraditionBag | null;
  setSelectedBag: (bag: TraditionBag | null) => void;
  onOpenListMaker: () => void;
}

export const TraditionsView: React.FC<TraditionsViewProps> = ({
  bags,
  selectedBag,
  setSelectedBag,
  onOpenListMaker,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedManifest, setCopiedManifest] = useState(false);

  const categories = [
    'All',
    'Family & Porch',
    'Kids & Little Paws',
    'Papaw’s Woodshop',
    'Backroads & Creek',
  ];

  const filteredBags = bags.filter((bag) => {
    const matchesCat = activeCategory === 'All' || bag.traditionCategory === activeCategory;
    const matchesSearch =
      bag.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bag.story.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bag.items.some((i) => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const currentBag = selectedBag || filteredBags[0] || bags[0];

  const handleCopyTradition = async (bag: TraditionBag) => {
    const text = `THE DEN FILES — FAMILY TRADITION PACKING GUIDE: ${bag.title.toUpperCase()}\n` +
      `Category: ${bag.traditionCategory} • Carrier: ${bag.carrierType}\n` +
      `Tagline: ${bag.tagline}\n\n` +
      `THE STORY & PURPOSE:\n${bag.story}\n\n` +
      `WHAT WE PACK & WHY:\n` +
      bag.items.map((it, idx) => `[ ] ${idx + 1}. ${it.name} (${it.tag})\n    Why: ${it.storyWhy}\n    Memory: "${it.memorySnippet}"`).join('\n\n') +
      `\n\nMEMAW'S ADVICE:\n${bag.memawAdvice}\n\n` +
      `Curated with love at whitsden.com`;

    if (!(await copyText(text))) return;
    setCopiedManifest(true);
    setTimeout(() => setCopiedManifest(false), 2500);
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Header */}
      <div className="bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-800 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono-code">
            <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
            <span>FAMILY PACKING & HEIRLOOM GUIDES</span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100">
            Tradition Bags & Packing Guides
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            These aren't products for sale—they are the time-honored bags and packing traditions our family carries when heading to the hills, sitting on the porch swing, or gathering around Papaw’s workbench.
          </p>

          {/* Search & Action Bar */}
          <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search bags, memories, items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-950/80 border border-stone-700 text-stone-100 placeholder:text-stone-500 text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-200"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              onClick={onOpenListMaker}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs shadow transition-all hover:scale-[1.02] shrink-0"
            >
              <PenTool className="w-4 h-4" />
              <span>Create Custom Family List</span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-600 text-stone-950 font-bold shadow-sm'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Bag Selection & Detailed Tradition Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Tradition Bags List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-stone-800">
            <span className="text-xs font-mono-code uppercase text-amber-400 font-bold tracking-wider">
              Family Bags ({filteredBags.length})
            </span>
            <span className="text-[11px] text-stone-400 font-serif-heading italic">Select to explore</span>
          </div>

          <div className="space-y-3">
            {filteredBags.map((bag) => {
              const isSelected = currentBag.id === bag.id;
              return (
                <div
                  key={bag.id}
                  onClick={() => setSelectedBag(bag)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between group overflow-hidden ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-stone-900/80 border-stone-800 hover:border-amber-700/50 hover:bg-stone-850'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-stone-950/60 text-amber-300 border border-stone-800">
                        {bag.badge || bag.traditionCategory}
                      </span>
                      <span className="text-xs text-stone-400 font-mono-code">
                        {bag.items.length} family items
                      </span>
                    </div>

                    <h3 className={`font-serif-heading font-bold text-base leading-snug transition-colors ${
                      isSelected ? 'text-amber-100' : 'text-stone-200 group-hover:text-amber-200'
                    }`}>
                      {bag.title}
                    </h3>

                    <p className="text-xs text-stone-400 line-clamp-2">
                      {bag.tagline}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-stone-800/80 flex items-center justify-between text-[11px] text-stone-400">
                    <span className="truncate max-w-[180px] font-mono-code text-[10px]">
                      👜 {bag.carrierType}
                    </span>
                    <span className="text-amber-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                      View Tradition →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Tradition Guide Display */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-code uppercase text-stone-400 font-bold">
              Tradition Guide: <span className="text-amber-300">{currentBag.title}</span>
            </span>
            <button
              onClick={() => handleCopyTradition(currentBag)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-850 hover:bg-stone-800 text-stone-300 text-xs font-medium border border-stone-700 transition-colors"
            >
              {copiedManifest ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedManifest ? 'Copied Guide!' : 'Export / Print Packing Guide'}</span>
            </button>
          </div>

          {/* Detailed Guide Card */}
          <div className="bg-stone-900/90 rounded-3xl p-6 sm:p-10 border border-stone-800 space-y-8 shadow-xl">
            {/* Header info */}
            <div className="space-y-4 pb-6 border-b border-stone-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono-code uppercase tracking-wider text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full font-bold">
                  {currentBag.traditionCategory}
                </span>

                <span className="text-xs font-mono-code text-stone-400">
                  Carrier: <strong className="text-stone-200">{currentBag.carrierType}</strong>
                </span>
              </div>

              <div>
                <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-stone-100">
                  {currentBag.title}
                </h2>
                <p className="text-amber-200 text-sm sm:text-base mt-1 font-serif-heading italic">
                  “{currentBag.tagline}”
                </p>
              </div>

              {/* Story */}
              <p className="text-sm text-stone-300 leading-relaxed bg-stone-950/60 p-4 rounded-2xl border border-stone-800">
                {currentBag.story}
              </p>

              {/* Memaw Advice */}
              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-700/40 space-y-1">
                <span className="text-[10px] font-mono-code uppercase font-bold text-amber-300 tracking-wider">
                  Memaw’s Advice:
                </span>
                <p className="font-serif-heading text-base text-amber-100 italic">
                  {currentBag.memawAdvice}
                </p>
              </div>
            </div>

            {/* Included Items with Story & Memories */}
            <div className="space-y-4">
              <h3 className="font-serif-heading text-xl font-bold text-stone-100 flex items-center gap-2">
                <span>🎒</span>
                <span>What We Pack & The Reason Why:</span>
              </h3>

              <div className="space-y-3">
                {currentBag.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-stone-950/70 border border-stone-800 space-y-2 hover:border-stone-700 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-stone-800 text-amber-300 flex items-center justify-center text-xs font-mono-code font-bold">
                          {idx + 1}
                        </span>
                        <h4 className="font-medium text-stone-100 text-sm">
                          {item.name}
                        </h4>
                      </div>

                      <span className="text-[10px] font-mono-code uppercase px-2 py-0.5 rounded bg-stone-900 text-amber-300 border border-stone-700">
                        {item.tag}
                      </span>
                    </div>

                    <p className="text-xs text-stone-300 pl-7 leading-relaxed">
                      <strong>Why we pack it:</strong> {item.storyWhy}
                    </p>

                    <p className="text-xs text-amber-400/90 pl-7 italic font-handwriting text-base">
                      “{item.memorySnippet}”
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Family Memories */}
            <div className="pt-4 border-t border-stone-800 space-y-3">
              <h4 className="text-xs font-mono-code uppercase font-bold text-stone-400">
                Memories Tied to This Tradition:
              </h4>
              <ul className="space-y-2 text-xs text-stone-300">
                {currentBag.familyMemories.map((mem, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Heart className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>{mem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
