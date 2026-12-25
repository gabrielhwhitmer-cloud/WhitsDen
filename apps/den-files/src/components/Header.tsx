import React, { useEffect, useRef } from 'react';
import { NavSection } from '../types';

export const NAV: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Welcome' },
  { id: 'memaws', label: 'Going to Memaw’s' },
  { id: 'letters', label: 'Letters' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'traditions', label: 'Traditions' },
  { id: 'custom-list', label: 'List Maker' },
  { id: 'ledger', label: 'Guestbook' },
];

export const Header: React.FC<{ active: NavSection }> = ({ active }) => {
  const strip = useRef<HTMLDivElement>(null);
  // Keep the current tab in view on a phone without moving the page itself.
  useEffect(() => {
    const el = strip.current;
    const tab = el?.querySelector<HTMLElement>('[aria-current]');
    if (el && tab) el.scrollLeft = tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2;
  }, [active]);
  return (
    <nav className="df-nav" aria-label="Den Files sections">
      <div ref={strip}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={n.id === active ? 'page' : undefined}>{n.label}</a>
        ))}
      </div>
    </nav>
  );
};
