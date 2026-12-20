import { copyText } from '../utils/export';
import React, { useState } from 'react';
import { MemawRecipe } from '../types';
import { ChristmasDinnerPost } from './ChristmasDinnerPost';
import { 
  UtensilsCrossed, 
  Clock, 
  Users, 
  Sparkles, 
  Flame, 
  Share2, 
  Check, 
  Heart, 
  BookOpen,
  Printer
} from 'lucide-react';

interface KitchenRecipesViewProps {
  recipes: MemawRecipe[];
}

export const KitchenRecipesView: React.FC<KitchenRecipesViewProps> = ({ recipes }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<MemawRecipe>(recipes[0]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [copiedRecipe, setCopiedRecipe] = useState(false);

  const categories = [
    'All',
    'Sweet Treats & Candy',
    'Heirloom Baking',
    'Sunday Dinner',
    'Porch Refreshments',
  ];

  const filteredRecipes = recipes.filter((r) => {
    if (activeCategory === 'All') return true;
    return r.category === activeCategory;
  });

  const handleCopyRecipe = async (recipe: MemawRecipe) => {
    const text = `MEMAW'S KITCHEN HEIRLOOM RECIPE: ${recipe.title.toUpperCase()}\n` +
      `Category: ${recipe.category} • Prep: ${recipe.prepTime} • Cook: ${recipe.cookTime} • ${recipe.yieldText || `Serves: ${recipe.servings}`}\n\n` +
      `THE STORY:\n${recipe.story}\n\n` +
      `MEMAW'S HANDWRITTEN SECRET:\n${recipe.handwrittenSecret}\n\n` +
      `INGREDIENTS:\n` +
      recipe.ingredients.map((ing) => `• ${ing.amount} ${ing.unit || ''} ${ing.item} ${ing.note ? `(${ing.note})` : ''}`).join('\n') +
      `\n\nINSTRUCTIONS:\n` +
      recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n') +
      `\n\nHEIRLOOM TIPS:\n` +
      recipe.tips.map((t) => `• ${t}`).join('\n') +
      `\n\nPassed down with love at whitsden.com`;

    if (!(await copyText(text))) return;
    setCopiedRecipe(true);
    setTimeout(() => setCopiedRecipe(false), 2500);
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Header Banner */}
      <div className="bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-800 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono-code">
            <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
            <span>MEMAW’S KITCHEN & SWEET TREATS</span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100">
            Real Family Recipes & Sweets
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            No shortcuts, no mystery ingredients—just authentic Southern mountain cooking passed down across four generations. Complete with step-by-step pulling instructions for old-fashioned taffy, peanut brittle, blackberry skillet cobblers, and tall, flaky buttermilk biscuits.
          </p>

          {/* Memaw's Christmas table (shown in December only, by seasonal.js) */}
          <img
            src="/assets/memaws-table.webp"
            width={1200}
            height={800}
            loading="lazy"
            alt="Memaw's Christmas table set for dinner: a glazed ham, mashed potatoes, stuffing, green bean casserole, rolls, pies, milk and iced tea, with a fire and a lit tree behind"
            className="wd-xmas-only hidden w-full h-auto rounded-2xl border border-stone-700 shadow-lg"
          />

          {/* Category Filter Bar */}
          <div className="pt-3 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-600 text-stone-950 font-bold shadow-sm'
                    : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {cat === 'Sweet Treats & Candy' ? '🍬 ' + cat : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Christmas dinner story with a skip-to-recipes button (December only: needs the Christmas recipes) */}
      <ChristmasDinnerPost
        recipes={recipes}
        onPickRecipe={(r) => {
          setActiveCategory('All');
          setSelectedRecipe(r);
        }}
      />

      {/* Main Grid: Recipe Selection & Detailed Recipe Card */}
      <div id="recipe-index" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
        {/* Left Column: Recipe Selection Cards */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-stone-800">
            <span className="text-xs font-mono-code uppercase text-amber-400 font-bold tracking-wider">
              Recipe Index ({filteredRecipes.length})
            </span>
            <span className="text-[11px] text-stone-400 font-serif-heading italic">Select to view</span>
          </div>

          <div className="space-y-3">
            {filteredRecipes.map((recipe) => {
              const isSelected = selectedRecipe.id === recipe.id;
              return (
                <div
                  key={recipe.id}
                  onClick={() => setSelectedRecipe(recipe)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-stone-900/80 border-stone-800 hover:border-amber-700/50 hover:bg-stone-850'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      {recipe.isHoneyTreat ? (
                        <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold flex items-center gap-1">
                          <span>🍯</span>
                          <span>Sweet Treat</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono-code text-stone-400 uppercase">
                          {recipe.category}
                        </span>
                      )}
                      <span className="text-xs text-stone-400 font-mono-code">
                        ⏱️ {recipe.cookTime}
                      </span>
                    </div>

                    <h3 className={`font-serif-heading font-bold text-base leading-snug transition-colors ${
                      isSelected ? 'text-amber-100' : 'text-stone-200 group-hover:text-amber-200'
                    }`}>
                      {recipe.title}
                    </h3>

                    {recipe.subtitle && (
                      <p className="text-xs text-stone-400 line-clamp-1">
                        {recipe.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-stone-800/80 flex items-center justify-between text-[11px] text-stone-400">
                    <span>{recipe.ingredients.length} ingredients</span>
                    <span className="text-amber-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                      Read Recipe →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: The Heirloom Recipe Card */}
        <div id="recipe-card" className="lg:col-span-8 space-y-6 scroll-mt-24">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono-code uppercase text-amber-400 font-bold tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Heirloom Recipe Card</span>
              </span>
            </div>

            <button
              onClick={() => handleCopyRecipe(selectedRecipe)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-850 hover:bg-stone-800 text-stone-300 text-xs font-medium border border-stone-700 transition-colors shadow-sm"
            >
              {copiedRecipe ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedRecipe ? 'Copied Recipe!' : 'Export / Print Recipe'}</span>
            </button>
          </div>

          {/* Full Recipe Card */}
          <div className="bg-[#fcf8f0] text-stone-950 rounded-3xl p-6 sm:p-10 border-2 border-amber-200 shadow-xl space-y-8 relative overflow-hidden">
            {/* Header & Badges */}
            <div className="space-y-4 pb-6 border-b border-amber-900/20">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono-code uppercase tracking-wider text-amber-900 bg-amber-200/60 px-3 py-1 rounded-full font-bold">
                  {selectedRecipe.category}
                </span>

                <div className="flex items-center gap-4 text-xs font-mono-code text-stone-700">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-800" />
                    <span>Prep: {selectedRecipe.prepTime}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-800" />
                    <span>Cook: {selectedRecipe.cookTime}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-amber-800" />
                    <span>{selectedRecipe.yieldText || `Serves: ${selectedRecipe.servings}`}</span>
                  </span>
                </div>
              </div>

              <div>
                <h2 className="font-serif-heading text-2xl sm:text-4xl font-bold text-stone-950">
                  {selectedRecipe.title}
                </h2>
                {selectedRecipe.subtitle && (
                  <p className="text-stone-700 text-sm sm:text-base mt-1 italic font-serif-heading">
                    {selectedRecipe.subtitle}
                  </p>
                )}
              </div>

              {/* Story behind the recipe */}
              <p className="text-sm text-stone-800 leading-relaxed bg-amber-100/50 p-4 rounded-2xl border border-amber-300/40 italic font-serif-heading">
                “{selectedRecipe.story}”
              </p>

              {/* Memaw's Handwritten Kitchen Secret */}
              <div className="p-4 rounded-2xl bg-amber-950/10 border-l-4 border-amber-700 space-y-1">
                <span className="text-[10px] font-mono-code uppercase font-bold text-amber-900 tracking-wider flex items-center gap-1">
                  <span>💡</span>
                  <span>Memaw’s Handwritten Kitchen Secret:</span>
                </span>
                <p className="font-handwriting text-xl sm:text-2xl text-amber-950 font-bold">
                  {selectedRecipe.handwrittenSecret}
                </p>
              </div>
            </div>

            {/* Ingredients & Measurements */}
            <div className="space-y-4">
              <h3 className="font-serif-heading text-xl font-bold text-stone-950 flex items-center gap-2">
                <span>🧂</span>
                <span>Ingredients & Exact Measurements:</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedRecipe.ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-2.5 text-sm"
                  >
                    <span className="text-amber-800 font-bold font-mono-code text-xs mt-0.5">
                      ✓
                    </span>
                    <div>
                      <span className="font-bold text-stone-950">
                        {ing.amount} {ing.unit || ''}
                      </span>{' '}
                      <span className="text-stone-800 font-medium">{ing.item}</span>
                      {ing.note && (
                        <span className="block text-xs text-amber-900/80 font-handwriting text-base font-semibold mt-0.5">
                          * {ing.note}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="space-y-4 pt-4 border-t border-amber-900/20">
              <h3 className="font-serif-heading text-xl font-bold text-stone-950 flex items-center gap-2">
                <span>🍳</span>
                <span>Step-by-Step Kitchen Instructions:</span>
              </h3>

              <ol className="space-y-4">
                {selectedRecipe.instructions.map((step, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-2xl bg-amber-100/40 border border-amber-300/40 flex gap-4 text-sm sm:text-base leading-relaxed text-stone-900"
                  >
                    <span className="w-7 h-7 rounded-full bg-amber-700 text-amber-50 flex items-center justify-center font-bold text-xs shrink-0 font-mono-code">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <p>{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Memaw's Tips */}
            <div className="pt-4 border-t border-amber-900/20 space-y-2">
              <h4 className="text-xs font-mono-code uppercase font-bold text-amber-900">
                Memaw’s Extra Notes & Preservation Tips:
              </h4>
              <ul className="space-y-1.5 text-xs text-stone-700">
                {selectedRecipe.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-700">•</span>
                    <span>{tip}</span>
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
