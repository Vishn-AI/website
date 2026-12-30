import { useMemo, useState } from 'react';

type Publication = {
  id: string; date: string; type: string; category: 'Paper' | 'Experiment' | 'Engineering';
  title: string; summary: string; status: string; href: string; image: string; alt: string;
};

const publications: Publication[] = [
  {
    id: 'EXP-005', date: '2026-12-28', type: 'Working paper', category: 'Paper',
    title: 'The validation-to-effect gap in agentic operations',
    summary: 'A formal treatment of the interval between final validation and an external effect, with a proposed falsifiable evaluation and an explicit novelty boundary.',
    status: 'G0 · Formalisation; no confirmatory result',
    href: '/research/exp-005', image: '/artwork/validation-to-effect-gap.svg',
    alt: 'Conceptual timeline of validation, an intervening change and an external effect.'
  },
  {
    id: 'VISHN-R001', date: '2026-12-30', type: 'Benchmark note', category: 'Experiment',
    title: 'Temporal outcome verification under incomplete evidence',
    summary: 'A synthetic benchmark for five completion policies, with separate measures for incorrect closure, false non-closure, verification latency and computational cost.',
    status: 'Implemented benchmark · no policy winner claimed',
    href: '/research/r001', image: '/artwork/r001-evidence-timeline.svg',
    alt: 'Evidence obligations arriving over simulated time before a closure decision.'
  },
  {
    id: 'COMP-001', date: '2026-12-30', type: 'Experiment report', category: 'Experiment',
    title: 'Compositional program induction in a finite transformation language',
    summary: 'A bounded test of whether labelled demonstrations can identify hidden primitive transformations that compose on unseen programs and inputs.',
    status: 'Implemented · reproducible results pending publication',
    href: '/research/comp-001', image: '/artwork/comp-001-composition.svg',
    alt: 'Four stages from labelled demonstrations to primitive identification, composition and held-out testing.'
  },
  {
    id: 'RESEARCH NOTE 002', date: '2026-12-30', type: 'Engineering research note', category: 'Engineering',
    title: 'Evidence-gated evolution of operational decision policies',
    summary: 'A bounded prototype separates verified feedback, candidate search, holdout evaluation and authorised policy promotion.',
    status: 'Prototype · not a validated improvement',
    href: '/research/evidence-gated-evolution', image: '/artwork/evolution-gate.svg',
    alt: 'Verified outcomes feed bounded candidate search, holdout evaluation and separate human authorisation.'
  }
];

const filters = ['All', 'Paper', 'Experiment', 'Engineering'] as const;
type Filter = typeof filters[number];

export function ResearchPublicationIndex() {
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');
  const visible = useMemo(() => publications
    .filter(item => filter === 'All' || item.category === filter)
    .filter(item => [item.id, item.title, item.summary, item.type].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id)), [filter, query]);

  return <div className="research-publication-browser">
    <div className="research-publication-controls">
      <div className="research-publication-filters" role="group" aria-label="Filter publications by type">
        {filters.map(value => <button key={value} type="button" aria-pressed={filter === value} className={filter === value ? 'is-active' : ''} onClick={() => setFilter(value)}>{value === 'All' ? 'All work' : value === 'Paper' ? 'Working papers' : value === 'Experiment' ? 'Experiments' : 'Engineering notes'}</button>)}
      </div>
      <label className="research-publication-search">
        <span>Search research</span>
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Title, project or topic" />
      </label>
    </div>
    <p className="research-publication-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'publication' : 'publications'} · newest first</p>
    {visible.length ? <div className="research-publication-list">
      {visible.map(item => <article className="research-publication" key={item.id}>
        <a className="research-publication-art" href={item.href}><img src={item.image} alt={item.alt} loading="lazy"/></a>
        <div className="research-publication-meta">
          <time dateTime={item.date}>{new Date(item.date + 'T12:00:00Z').toLocaleDateString('en-GB', {day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).toUpperCase()}</time>
          <span>{item.type.toUpperCase()}</span>
          <span>{item.id}</span>
        </div>
        <div className="research-publication-copy">
          <h3><a href={item.href}>{item.title}</a></h3>
          <p>{item.summary}</p>
          <span>{item.status}</span>
          <a className="research-publication-read" href={item.href}>Read the research <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}
    </div> : <p className="research-publication-empty">No publications match that search. Try another term or select “All work”.</p>}
  </div>;
}
