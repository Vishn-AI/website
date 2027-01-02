type Publication = { type:string; area:string; title:string; abstract:string; status:string; href:string; image:string; alt:string };
const publications:Publication[]=[
 {type:'FORMAL ANALYSIS',area:'AGENCY AND CONTROL',title:'The validation-to-effect gap in delegated action',abstract:'A formal treatment of the interval between authorising an operation and its effect. It defines a decision-validity predicate, derives the guarantee available from target-side conditional commit, and establishes why observation followed by an unconditional write cannot provide the same guarantee in an asynchronous system.',status:'Formal model · confirmatory implementation pending',href:'/research/decision-validity',image:'/artwork/editorial-decision.svg',alt:'A classical stone threshold framed by bronze arches and botanical forms.'},
 {type:'CONTROLLED SIMULATION',area:'EVIDENCE AND PROVENANCE',title:'Evidence-bound decisions under delayed correction',abstract:'A controlled simulation of evidence that arrives late, conflicts with earlier records or is later corrected. It compares decision policies across false authorisation, false blocking and execution cost.',status:'Synthetic evaluation · findings limited to the declared generator',href:'/research/evidence-bound-decisions',image:'/artwork/editorial-evidence.svg',alt:'Layered archival sheets with ink marks and a copper seal.'},
 {type:'SYNTHETIC STUDY',area:'EVIDENCE AND PROVENANCE',title:'When many reports are only one source',abstract:'A synthetic study of dependence in reported evidence. It examines how copied observations inflate apparent agreement, and compares flat aggregation with provenance-aware grouping.',status:'Synthetic study · 100 seeds · 300,000 generated cases',href:'/research/correlated-evidence',image:'/artwork/editorial-sources.svg',alt:'Layered folios and branching botanical forms converging around a copper seal.'}
];
export function ResearchPublicationIndex(){
 return <div className="a27-feature-grid a27-publication-index">{publications.map(item=><article className="a27-feature-card" key={item.href}>
  <a className="a27-feature-image" href={item.href}><img src={item.image} alt={item.alt}/></a>
  <div className="a27-card-meta"><span>{item.type}</span><span>{item.area}</span></div>
  <h3><a href={item.href}>{item.title}</a></h3><p>{item.abstract}</p><div className="a27-card-status">{item.status}</div>
  <a className="a27-read-link" href={item.href}>Read the paper <span className="an-arrow-mark" aria-hidden="true"><svg viewBox="0 0 20 12"><path d="M1 6h16M11 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg></span></a>
 </article>)}</div>;
}
