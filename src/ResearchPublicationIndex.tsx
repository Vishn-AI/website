import { useMemo, useState } from 'react';

type Publication = {
  code: string;
  type: string;
  area: string;
  title: string;
  abstract: string;
  status: string;
  href: string;
  image: string;
  alt: string;
};

const publications: Publication[] = [
  {
    code: 'WORKING PAPER 01',
    type: 'FORMAL WORKING PAPER',
    area: 'AGENCY & CONTROL',
    title: 'Decision validity at the boundary of action',
    abstract: 'A formal model of the validation-to-effect gap in delegated software actions. The paper distinguishes validity predicates, target-side conditional commit, duplicate suppression and postcondition verification. Confirmatory concurrency experiments remain pending.',
    status: 'Formal model · Experiment pending',
    href: '/research/exp-005',
    image: '/artwork/exp-005-validity-boundary.svg',
    alt: 'Formal diagram of a decision crossing a conditional effect boundary.'
  },
  {
    code: 'RESEARCH REPORT 02',
    type: 'SYNTHETIC EXPERIMENT',
    area: 'EVIDENCE & PROVENANCE',
    title: 'Evidence-bound decisions under delayed correction',
    abstract: 'A synthetic mechanism experiment on evidence that may be corrected or superseded after a decision is formed. Its conclusions are conditional on an explicit authority register and a narrow approval predicate.',
    status: 'Synthetic evaluation · Not production evidence',
    href: '/research/exp-002',
    image: '/artwork/exp-002-evidence-bound.svg',
    alt: 'Layered evidence records with provenance and a revision boundary.'
  },
  {
    code: 'RESEARCH REPORT 03',
    type: 'SYNTHETIC MECHANISM STUDY',
    area: 'EVIDENCE & PROVENANCE',
    title: 'Correlated evidence and false independence',
    abstract: 'A controlled synthetic study of how source dependence changes the accuracy of evidence aggregation. It tests when record-level majority voting overweights copied reports and when provenance grouping discards useful independent observations.',
    status: 'Synthetic study · 100 seeds · 300,000 cases',
    href: '/research/exp-004',
    image: '/artwork/exp-004-correlated-evidence.svg',
    alt: 'A diagram of three upstream evidence groups with uneven numbers of dependent downstream records.'
  }
];

export function ResearchPublicationIndex() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('ALL');
  const filtered = useMemo(() => publications.filter(item => {
    const matchesFilter = filter === 'ALL' || item.area === filter;
    const text = (item.code + ' ' + item.title + ' ' + item.abstract + ' ' + item.area).toLowerCase();
    return matchesFilter && text.includes(query.trim().toLowerCase());
  }), [filter, query]);

  return <div className="research-publication-browser vishn-publication-browser">
    <div className="research-publication-controls">
      <div className="research-publication-filters" aria-label="Filter research by area">
        {['ALL', 'AGENCY & CONTROL', 'EVIDENCE & PROVENANCE'].map(value =>
          <button key={value} type="button" className={filter === value ? 'is-active' : ''} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>
        )}
      </div>
      <label className="research-publication-search">Search the research
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Title, topic or paper code"/>
      </label>
    </div>
    <p className="research-publication-count">{filtered.length} of 3 research papers</p>
    <div className="research-publication-list vishn-publication-list">
      {filtered.map(item => <article className="research-publication vishn-publication" key={item.code}>
        <a className="research-publication-art" href={item.href} aria-label={item.title}><img src={item.image} alt={item.alt}/></a>
        <div className="research-publication-meta"><span>{item.code}</span><span>{item.type}</span><span>{item.area}</span></div>
        <div className="research-publication-copy">
          <h3><a href={item.href}>{item.title}</a></h3>
          <p>{item.abstract}</p>
          <span>{item.status}</span>
          <a className="research-publication-read" href={item.href}>Read the paper <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}
      {filtered.length === 0 && <p className="research-publication-empty">No papers match this search. Try a broader term.</p>}
    </div>
  </div>;
}
