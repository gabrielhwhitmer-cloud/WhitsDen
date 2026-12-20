import React from 'react';
import { X, Mail, Send, Compass, Sparkles, Check, ExternalLink, MapPin } from 'lucide-react';

interface AboutContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutContactModal: React.FC<AboutContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-stone-900 rounded-3xl border border-amber-900/60 shadow-2xl p-6 sm:p-10 space-y-6">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono-code">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>ABOUT THE DEN FILES & PAPA WHIT</span>
          </div>

          <h2 className="font-serif-heading text-3xl font-bold text-stone-100">
            About The Den Files (whitsden.com)
          </h2>

          <p className="text-sm text-stone-300 leading-relaxed">
            Stories, recipes, and workshop traditions from <strong className="text-amber-200">Whit’s Den</strong>, tucked away in the Blue Ridge backcountry of the North Georgia High Country. Founded by Papa Whit as a home for the family’s stories, poems, and traditions.
          </p>
        </div>

        {/* Pillars Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1">
            <span className="font-serif-heading font-bold text-amber-300 text-sm">Whits Kits</span>
            <p className="text-stone-400">
              Bedtime adventures with the fox kits Maisie and Archie, told in short stories for the whole family.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1">
            <span className="font-serif-heading font-bold text-amber-300 text-sm">Going To Memaw’s</span>
            <p className="text-stone-400">
              Honoring slow road trips, cast-iron recipes, and timeless moments on the screened porch.
            </p>
          </div>

          <a
            href="https://bedtime.whitsden.com"
            className="sm:col-span-2 block p-3.5 rounded-2xl bg-stone-950/80 border border-amber-700/40 hover:border-amber-500/70 space-y-1 transition-colors"
          >
            <span className="font-serif-heading font-bold text-amber-300 text-sm">Goodnight Gospel</span>
            <p className="text-stone-400">
              A Bible story every night, about five minutes long, with a few verses, a question and a prayer. It is the bedtime reading the whole family shares. Tap to open tonight’s story.
            </p>
          </a>
        </div>

        {/* Contact */}
        <div className="pt-4 border-t border-stone-800 space-y-3 text-xs">
          <h4 className="font-serif-heading text-lg font-bold text-stone-100 flex items-center gap-2">
            <Mail className="w-4 h-4 text-amber-400" />
            <span>Send a Note to Papa Whit</span>
          </h4>
          <p className="text-stone-400">Questions, a story to share, or just a hello from the porch? Email is the best way to reach the den.</p>
          <div className="flex flex-wrap gap-2">
            <a
              href="mailto:papawhit@whitsden.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold"
            >
              <Send className="w-4 h-4" />
              <span>papawhit@whitsden.com</span>
            </a>
            <a
              href="https://www.whitsden.com/contact/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-700 text-stone-200 hover:border-amber-600/60"
            >
              <span>Contact page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
