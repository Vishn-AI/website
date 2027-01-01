import { useMemo, useState } from 'react';

type Publication = {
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
    type: 'FORMAL ANALYSIS',
    area: 'AGENCY AND CONTROL',
    title: 'The validation-to-effect gap in delegated action',
    abstract: 'A formal treatment of the interval between authorising an operation and its effect. It defines a decision-validity predicate, derives the guarantee available from target-side conditional commit, and establishes why observation followed by an unconditional write cannot provide the same guarantee in an asynchronous system.',
    status: 'Formal model · Confirmatory implementation and evaluation remain pending',
    href: '/research/decision-validity',
    image: '/artwork/decision-validity-editorial.svg',
    alt: 'A formal diagram of validation, a conditional effect boundary and independent verification.'
  },
  {
    type: 'CONTROLLED SIMULATION',
    area: 'EVIDENCE AND PROVENANCE',
    title: 'Evidence-bound decisions under delayed correction',
    abstract: 'A controlled simulation of evidence that arrives late, conflicts with earlier records or is later corrected. It compares decision policies across false authorisation, false blocking and execution cost, while making the simulator\'s authority assumptions explicit.',
    status: 'Synthetic evaluation · Results conditional on the declared generator',
    href: '/research/evidence-bound-decisions',
    image: '/artwork/evidence-revision-editorial.svg',
    alt: 'Layered evidence records with provenance, revision and a decision boundary.'
  },
  {
    type: 'SYNTHETIC STUDY',
    area: 'EVIDENCE AND PROVENANCE',
    title: 'When many reports are only one source',
    abstract: 'A synthetic study of dependence in reported evidence. It examines how copied observations inflate apparent agreement, and compares flat aggregation with provenance-aware grouping under controlled changes in shared-source dependence.',
    status: 'Synthetic study · 100 seeds · 300,000 generated cases',
    href: '/research/correlated-evidence',
    image: '/artwork/correlated-evidence-editorial.svg',
    alt: 'Evidence reports grouped by their shared upstream origins.'
  }
];
export function ResearchPublicationIndex() {
  const [query,setQuery] = useState('');
  const filtered = useMemo(() => publications.filter(item =>
    (item.title+' '+item.abstract+' '+item.area+' '+item.type).toLowerCase().includes(query.trim().toLowerCase())
  ),[query]);
  return <div className="research-publication-browser vishn-publication-browser">
    <div className="research-publication-controls research-publication-controls-clean">
      <label className="research-publication-search">Search the papers
        <input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search a question or method"/>
      </label>
      <p className="research-publication-count">{filtered.length} of 3 papers</p>
    </div>
    <div className="research-publication-list vishn-publication-list">
      {filtered.map(item=><article className="research-publication vishn-publication" key={item.href}>
        <a className="research-publication-art" href={item.href} aria-label={item.title}><img src={item.image} alt={item.alt}/></a>
        <div className="research-publication-meta"><span>{item.type}</span><span>{item.area}</span></div>
        <div className="research-publication-copy">
          <h3><a href={item.href}>{item.title}</a></h3>
          <p>{item.abstract}</p>
          <span>{item.status}</span>
          <a className="research-publication-read" href={item.href}>Read the paper <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}
      {filtered.length===0&&<p className="research-publication-empty">No papers match this search. Try another term.</p>}
    </div>
  </div>;
}
