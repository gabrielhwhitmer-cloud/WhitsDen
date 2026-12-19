import React, { useState } from 'react';
import { GuestbookEntry } from '../types';
import confetti from 'canvas-confetti';
import { 
  Compass, 
  Send, 
  MapPin, 
  Calendar, 
  Heart, 
  Hammer, 
  Home, 
  Coffee, 
  Trees, 
  Sparkles,
  Check
} from 'lucide-react';

interface GuestbookViewProps {
  entries: GuestbookEntry[];
  onAddEntry: (entry: GuestbookEntry) => void;
}

const STAMP_CONFIG: Record<GuestbookEntry['stamp'], { label: string; icon: React.ReactNode; color: string }> = {
  cabin: { label: 'Cabin Sanctuary', icon: <Home className="w-4 h-4" />, color: 'text-amber-400 border-amber-500/40 bg-amber-950/40' },
  compass: { label: 'Trail Wayfinder', icon: <Compass className="w-4 h-4" />, color: 'text-sky-400 border-sky-500/40 bg-sky-950/40' },
  hammer: { label: 'Maker Craft', icon: <Hammer className="w-4 h-4" />, color: 'text-orange-400 border-orange-500/40 bg-orange-950/40' },
  heart: { label: 'Memaw’s Love', icon: <Heart className="w-4 h-4" />, color: 'text-rose-400 border-rose-500/40 bg-rose-950/40' },
  honey: { label: 'Wildflower Honey', icon: <Sparkles className="w-4 h-4" />, color: 'text-amber-300 border-amber-400/40 bg-amber-950/40' },
  pie: { label: 'Blackberry Cobbler', icon: <Coffee className="w-4 h-4" />, color: 'text-purple-400 border-purple-500/40 bg-purple-950/40' },
  mug: { label: 'Campfire Brew', icon: <Coffee className="w-4 h-4" />, color: 'text-yellow-400 border-yellow-500/40 bg-yellow-950/40' },
  tree: { label: 'Blue Ridge Pine', icon: <Trees className="w-4 h-4" />, color: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40' },
};

export const GuestbookView: React.FC<GuestbookViewProps> = ({ entries, onAddEntry }) => {
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [stamp, setStamp] = useState<GuestbookEntry['stamp']>('cabin');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      author: author.trim(),
      location: location.trim() || 'Everywhere & Anywhere',
      message: message.trim(),
      stamp: stamp,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    onAddEntry(newEntry);
    setSubmitted(true);
    setAuthor('');
    setLocation('');
    setMessage('');

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {}

    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-800 relative overflow-hidden shadow-lg">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono-code">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>THE DEN VISITOR REGISTRY</span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-100">
            Visitor Ledger & Guestbook
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Leave a note in the ledger at whitsden.com. Share a memory from your latest road trip, a project you built, or a hello to Papa Whit and Memaw.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Sign the Ledger Form */}
        <div className="lg:col-span-5 space-y-6">
          <form
            onSubmit={handleSubmit}
            className="bg-stone-900/80 rounded-3xl p-6 sm:p-7 border border-amber-900/40 space-y-4 shadow-md"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="font-serif-heading text-xl font-bold text-stone-100">
                Sign the Ledger
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-stone-300 font-medium">Your Name / Call Sign</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Walker & Claire"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-stone-300 font-medium">Hometown / Trailhead Location</label>
                <input
                  type="text"
                  placeholder="e.g. Chattanooga, TN"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-xs focus:border-amber-500 focus:outline-none"
                />
              </div>

              {/* Stamp Selection */}
              <div className="space-y-1.5">
                <label className="text-stone-300 font-medium">Choose Your Den Wax Stamp</label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(STAMP_CONFIG) as (keyof typeof STAMP_CONFIG)[]).map((key) => {
                    const cfg = STAMP_CONFIG[key];
                    const isSelected = stamp === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setStamp(key)}
                        className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                          isSelected
                            ? 'bg-amber-950/60 border-amber-400 text-amber-200 scale-95 shadow-sm'
                            : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {cfg.icon}
                        <span className="text-[10px] leading-none">{cfg.label.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-stone-300 font-medium">Your Message / Dispatch</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Share a thought, project update, or greeting..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-xs focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              id="submit-ledger-btn"
              className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow"
            >
              {submitted ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              <span>{submitted ? 'Inscribed in Ledger!' : 'Inscribe in Ledger'}</span>
            </button>
          </form>
        </div>

        {/* Right: The Ledger Wall */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono-code uppercase text-stone-400">
              Registered Entries ({entries.length}):
            </h3>
          </div>
          <p className="text-xs text-stone-500">Entries are kept on this device only. Nobody else will see them.</p>
          {entries.length === 0 && (
            <div className="p-6 rounded-2xl border border-dashed border-stone-700 text-sm text-stone-400">
              The ledger is empty. Be the first to leave a note.
            </div>
          )}

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
            {entries.map((entry) => {
              const stampCfg = STAMP_CONFIG[entry.stamp] || STAMP_CONFIG.cabin;
              return (
                <div
                  key={entry.id}
                  className="p-5 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-3 shadow-sm hover:border-amber-800/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl border ${stampCfg.color}`}>
                        {stampCfg.icon}
                      </div>
                      <div>
                        <div className="font-serif-heading font-bold text-stone-100 text-base">
                          {entry.author}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-stone-400 font-mono-code">
                          <MapPin className="w-3 h-3 text-amber-400" />
                          <span>{entry.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-stone-500 font-mono-code">
                      <Calendar className="w-3 h-3" />
                      <span>{entry.date}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed italic">
                    "{entry.message}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
