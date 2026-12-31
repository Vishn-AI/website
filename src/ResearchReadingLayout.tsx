import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type Entry = { id: string; title: string };

export function ResearchReadingLayout({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    const sections = Array.from(root.current?.querySelectorAll<HTMLElement>('.rp-section') ?? []);
    const next = sections.map((section, index) => {
      const id = section.id || `paper-section-${String(index + 1).padStart(2, '0')}`;
      section.id = id;
      return { id, title: section.querySelector('h2')?.textContent?.trim() || `Section ${index + 1}` };
    });
    setEntries(next);
  }, []);

  return (
    <div className="rp-reading-layout" ref={root}>
      <nav className="rp-toc" aria-label="Contents">
        <p>IN THIS PAPER</p>
        {entries.map((entry, index) => (
          <a key={entry.id} href={`#${entry.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{entry.title}</a>
        ))}
      </nav>
      <div className="rp-body">{children}</div>
      <aside className="rp-context">
        <p>READING NOTE</p>
        <h3>Claims have boundaries.</h3>
        <p>Read the method with the result. Check the assumptions, baseline and failure cases before interpreting the conclusion.</p>
        <p>A synthetic result describes the stated simulator. A formal proposition describes what follows from its assumptions. Neither alone establishes production performance.</p>
        <a href="/policy">Research standards ↗</a>
      </aside>
    </div>
  );
}
