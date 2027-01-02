const ArrowMark = () => <svg className="ve-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const papers = [
 {kind:'FORMAL MODEL',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal contract for preserving evidence, authority, policy and preconditions between validation and the instant an operation takes effect.',href:'/research/decision-validity',image:'/artwork/decision-validity-plate.svg',alt:'Vishn research figure: the validation-to-effect interval and the conditions checked at the target-side commit point.'},
 {kind:'SYNTHETIC STUDY',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A bounded synthetic comparison of decision policies when supporting records arrive late, are corrected or conflict.',href:'/research/evidence-bound-decisions',image:'/artwork/evidence-revision-plate.svg',alt:'Vishn research figure: a timeline of evidence arrival, correction and decision revalidation.'},
 {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'A controlled study of source dependence and the false confidence that can arise when reports share an origin.',href:'/research/correlated-evidence',image:'/artwork/correlated-evidence-plate.svg',alt:'Vishn research figure: several reports traced back to a shared source and their dependence.'}
];
export function ResearchIndexEditorial() {
 return <div className="v-research-editorial">
  <header className="ve-research-hero">
   <p className="ve-research-eyebrow">VISHN / RESEARCH</p>
   <h1 className="ve-research-truth">What would it take for an intelligence to know when it is wrong?</h1>
   <p className="ve-research-introduction">The public programme begins with a practical question: what must a system remember and recheck before it acts? We examine how evidence is represented, how its history changes, whether apparently separate reports are truly independent, and whether a decision remains justified when an operation is carried out. Each paper isolates one mechanism and states the conditions it does not address.</p>
  </header>
  <section className="ve-research-areas">
   <p className="ve-kicker">A CONNECTED RESEARCH QUESTION</p>
   <div className="ve-research-area-list">
    <a href="#publications"><span>01</span><strong>Decision validity</strong><span>Does the basis for an action still hold when it takes effect?</span></a>
    <a href="#publications"><span>02</span><strong>Temporal evidence</strong><span>How should decisions respond to late or revised information?</span></a>
    <a href="#publications"><span>03</span><strong>Source dependence</strong><span>When do multiple reports represent only one underlying observation?</span></a>
    <a href="#programme"><span>04</span><strong>Beyond the current work</strong><span>How these problems relate to memory, learning and generalisation.</span></a>
   </div>
  </section>
  <section className="ve-publications" id="publications">
   <div className="ve-publications-heading"><div><p className="ve-kicker">PUBLICATIONS / THREE PAPERS</p><h2>Evidence, decisions and change</h2></div><p>Each paper states its question, assumptions, method, result and limitations. Each figure explains the structure examined in its paper. The diagrams are conceptual aids; the reported results come from the methods and records described in the text.</p></div>
   <div className="ve-publication-list">{papers.map(paper=><article className="ve-publication" key={paper.href}>
    <a className="ve-publication-art" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/></a>
    <div className="ve-publication-copy"><div className="ve-publication-meta"><span>{paper.kind}</span><time>{paper.date}</time></div><h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.summary}</p><a className="ve-card-link" href={paper.href}>Read the paper <ArrowMark/></a></div>
   </article>)}</div>
  </section>
  <section className="ve-research-method" id="programme">
   <p className="ve-kicker">THE LONG-TERM PROGRAMME</p>
   <div><h2>Reliability is a foundation, not the destination.</h2><p>More capable systems will require much more than reliable record handling: abstraction, compositional reasoning, continual learning, scientific discovery, planning and the ability to revise internal models. This public programme begins with one testable part of that work. We will expand the claims only when the evidence warrants it.</p><a href="/systems">See the implemented systems <ArrowMark/></a></div>
  </section>
 </div>;
}
