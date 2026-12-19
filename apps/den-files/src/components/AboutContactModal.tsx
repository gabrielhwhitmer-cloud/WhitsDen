import React, { useState } from 'react';
import { X, Mail, Send, Compass, Sparkles, Check, ExternalLink, MapPin } from 'lucide-react';

interface AboutContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutContactModal: React.FC<AboutContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Custom Kit Consultation');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 2500);
  };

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
            Stories, recipes, and workshop traditions from <strong className="text-amber-200">Whit’s Den</strong>, tucked away in the Blue Ridge backcountry of the North Georgia High Country. Founded by Papa Whit as a sanctuary for craftsmanship, curious makers, and cherished family heritage.
          </p>
        </div>

        {/* Pillars Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1">
            <span className="font-serif-heading font-bold text-amber-300 text-sm">Whit’s Kits</span>
            <p className="text-stone-400">
              Hand-selected gear rolls, EDC cases, and maker bags designed to withstand the trail and workbench.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1">
            <span className="font-serif-heading font-bold text-amber-300 text-sm">Going To Memaw’s</span>
            <p className="text-stone-400">
              Honoring slow road trips, cast-iron recipes, and timeless moments on the screened porch.
            </p>
          </div>
        </div>

        {/* Direct Contact Form */}
        <form onSubmit={handleSubmit} className="pt-4 border-t border-stone-800 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h4 className="font-serif-heading text-lg font-bold text-stone-100 flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>Send a Dispatch to Papa Whit</span>
            </h4>
            <span className="text-[11px] font-mono-code text-stone-500">whitsden.com</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-stone-300 font-medium">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-stone-300 font-medium">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-stone-300 font-medium">Subject / Inquiry</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500 font-sans"
            >
              <option value="Custom Kit Consultation">Custom Kit Consultation & Gear Build</option>
              <option value="Story & Memory Contribution">Sharing a Memaw Story or Recipe</option>
              <option value="Workshop Collaboration">Workshop & Maker Collaboration</option>
              <option value="General Greeting">General Greeting to the Den</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-stone-300 font-medium">Message</label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your note..."
              className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="pt-2 flex items-center justify-between">
            <a
              href="mailto:papawhit@whitsden.com"
              className="text-stone-400 hover:text-amber-300 text-[11px] font-mono-code flex items-center gap-1"
            >
              <span>Direct: papawhit@whitsden.com</span>
            </a>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs flex items-center gap-2 transition-all shadow"
            >
              {sent ? <Check className="w-4 h-4 text-emerald-950" /> : <Send className="w-4 h-4" />}
              <span>{sent ? 'Dispatch Dispatched!' : 'Send Message'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
