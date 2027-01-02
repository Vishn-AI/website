const ArrowMark = () => <svg className="ve-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const papers = [
 {kind:'FORMAL MODEL',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal contract for preserving evidence, authority, policy and preconditions between approval and the moment an operation takes effect.',href:'/research/decision-validity',image:'/artwork/classical-study.svg',alt:'An engraved study of a classical marble head within a geometric construction.'},
 {kind:'SYNTHETIC STUDY',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A controlled comparison of decision policies when supporting records arrive late, are corrected or conflict.',href:'/research/evidence-bound-decisions',image:'/artwork/home-evidence-still-life.svg',alt:'Research folios and a brass instrument arranged as an editorial still life.'},
 {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'A study of source dependence and the false confidence that can arise when several reports share an origin.',href:'/research/correlated-evidence',image:'/artwork/editorial-intelligence.svg',alt:'An atmospheric classical and scientific collage in warm archival tones.'}
];
export function ResearchIndexEditorial() {
 return <div className="v-research-editorial">
  <header className="ve-research-hero">
   <p className="ve-research-eyebrow">VISHN / RESEARCH</p>
   <h1 className="ve-research-truth">Research into the foundations of intelligent systems.</h1>
   <p className="ve-research-introduction">We study how systems represent information, reason from evidence, learn reusable methods and act under changing conditions. The current public record concentrates on evidence, decision validity and the limits of delegated action.</p>
  </header>
  <section className="ve-research-areas">
   <p className="ve-kicker">AREAS OF STUDY</p>
   <div className="ve-research-area-list">
    <a href="#publications"><span>01</span><strong>Decision validity</strong><span>When does an approval remain valid at the point of execution?</span></a>
    <a href="#publications"><span>02</span><strong>Temporal evidence</strong><span>How should a conclusion change when its supporting record is revised?</span></a>
    <a href="#publications"><span>03</span><strong>Source dependence</strong><span>When do several reports describe the same underlying observation?</span></a>
    <a href="#programme"><span>04</span><strong>Learning and transfer</strong><span>How can a method be tested on problems it was not built around?</span></a>
   </div>
  </section>
  <section className="ve-publications" id="publications">
   <div className="ve-publications-heading"><div><p className="ve-kicker">PUBLICATIONS</p><h2>Decision validity and the history of evidence</h2></div><p>Each paper sets out a defined question, its method and the results obtained. Synthetic findings are identified as such; they are not presented as production performance.</p></div>
   <div className="ve-publication-list">{papers.map(paper=><article className="ve-publication" key={paper.href}>
    <a className="ve-publication-art" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/></a>
    <div className="ve-publication-copy"><div className="ve-publication-meta"><span>{paper.kind}</span><time>{paper.date}</time></div><h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.summary}</p><a className="ve-card-link" href={paper.href}>Read the paper <ArrowMark/></a></div>
   </article>)}</div>
  </section>
  <section className="ve-research-method" id="programme">
   <p className="ve-kicker">THE WIDER PROGRAMME</p>
   <div><h2>Questions beyond the current publications.</h2><p>The wider programme includes representation, abstraction, compositional reasoning, learning, scientific discovery and planning. The published studies address a narrower set of mechanisms. New work will be added as it is specified and evaluated.</p><a href="/systems">See the engineering programme <ArrowMark/></a></div>
  </section>
 </div>;
}
