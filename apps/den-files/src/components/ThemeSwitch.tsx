import { useEffect, useState } from 'react';

type Choice = 'auto' | 'day' | 'dusk' | 'night';
const KEY = 'wd-theme';

function autoTheme(): 'day' | 'dusk' | 'night' {
  const n = new Date();
  const h = n.getHours() + n.getMinutes() / 60;
  const y = Math.floor((n.getTime() - new Date(n.getFullYear(), 0, 0).getTime()) / 864e5);
  const k = Math.cos((2 * Math.PI * (y - 172)) / 365);
  const sr = 6.5 - 1.3 * k;
  const ss = 18.5 + 1.5 * k;
  if (h >= sr + 1 && h < ss - 1.5) return 'day';
  if ((h >= sr - 1 && h < sr + 1) || (h >= ss - 1.5 && h < ss + 1.5)) return 'dusk';
  return 'night';
}

function stored(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'day' || v === 'dusk' || v === 'night' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

export default function ThemeSwitch() {
  const [choice, setChoice] = useState<Choice>(stored);

  useEffect(() => {
    const apply = () => document.documentElement.setAttribute('data-theme', choice === 'auto' ? autoTheme() : choice);
    apply();
    if (choice !== 'auto') return;
    const interval = window.setInterval(apply, 60000);
    document.addEventListener('visibilitychange', apply);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', apply);
    };
  }, [choice]);

  const pick = (c: Choice) => {
    try {
      if (c === 'auto') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, c);
    } catch {
      /* private mode: just apply for this visit */
    }
    setChoice(c);
  };

  return (
    <div className="wd-light text-stone-400" role="group" aria-label="Page lighting">
      <span>Light</span>
      {(['auto', 'day', 'dusk', 'night'] as Choice[]).map((c) => (
        <button key={c} type="button" aria-pressed={choice === c} onClick={() => pick(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}
