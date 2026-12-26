import { useRef } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';

export function Statement({ text, label }: { text: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = useScrollProgress(ref);
  const words = text.split(' ');
  const lit = Math.round(p * 1.25 * words.length);
  return <section className="statement">
    <div className="wrap statement-grid" ref={ref}>
      <p className="eyebrow">{label}</p>
      <p className="statement-text" aria-label={text}>
        {words.map((w, i) => <span key={i} aria-hidden="true" className={i < lit ? 'lit' : ''}>{w} </span>)}
      </p>
    </div>
  </section>;
}

export function Ticker({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return <div className="ticker" aria-label="Open research questions">
    <ul className="sr-only">{items.map(i => <li key={i}>{i}</li>)}</ul>
    <div className="ticker-track" aria-hidden="true">
      {loop.map((q, i) => <span key={i}>{q}<i>/</i></span>)}
    </div>
  </div>;
}
