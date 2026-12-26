import { useRef } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const stages = [
  { key: 'Observe', title: 'Observe what is actually there.', body: 'Records, documents and signals enter with their source and time attached. Missing information stays missing; it is not filled with a plausible guess.' },
  { key: 'Represent', title: 'Hold state that can be inspected.', body: 'Facts are stored with provenance, validity and uncertainty. When a fact changes, the earlier version remains available for audit.' },
  { key: 'Infer', title: 'Reason with explicit weights.', body: 'Conclusions are derived by stated rules or measured models, and each carries the evidence it depends on. Where exactness matters, the calculation is deterministic.' },
  { key: 'Verify', title: 'Check the result before calling it done.', body: 'An independent step recomputes outcomes and traces every output to its inputs. A recommendation is not a completed action.' },
];

export function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref, 'pin');
  const active = Math.min(stages.length - 1, Math.floor(p * stages.length));
  const nodes = [{ x: 80, y: 300 }, { x: 260, y: 120 }, { x: 440, y: 300 }, { x: 620, y: 120 }];
  const pathLen = 880;

  return <section ref={ref} className="story" aria-label="From observation to verified result">
    <div className="story-pin">
      <div className="wrap story-grid">
        <div className="story-copy">
          <p className="eyebrow">Method</p>
          <div className="story-steps">
            {stages.map((s, i) => <article key={s.key} className={i === active ? 'is-active' : ''} aria-hidden={i !== active}>
              <span className="meta">{String(i + 1).padStart(2, '0')} / {s.key}</span>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </article>)}
          </div>
          <div className="story-progress" aria-hidden="true">
            {stages.map((s, i) => <span key={s.key} className={i <= active ? 'on' : ''}>{s.key}</span>)}
          </div>
        </div>
        <div className="story-figure" aria-hidden="true">
          <svg viewBox="0 0 700 420">
            <g className="story-grid-lines">
              {Array.from({ length: 8 }, (_, i) => <line key={'v' + i} x1={i * 100} y1="0" x2={i * 100} y2="420" />)}
              {Array.from({ length: 5 }, (_, i) => <line key={'h' + i} x1="0" y1={i * 100 + 10} x2="700" y2={i * 100 + 10} />)}
            </g>
            <polyline className="story-path-bg" points={nodes.map(n => `${n.x},${n.y}`).join(' ')} />
            <polyline className="story-path" points={nodes.map(n => `${n.x},${n.y}`).join(' ')} style={{ strokeDasharray: pathLen, strokeDashoffset: pathLen * (1 - Math.min(1, p * 1.12)) }} />
            {nodes.map((n, i) => <g key={i} className={`story-node ${i <= active ? 'on' : ''} ${i === active ? 'current' : ''}`} transform={`translate(${n.x} ${n.y})`}>
              <circle r="34" className="halo" />
              <circle r="9" className="core" />
              <text y={i % 2 ? -52 : 62} textAnchor="middle">{stages[i].key.toUpperCase()}</text>
            </g>)}
          </svg>
        </div>
      </div>
    </div>
  </section>;
}
