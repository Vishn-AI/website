const papers = [
 {kind:'FORMAL ANALYSIS',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal model of the conditions that must remain true when an operation takes effect, not only when it is approved.',href:'/research/decision-validity',image:'/artwork/decision-validity-editorial.svg',alt:'A technical illustration of decision validity and the effect boundary.'},
 {kind:'CONTROLLED STUDY',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A controlled study of how late-arriving corrections change the evidence supporting an operational decision.',href:'/research/evidence-bound-decisions',image:'/artwork/evidence-revision-editorial.svg',alt:'An original illustration of evidence provenance and revision.'},
 {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'An investigation of how shared origins change the evidential weight of apparently separate reports.',href:'/research/correlated-evidence',image:'/artwork/correlated-evidence-editorial.svg',alt:'An original illustration of source dependence.'}
];
export function ResearchIndexEditorial() {
 return <div className="v-research-editorial">
  <header className="ve-research-hero"><h1 className="ve-research-truth">We study the mechanisms behind intelligent behaviour.</h1><p className="ve-research-introduction">Our research examines how systems construct representations, reason from incomplete evidence and preserve the validity of decisions as conditions change. We combine formal analysis, computational models and controlled experiments. Each publication states what its method can—and cannot—establish.</p></header>
  <section className="ve-research-areas"><p className="ve-kicker">RESEARCH AREAS</p><div className="ve-research-area-list">
   <a href="#publications"><span>01</span><strong>Representation and reasoning</strong><span>Models of state, inference and decision</span></a>
   <a href="#publications"><span>02</span><strong>Evidence and memory</strong><span>Provenance, revision and retained knowledge</span></a>
   <a href="#publications"><span>03</span><strong>Learning and adaptation</strong><span>Acquiring methods and testing transfer</span></a>
   <a href="#publications"><span>04</span><strong>Agency and control</strong><span>Planning, execution and verification</span></a>
  </div></section>
  <section className="ve-publications" id="publications"><div className="ve-publications-heading"><div><p className="ve-kicker">PUBLICATIONS</p><h2>Selected research</h2></div><p>Three current papers. Each is a complete research article, with its question, method, evidence, limitations and next steps.</p></div>
   <div className="ve-publication-list">{papers.map((paper,index)=><article className="ve-publication" key={paper.href}><a className="ve-publication-art" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy"/></a><div className="ve-publication-copy"><div className="ve-publication-meta"><span>{paper.kind}</span><time>{paper.date}</time></div><h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.summary}</p><a className="ve-card-link" href={paper.href}>Read the paper <span aria-hidden="true">↗</span></a></div><span className="ve-publication-number">0{index+1}</span></article>)}</div>
  </section>
  <section className="ve-research-method"><p className="ve-kicker">RESEARCH STANDARD</p><div><h2>Evidence sets the limit of every conclusion.</h2><p>A formal proof establishes what follows from its assumptions. A simulation establishes behaviour inside its generator. An implementation record establishes what has been built. Broader claims require broader evidence.</p><a href="/policy">Read the research principles <span aria-hidden="true">↗</span></a></div></section>
 </div>;
}
