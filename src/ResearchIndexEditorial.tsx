const ArrowMark = () => <svg className="ve-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const papers = [
 {kind:'FORMAL MODEL',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal contract for preserving evidence, authority, policy and preconditions between validation and the instant an operation takes effect.',href:'/research/decision-validity',image:'/artwork/decision-boundary-study.svg',alt:'A brass ring crossing a series of translucent architectural planes.'},
 {kind:'SYNTHETIC STUDY',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A bounded synthetic comparison of decision policies when supporting records arrive late, are corrected or conflict.',href:'/research/evidence-bound-decisions',image:'/artwork/temporal-evidence-study.svg',alt:'Layers of translucent paper and glass arranged along a fine temporal arc.'},
 {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'A controlled study of source dependence and the false confidence that can arise when reports share an origin.',href:'/research/correlated-evidence',image:'/artwork/source-dependence-study.svg',alt:'Several fine paths converging into a single illuminated source.'}
];
export function ResearchIndexEditorial() {
 return <div className="v-research-editorial">
  <header className="ve-research-hero">
   <p className="ve-research-eyebrow">VISHN / RESEARCH</p>
   <h1 className="ve-research-truth">Research into the foundations of intelligent systems.</h1>
   <p className="ve-research-introduction">The programme studies how systems represent their environment, reason from evidence, learn methods that transfer and carry decisions into action. Current publications focus on the history of evidence and the validity of operational decisions.</p>
  </header>
  <section className="ve-research-areas">
   <p className="ve-kicker">RESEARCH AREAS</p>
   <div className="ve-research-area-list">
    <a href="#publications"><span>01</span><strong>Decision validity</strong><span>Does the basis for an action still hold when it takes effect?</span></a>
    <a href="#publications"><span>02</span><strong>Temporal evidence</strong><span>How should decisions respond to late or revised information?</span></a>
    <a href="#publications"><span>03</span><strong>Source dependence</strong><span>When do multiple reports represent only one underlying observation?</span></a>
    <a href="#programme"><span>04</span><strong>Beyond the current work</strong><span>How evidence and experience support learning.</span></a>
   </div>
  </section>
  <section className="ve-publications" id="publications">
   <div className="ve-publications-heading"><div><p className="ve-kicker">PUBLICATIONS / THREE PAPERS</p><h2>Decision validity and the history of evidence</h2></div><p>The papers below set out the problem studied, the method used and the results obtained. Their figures illustrate the structures examined in each study.</p></div>
   <div className="ve-publication-list">{papers.map(paper=><article className="ve-publication" key={paper.href}>
    <a className="ve-publication-art" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/></a>
    <div className="ve-publication-copy"><div className="ve-publication-meta"><span>{paper.kind}</span><time>{paper.date}</time></div><h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.summary}</p><a className="ve-card-link" href={paper.href}>Read the paper <ArrowMark/></a></div>
   </article>)}</div>
  </section>
  <section className="ve-research-method" id="programme">
   <p className="ve-kicker">FURTHER RESEARCH</p>
   <div><h2>The programme extends beyond the current publications.</h2><p>The wider programme includes abstraction, compositional reasoning, learning, scientific discovery, planning and the revision of internal models. The current papers address a narrower set of questions. The research catalogue will grow as further work is formulated and evaluated.</p><a href="/systems">See the implemented systems <ArrowMark/></a></div>
  </section>
 </div>;
}
