import React from 'react';
import ThemeSwitch from './ThemeSwitch';
import { NavSection } from '../types';
import { Compass, Heart, HeartHandshake, Mail, UtensilsCrossed, PenTool, BookHeart, ExternalLink, Luggage } from 'lucide-react';

interface FooterProps {
  setActiveSection: (section: NavSection) => void;
  onOpenAbout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveSection, onOpenAbout }) => {
  return (
    <footer className="bg-stone-950 border-t border-stone-800 text-stone-400 text-xs mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-800 flex items-center justify-center text-amber-200">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-serif-heading text-lg font-bold text-stone-100">
                The Den Files
              </span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              Stories, recipes, and traditions from Whit’s Den, tucked away in the Blue Ridge backcountry of North Georgia.
            </p>
            <div className="font-mono-code text-[11px] text-amber-400">
              whitsden.com • Papa Whit
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-2">
            <h4 className="font-serif-heading font-bold text-stone-200 text-sm">Family Keepsakes</h4>
            <ul className="space-y-1.5">
              <li>
                <button
                  onClick={() => setActiveSection('home')}
                  className="hover:text-amber-300 transition-colors"
                >
                  The Den (Home)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection('memaws')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Going To Memaw’s Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection('letters')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Handwritten Welcome Letters
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection('kitchen')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Memaw’s Sweet Treats & Recipes
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Packing & Traditions */}
          <div className="space-y-2">
            <h4 className="font-serif-heading font-bold text-stone-200 text-sm">Traditions & Checklists</h4>
            <ul className="space-y-1.5">
              <li>
                <button
                  onClick={() => setActiveSection('traditions')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Tradition Packing Guides
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection('custom-list')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Handwritten List Maker
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection('ledger')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Scrapbook & Guestbook
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAbout}
                  className="hover:text-amber-300 transition-colors"
                >
                  About Papa Whit
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Memaw's Big Rule & Sign-off */}
          <div className="space-y-3">
            <h4 className="font-serif-heading font-bold text-amber-200 text-sm">Memaw’s Core Rule</h4>
            <p className="text-stone-300 text-xs italic font-serif-heading bg-stone-900 p-3.5 rounded-xl border border-stone-800">
              “In this house, you are loved. Even when you make a mistake.”
            </p>
            <p className="text-[11px] text-stone-500 font-handwriting text-lg text-amber-300/80">
              ~ Stitched with love & family memories
            </p>
          </div>
        </div>

        <div className="pb-6"><ThemeSwitch /></div>
        <p className="pb-6 text-[11px] leading-relaxed text-stone-500 max-w-3xl">
          The Den Files is a work of family fiction and fun. The people, places and stories are imagined. The recipes and tips are shared in good faith for general information and are not professional advice. Cooking, tools, fire, outdoor activities and trips carry real risks, so use your own judgment, follow food-safety and allergy precautions, supervise children, and take any activity at your own risk. See the <a href="/terms-of-use/" className="underline hover:text-amber-300">Terms of Use</a>.
        </p>
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div>
            © {new Date().getFullYear()} The Den Files (whitsden.com) • A Family Heirloom Gathering Space.
          </div>
          <div className="flex items-center gap-4 text-stone-500">
            <span>Preserving mountain stories since 1989</span>
            <a
              href="https://www.whitsden.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>Visit Official whitsden.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
