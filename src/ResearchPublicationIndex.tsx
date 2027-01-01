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
    title: 'Decision validity at the boundary of action',
    abstract: 'A formal account of the interval between validating an operation and its external effect. It defines a decision-validity contract, proves the limits of observation-only revalidation and separates conditional commit from deduplication and outcome verification.',
    status: 'Formal model · Confirmatory implementation and evaluation remain pending',
    href: '/research/exp-005',
    image: '/artwork/exp-005-validity-boundary.svg',
    alt: 'A formal diagram of validation, a conditional effect boundary and independent verification.'
  },
  {
    type: 'CONTROLLED SIMULATION',
    area: 'EVIDENCE AND PROVENANCE',
    title: 'Evidence-bound decisions under delayed correction',
    abstract: 'A controlled simulation of decisions whose supporting records may arrive late, be corrected or be superseded. It measures false authorisation alongside false blocking and execution cost.',
    status: 'Synthetic evaluation · Results conditional on the declared generator',
    href: '/research/exp-002',
    image: '/artwork/exp-002-evidence-bound.svg',
    alt: 'Layered evidence records with provenance, revision and a decision boundary.'
  },
  {
    type: 'SYNTHETIC STUDY',
    area: 'EVIDENCE AND PROVENANCE',
    title: 'Correlated evidence and false independence',
    abstract: 'A study of how shared upstream origins change the meaning of repeated reports. It compares flat voting, provenance-grouped aggregation and highest-authority selection as within-group copying increases.',
    status: 'Synthetic study · 100 seeds · 300,000 generated cases',
    href: '/research/exp-004',
    image: '/artwork/exp-004-correlated-evidence.svg',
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
