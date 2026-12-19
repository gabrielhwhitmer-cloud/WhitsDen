import React from 'react';
import { NavSection, TraditionBag, ScrapbookMemory, GuestbookEntry, WelcomeLetter, MemawRecipe } from '../types';
import { 
  HeartHandshake, 
  Mail, 
  UtensilsCrossed, 
  Luggage, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  Heart,
  Flame,
  PenTool,
  BookOpen
} from 'lucide-react';

interface HeroHomeProps {
  setActiveSection: (section: NavSection) => void;
  featuredTraditions: TraditionBag[];
  featuredLetter: WelcomeLetter;
  featuredRecipe: MemawRecipe;
  memories: ScrapbookMemory[];
  recentGuestEntries: GuestbookEntry[];
  packedRatio: { packed: number; total: number };
  onSelectTradition: (bag: TraditionBag) => void;
}

export const HeroHome: React.FC<HeroHomeProps> = ({
  setActiveSection,
  featuredTraditions,
  featuredLetter,
  featuredRecipe,
  memories,
  recentGuestEntries,
  packedRatio,
  onSelectTradition,
}) => {
  return (
    <div className="space-y-14 pb-16">
      {/* Hero Hearth Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-stone-900 text-stone-100 shadow-2xl border border-stone-800">
        {/* Ambient atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900/90 to-amber-950/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1600&q=80"
          alt="The Den Files Workshop & Family Hearth"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 scale-105"
        />

        <div className="relative z-20 max-w-4xl px-6 py-14 sm:px-12 sm:py-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono-code">
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>BLUE RIDGE BACKCOUNTRY • NORTH GEORGIA HIGH COUNTRY • WHITSDEN.COM</span>
          </div>

          <h1 className="font-serif-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-amber-50 leading-[1.15]">
            Where Generations Gather, Stories Live, & Recipes are Passed Down.
          </h1>

          <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed font-normal">
            Stories, recipes, and traditions from <strong className="text-amber-200 font-semibold">The Den Files</strong>, tucked away in the Blue Ridge backcountry of North Georgia. Step inside to read handwritten welcome letters from Memaw & Papaw, bake authentic mountain sweet treats, or pack your bag for the timeless front porch visit.
          </p>

          {/* Quick Action Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              id="hero-memaws-btn"
              onClick={() => setActiveSection('memaws')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-950/40 transition-all hover:scale-[1.02]"
            >
              <HeartHandshake className="w-5 h-5" />
              <span>Going To Memaw’s Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-letters-btn"
              onClick={() => setActiveSection('letters')}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700/90 text-amber-100 border border-amber-700/40 font-medium transition-all hover:scale-[1.02]"
            >
              <Mail className="w-4 h-4 text-amber-400" />
              <span>Read Welcome Letters</span>
            </button>

            <button
              id="hero-kitchen-btn"
              onClick={() => setActiveSection('kitchen')}
              className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-transparent hover:bg-stone-800/50 text-stone-300 hover:text-white border border-stone-700 text-sm font-medium transition-colors"
            >
              <UtensilsCrossed className="w-4 h-4 text-amber-400" />
              <span>Memaw’s Sweet Treats</span>
            </button>
          </div>

          {/* Hearth Status Bar */}
          <div className="pt-4 border-t border-stone-800/80 flex flex-wrap items-center gap-6 text-xs text-stone-400 font-mono-code">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-stone-300">Front Porch: Swing Oiled & Sweet Tea Cold</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-amber-400" />
              <span>The Big Rule: “In this house, you are loved.”</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
              <span>Bag Readiness: {packedRatio.packed}/{packedRatio.total} Items Checked</span>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight: Handwritten Nightstand Letter & Honey Treat Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Featured Handwritten Letter */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <h2 className="font-serif-heading text-xl font-bold text-stone-100">
                Letter on the Guest Room Nightstand
              </h2>
            </div>
            <button
              onClick={() => setActiveSection('letters')}
              className="text-xs font-mono-code text-amber-400 hover:text-amber-300 underline"
            >
              View All 5 Notes →
            </button>
          </div>

          <div
            onClick={() => setActiveSection('letters')}
            className="cursor-pointer group rounded-3xl p-6 sm:p-8 bg-[#fcf8f0] text-stone-950 border-2 border-amber-200 shadow-xl space-y-4 relative overflow-hidden transition-all hover:scale-[1.01] lined-paper-bg"
          >
            <div className="absolute right-6 top-6 w-14 h-14 rounded-xl border border-dashed border-amber-800/30 bg-amber-100/50 p-2 flex flex-col items-center justify-center text-center rotate-3">
              <span className="text-xl">🏡</span>
              <span className="text-[7px] font-mono-code font-bold text-amber-900">MEMAW</span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono-code text-amber-900 uppercase font-bold bg-amber-200/50 px-2 py-0.5 rounded-full">
                {featuredLetter.setting}
              </span>
              <h3 className="font-serif-heading text-2xl font-bold text-stone-950 pt-1">
                {featuredLetter.title}
              </h3>
              <p className="font-handwriting text-lg text-amber-900 font-semibold italic">
                From: {featuredLetter.author}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-amber-950/5 border border-amber-900/10">
              <span className="text-[10px] font-mono-code text-amber-900 uppercase tracking-wider block font-bold">
                Inscription on Envelope:
              </span>
              <p className="font-handwriting text-xl text-stone-950 font-bold italic">
                "{featuredLetter.envelopeNote}"
              </p>
            </div>

            <p className="font-handwriting text-2xl text-stone-950 leading-relaxed line-clamp-3">
              {featuredLetter.content[0]}
            </p>

            <div className="pt-2 flex items-center justify-between text-xs font-semibold text-amber-900">
              <span className="font-serif-heading italic">Click to open & read the full letter</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Right: Featured Honey Treat Recipe */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-amber-400" />
              <h2 className="font-serif-heading text-xl font-bold text-stone-100">
                Memaw’s Sweet Treat
              </h2>
            </div>
            <button
              onClick={() => setActiveSection('kitchen')}
              className="text-xs font-mono-code text-amber-400 hover:text-amber-300 underline"
            >
              All Recipes →
            </button>
          </div>

          <div
            onClick={() => setActiveSection('kitchen')}
            className="cursor-pointer group rounded-3xl p-6 sm:p-8 bg-stone-900/90 border border-stone-800 hover:border-amber-700/60 transition-all flex flex-col justify-between space-y-4 shadow-lg"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono-code px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                  🍬 Real Sweet Treat
                </span>
                <span className="text-xs text-stone-400 font-mono-code">
                  ⏱️ {featuredRecipe.cookTime}
                </span>
              </div>

              <h3 className="font-serif-heading text-2xl font-bold text-stone-100 group-hover:text-amber-200 transition-colors">
                {featuredRecipe.title}
              </h3>

              <p className="text-xs text-stone-300 leading-relaxed line-clamp-2">
                {featuredRecipe.story}
              </p>

              {/* Secret Note Callout */}
              <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-800/40 space-y-1">
                <span className="text-[10px] font-mono-code text-amber-400 font-bold uppercase">
                  Memaw’s Secret:
                </span>
                <p className="font-handwriting text-lg text-amber-200 line-clamp-2">
                  {featuredRecipe.handwrittenSecret}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-800 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:translate-x-0.5 transition-transform">
              <span>View Ingredients & Step-by-Step Pulling</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Family Pillars: Memaw's Hub, Tradition Guides, List Maker */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-serif-heading text-3xl font-bold text-stone-100">
            Family Keepsakes & Traditions
          </h2>
          <p className="text-sm text-stone-400">
            Everything you need for your family visits, Sunday dinners, and keepsakes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Going to Memaw's */}
          <div
            id="pillar-memaws"
            onClick={() => setActiveSection('memaws')}
            className="group cursor-pointer rounded-3xl bg-stone-900/50 hover:bg-stone-900 p-6 border border-stone-800 hover:border-amber-700/60 shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-900/40 border border-amber-700/40 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono-code text-amber-400 uppercase tracking-wider">Tradition 01</span>
                <h3 className="font-serif-heading text-2xl font-bold text-stone-100 group-hover:text-amber-200 transition-colors mt-1">
                  Going To Memaw’s
                </h3>
              </div>
              <p className="text-sm text-stone-400 leading-relaxed">
                Day Visit vs. Overnight Stay checklists, the 12 timeless House Rules, and screen-free road trip games for the backseat drive.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:translate-x-1 transition-transform">
              <span>Open Travel Hub</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Pillar 2: Tradition Bags & Packing Guides */}
          <div
            id="pillar-traditions"
            onClick={() => setActiveSection('traditions')}
            className="group cursor-pointer rounded-3xl bg-stone-900/50 hover:bg-stone-900 p-6 border border-stone-800 hover:border-amber-700/60 shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-900/40 border border-amber-700/40 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                <Luggage className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono-code text-amber-400 uppercase tracking-wider">Tradition 02</span>
                <h3 className="font-serif-heading text-2xl font-bold text-stone-100 group-hover:text-amber-200 transition-colors mt-1">
                  Tradition Packing Guides
                </h3>
              </div>
              <p className="text-sm text-stone-400 leading-relaxed">
                Explore heirloom bags like the Little Paws Kid's Go-Bag, the Porch Rocker Bag, and Papaw's Woodshop Whittling Roll.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:translate-x-1 transition-transform">
              <span>Browse {featuredTraditions.length} Tradition Guides</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Pillar 3: Handwritten List Maker */}
          <div
            id="pillar-list-maker"
            onClick={() => setActiveSection('custom-list')}
            className="group cursor-pointer rounded-3xl bg-stone-900/50 hover:bg-stone-900 p-6 border border-stone-800 hover:border-amber-700/60 shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-900/40 border border-amber-700/40 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                <PenTool className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono-code text-amber-400 uppercase tracking-wider">Tradition 03</span>
                <h3 className="font-serif-heading text-2xl font-bold text-stone-100 group-hover:text-amber-200 transition-colors mt-1">
                  Handwritten List Maker
                </h3>
              </div>
              <p className="text-sm text-stone-400 leading-relaxed">
                Design custom checklists on vintage lined notebook paper or yellow legal pad. Export, share, or print for the fridge.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:translate-x-1 transition-transform">
              <span>Make Your Family List</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* House Rules Banner */}
      <section className="bg-gradient-to-r from-amber-950/70 via-stone-900 to-amber-950/60 rounded-3xl p-8 sm:p-12 border border-amber-600/40 text-center space-y-4 shadow-xl">
        <span className="text-2xl">🏡</span>
        <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-amber-100">
          “In this house, you are loved. Even when you make a mistake.”
        </h2>
        <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto italic">
          The core tenet of Memaw’s house, passed down through every Whits Kit, every Goodnight Gospel bedtime story, and every front porch conversation.
        </p>
        <div className="pt-2">
          <button
            onClick={() => setActiveSection('memaws')}
            className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs transition-colors"
          >
            Read All 12 House Rules
          </button>
        </div>
      </section>
    </div>
  );
};
