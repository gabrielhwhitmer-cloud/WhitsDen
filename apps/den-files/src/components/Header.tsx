import React, { useState } from 'react';
import { NavSection } from '../types';
import { 
  HeartHandshake, 
  Mail, 
  UtensilsCrossed, 
  Compass, 
  PenTool, 
  ChevronDown, 
  X, 
  Sparkles,
  ExternalLink,
  BookHeart,
  Luggage
} from 'lucide-react';

interface HeaderProps {
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
  savedKitsCount: number;
  packedRatio: { packed: number; total: number };
  onOpenAbout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  savedKitsCount,
  packedRatio,
  onOpenAbout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavSection; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'The Den', icon: <Compass className="w-4 h-4" /> },
    { 
      id: 'memaws', 
      label: 'Going To Memaw’s', 
      icon: <HeartHandshake className="w-4 h-4" />, 
      badge: packedRatio.total > 0 ? `${packedRatio.packed}/${packedRatio.total}` : undefined 
    },
    { id: 'letters', label: 'Welcome Letters', icon: <Mail className="w-4 h-4" />, badge: '5 Notes' },
    { id: 'kitchen', label: 'Memaw’s Kitchen', icon: <UtensilsCrossed className="w-4 h-4" />, badge: 'Sweet Treats' },
    { id: 'traditions', label: 'Tradition Guides', icon: <Luggage className="w-4 h-4" /> },
    { id: 'custom-list', label: 'List Maker', icon: <PenTool className="w-4 h-4" />, badge: savedKitsCount > 0 ? `${savedKitsCount}` : undefined },
    { id: 'ledger', label: 'Scrapbook & Ledger', icon: <BookHeart className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md border-b border-amber-900/30 text-stone-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3">
          {/* Logo / Brand */}
          <div 
            id="brand-logo-button"
            onClick={() => setActiveSection('home')}
            className="flex flex-1 min-w-0 items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center text-amber-100 shadow-inner border border-amber-500/30 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-serif-heading text-xl font-bold tracking-tight text-amber-100 group-hover:text-amber-300 transition-colors">
                  The Den Files
                </span>
                <span className="text-[10px] font-mono-code uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 hidden sm:inline-block shrink-0">
                  whitsden.com
                </span>
              </div>
              <p className="text-xs text-stone-400 font-sans tracking-wide">
                Blue Ridge Backcountry • North Georgia High Country
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Den Files sections" className="order-last hidden w-full xl:flex flex-wrap items-center justify-center gap-1 border-t border-amber-900/30 pt-2">
            {navItems.map((item) => {
              const isActive = 
                activeSection === item.id || 
                (item.id === 'traditions' && activeSection === 'kits') ||
                (item.id === 'custom-list' && activeSection === 'kit-builder');

              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative flex shrink-0 items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-amber-900/60 text-amber-200 shadow-sm border border-amber-700/40'
                      : 'text-stone-300 hover:text-amber-100 hover:bg-stone-800/60'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] font-mono-code font-bold px-1.5 py-0.2 rounded-full ${
                      isActive 
                        ? 'bg-amber-400 text-stone-950' 
                        : 'bg-stone-800 text-amber-300 border border-amber-500/20'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="hidden lg:flex shrink-0 items-center gap-2">
            <button
              id="header-about-btn"
              onClick={onOpenAbout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-200/90 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-700/30 rounded-lg transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>About the Den</span>
            </button>
            <a
              href="https://www.whitsden.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-stone-400 hover:text-stone-200 transition-colors"
              title="Open whitsden.com"
            >
              <span>whitsden.com</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex xl:hidden shrink-0 items-center gap-2">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-full border border-amber-700/50 text-amber-200 hover:bg-stone-800 focus:outline-none"
              aria-label="Toggle Den Files sections menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="den-files-mobile-sections"
            >
              <span className="text-sm font-semibold tracking-wide">Sections</span>
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="den-files-mobile-sections" className="xl:hidden border-t border-amber-950/80 bg-stone-900 px-4 pt-3 pb-5 space-y-1.5 shadow-2xl">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-btn-${item.id}`}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-900/60 text-amber-200 border border-amber-700/40'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-xs font-mono-code font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
            <button
              onClick={() => {
                onOpenAbout();
                setMobileMenuOpen(false);
              }}
              className="text-xs text-amber-300 hover:underline flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>About The Den Files & Papa Whit</span>
            </button>
            <span className="text-[11px] font-mono-code text-stone-500">whitsden.com</span>
          </div>
        </div>
      )}
    </header>
  );
};
