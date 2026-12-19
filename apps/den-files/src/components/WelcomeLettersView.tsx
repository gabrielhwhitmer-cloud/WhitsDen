import { copyText } from '../utils/export';
import React, { useState } from 'react';
import { WelcomeLetter } from '../types';
import { 
  Mail, 
  Heart, 
  Sparkles, 
  Copy, 
  Check, 
  ChevronRight,
  BookOpen
} from 'lucide-react';

interface WelcomeLettersViewProps {
  letters: WelcomeLetter[];
}

export const WelcomeLettersView: React.FC<WelcomeLettersViewProps> = ({
  letters,
}) => {
  const [selectedLetter, setSelectedLetter] = useState<WelcomeLetter>(letters[0]);
  const [copiedNote, setCopiedNote] = useState(false);

  const handleCopyLetter = async (letter: WelcomeLetter) => {
    const text = `💌 ${letter.title.toUpperCase()}\n` +
      `By: ${letter.author} • Location: ${letter.setting}\n` +
      `Note on Envelope: "${letter.envelopeNote}"\n\n` +
      letter.content.join('\n\n') +
      (letter.postscript ? `\n\n${letter.postscript}` : '') +
      `\n\nCurated with love at whitsden.com`;

    if (!(await copyText(text))) return;
    setCopiedNote(true);
    setTimeout(() => setCopiedNote(false), 2500);
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Header */}
      <div className="bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-800 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono-code">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>HANDWRITTEN KEEPSAKES & MEMORIES</span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100">
            Welcome Letters from the Den
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            The tender handwritten notes left on the guest room nightstand, taped to the porch screen door, or tucked under an amber lamp. Read the cherished family letters kept safe in the Den archives.
          </p>
        </div>
      </div>

      {/* Main Grid: Letter Selection & Paper View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Letter Envelope Directory */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-stone-800">
            <span className="text-xs font-mono-code uppercase text-amber-400 font-bold tracking-wider">
              Notes on the Table ({letters.length})
            </span>
            <span className="text-[11px] text-stone-400 font-serif-heading italic">Click to read note</span>
          </div>

          <div className="space-y-3">
            {letters.map((letter) => {
              const isSelected = selectedLetter.id === letter.id;
              return (
                <div
                  key={letter.id}
                  onClick={() => setSelectedLetter(letter)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-stone-900/80 border-stone-800 hover:border-amber-700/50 hover:bg-stone-850'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{letter.stampIcon}</span>
                      <span className="text-[10px] font-mono-code text-amber-300 bg-stone-950/60 px-2 py-0.5 rounded-full border border-stone-800">
                        {letter.author}
                      </span>
                    </div>

                    <div>
                      <h3 className={`font-serif-heading font-bold text-base leading-snug transition-colors ${
                        isSelected ? 'text-amber-100' : 'text-stone-200 group-hover:text-amber-200'
                      }`}>
                        {letter.title}
                      </h3>
                      <p className="text-xs text-stone-400 mt-0.5 line-clamp-1">
                        {letter.setting}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-stone-800/80 flex items-center justify-between text-[11px] text-amber-400/80">
                    <span className="font-handwriting text-sm text-stone-400 italic truncate max-w-[200px]">
                      "{letter.envelopeNote}"
                    </span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-1 text-amber-400' : 'text-stone-500'}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: The Handwritten Letter Paper Display */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-code uppercase text-stone-400 font-bold">
              Reading: <span className="text-amber-300">{selectedLetter.title}</span>
            </span>
            <button
              onClick={() => handleCopyLetter(selectedLetter)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-850 hover:bg-stone-800 text-stone-300 text-xs font-medium border border-stone-700 transition-colors"
            >
              {copiedNote ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedNote ? 'Copied Letter!' : 'Copy / Print Letter'}</span>
            </button>
          </div>

          {/* Authentic Letter Paper Card */}
          <div className={`wd-paper rounded-3xl p-8 sm:p-12 border-2 shadow-2xl relative overflow-hidden transition-all ${
            selectedLetter.paperTone === 'yellow-pad'
              ? 'bg-[#fefce8] border-amber-300 text-stone-900 yellow-legal-pad-bg'
              : selectedLetter.paperTone === 'kraft'
              ? 'bg-[#f5ebd8] border-amber-700/40 text-stone-900 parchment-letter-bg'
              : 'bg-[#fcf8f0] border-amber-200/80 text-stone-900 lined-paper-bg'
          }`}>
            {/* Postal Stamp Accent */}
            <div className="absolute right-6 top-6 w-16 h-16 rounded-xl border-2 border-dashed border-amber-800/40 bg-amber-100/60 p-2 flex flex-col items-center justify-center text-center rotate-3 select-none">
              <span className="text-xl leading-none">{selectedLetter.stampIcon}</span>
              <span className="text-[8px] font-mono-code uppercase font-bold text-amber-900 mt-1">THE DEN FILES</span>
            </div>

            {/* Letter Header */}
            <div className="space-y-3 pb-6 border-b border-amber-900/20 max-w-lg">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-900/10 text-amber-900 text-xs font-mono-code">
                <span>📍 {selectedLetter.setting}</span>
              </div>
              
              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-stone-950 tracking-tight">
                {selectedLetter.title}
              </h2>

              <p className="font-handwriting text-lg sm:text-xl text-amber-900 font-semibold italic">
                From: {selectedLetter.author} • {selectedLetter.date}
              </p>
            </div>

            {/* Fox kits in the snow (Christmas Eve letter only) */}
            {selectedLetter.id === 'let-christmas-eve' && (
              <img
                src="/assets/fox-kits-snow.webp"
                width={1200}
                height={800}
                loading="lazy"
                alt="Two little fox kits playing in the snow, one in a green scarf and one in a red hat, with a cozy cabin glowing behind them"
                className="mt-5 w-full h-auto rounded-2xl border border-amber-900/20 shadow-lg"
              />
            )}

            {/* Letter Envelope Snippet */}
            <div className="my-5 p-3.5 rounded-2xl bg-amber-900/5 border border-amber-900/15 max-w-md">
              <span className="text-[10px] font-mono-code uppercase tracking-wider text-amber-800 block">
                Written on the envelope:
              </span>
              <p className="font-handwriting text-xl text-amber-950 font-bold italic mt-0.5">
                "{selectedLetter.envelopeNote}"
              </p>
            </div>

            {/* Handwritten Body Paragraphs */}
            <div className="space-y-4 pt-2 text-stone-900 text-base sm:text-lg leading-relaxed">
              {selectedLetter.content.map((paragraph, idx) => (
                <p key={idx} className="font-handwriting text-xl sm:text-2xl text-stone-950 leading-relaxed">
                  {paragraph.split('Goodnight Gospel').map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <a
                          href="https://bedtime.whitsden.com"
                          className="underline decoration-2 underline-offset-4 decoration-amber-700 font-bold"
                          title="Open tonight’s Goodnight Gospel"
                        >
                          Goodnight Gospel
                        </a>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              ))}
            </div>

            {/* Postscript */}
            {selectedLetter.postscript && (
              <div className="mt-8 pt-6 border-t border-amber-900/20">
                <p className="font-handwriting text-xl sm:text-2xl text-amber-950 font-bold italic">
                  {selectedLetter.postscript}
                </p>
              </div>
            )}

            {/* Stockings by the hearth (Christmas Eve letter only) */}
            {selectedLetter.id === 'let-christmas-eve' && (
              <img
                src="/assets/stockings-hearth.webp"
                width={1200}
                height={800}
                loading="lazy"
                alt="Six knitted stockings hung on a stone fireplace mantel, with a warm fire, wrapped gifts, cookies and milk, and a quilt on the rocking chair"
                className="mt-8 w-full h-auto rounded-2xl border border-amber-900/20 shadow-lg"
              />
            )}

            {/* Sign-off & Wax seal stamp */}
            <div className="mt-10 pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-900 font-serif-heading text-sm italic">
                <Heart className="w-4 h-4 fill-amber-700 text-amber-700" />
                <span>With all our love, always.</span>
              </div>

              <div className="text-[11px] font-mono-code text-amber-950/60 font-semibold">
                whitsden.com • Family Archives
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
