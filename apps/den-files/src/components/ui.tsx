import React, { useState } from 'react';
import { copyText, printText } from '../utils/export';

/** Page title used at the top of every section. */
export const PageHead: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <header className="df-head">
    <h1>{title}</h1>
    {children && <p>{children}</p>}
  </header>
);

export const Back: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a className="df-back" href={href}>← {children}</a>
);

export const Row: React.FC<{ href: string; title: string; note?: string }> = ({ href, title, note }) => (
  <li>
    <a className="df-row" href={href}>
      <span>
        <strong>{title}</strong>
        {note && <small>{note}</small>}
      </span>
      <i aria-hidden="true">›</i>
    </a>
  </li>
);

export const CopyPrint: React.FC<{ text: () => string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);
  return (
    <div className="df-actions">
      <button type="button" className="df-btn quiet" onClick={() => printText(text())}>Print</button>
      <button
        type="button"
        className="df-btn quiet"
        onClick={async () => {
          if (!(await copyText(text()))) return;
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        }}
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
};
