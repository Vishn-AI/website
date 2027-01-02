const ArrowMark = () => <svg className="ve-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const papers = [
 {kind:'FORMAL MODEL',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal contract for preserving evidence, authority, policy and preconditions between validation and the instant an operation takes effect.',href:'/research/decision-validity',image:'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85',alt:'Sculptural architecture viewed against the sky.'},
 {kind:'SYNTHETIC STUDY',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A bounded synthetic comparison of decision policies when supporting records arrive late, are corrected or conflict.',href:'/research/evidence-bound-decisions',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',alt:'A broad mountain landscape beneath a changing sky.'},
 {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'A controlled study of source dependence and the false confidence that can arise when reports share an origin.',href:'/research/correlated-evidence',image:'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85',alt:'Ocean water moving in layered waves.'}
];
export function ResearchIndexEditorial() {
 return <div className="v-research-editorial">
  <header className="ve-research-hero">
   <p className="ve-research-eyebrow">VISHN / RESEARCH</p>
   <h1 className="ve-research-truth">How should an intelligent system respond when its understanding changes?</h1>
   <p className="ve-research-introduction">Our research examines the structures that make decisions dependable: evidence with a traceable history, records that can be revised, sources that may not be independent, and conditions that must still hold when an action takes effect. Each study isolates a mechanism, documents its method and makes its limits explicit.</p>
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
   <div><h2>Reliability makes more ambitious work possible.</h2><p>Representation, compositional reasoning, learning, planning and scientific discovery remain open research problems. The current publications address a narrower set of foundations. The programme will broaden as methods and evidence justify doing so.</p><a href="/systems">See the implemented systems <ArrowMark/></a></div>
  </section>
 </div>;
}
