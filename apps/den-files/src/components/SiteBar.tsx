import { useState } from 'react';

const LINKS: [string, string][] = [
  ['The Denfire', '/denfire/'],
  ['Whits Kits', '/whits-kits/'],
  ['The Den Files', '/den-files/'],
  ['Goodnight Gospel', '/goodnight-gospel/'],
  ['Contact', '/contact/'],
];

export default function SiteBar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sitebar">
      <a className="sitebar-brand" href="/" aria-label="Whit’s Den home">
        <img src="/assets/logo-256.png" width="42" height="52" alt="" />
        <span>Whit’s Den</span>
      </a>
      <button
        className="sitebar-toggle"
        aria-expanded={open}
        aria-controls="sitebar-nav"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <span /><span /><span />
      </button>
      <nav id="sitebar-nav" className={`sitebar-nav${open ? ' open' : ''}`} aria-label="Whit’s Den">
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} aria-current={href === '/den-files/' ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
    </div>
  );
}
