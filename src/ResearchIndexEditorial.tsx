const papers = [
 {kind:'FORMAL MODEL',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal account of what must remain true between the approval of an operation and the moment it takes effect.',href:'/research/decision-validity',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Barrow_Euclid_p16_Fig_2.jpg?width=1400',alt:'A historical Euclidean construction printed in an early edition of the Elements.'},
 {kind:'SYNTHETIC STUDY',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A controlled simulation of how late-arriving corrections affect the evidence behind an operational decision.',href:'/research/evidence-bound-decisions',image:'https://iiif.qdl.qa/iiif/images/81055/vdc_100022599883.0x000001/Add%20MS%2023387_0107.jp2/full/%2C1200/0/default.jpg',alt:'A historical mathematical manuscript with diagrams and annotations.'},
 {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'A study of how shared origins change the evidential weight of multiple reports that appear independent.',href:'/research/correlated-evidence',image:'https://old.maa.org/sites/default/files/images/upload_library/46/Swetz_2012_Math_Treasures/British-Library/download-MS1.png',alt:'A medieval manuscript page with several geometric diagrams and written explanations.'}
];
export function ResearchIndexEditorial() {
 return <div className="v-research-editorial">
  <header className="ve-research-hero">
   <p className="ve-research-eyebrow">VISHN / RESEARCH</p>
   <h1 className="ve-research-truth">We study how intelligent systems represent, reason and act.</h1>
   <p className="ve-research-introduction">Our research examines the mathematical and computational structures behind intelligent behaviour. We ask how systems build representations, use incomplete evidence, retain what they learn and preserve the validity of decisions as conditions change. We use formal analysis, computational models and controlled experiments. We state what each method establishes—and what it does not.</p>
  </header>
  <section className="ve-research-areas">
   <p className="ve-kicker">AREAS OF INVESTIGATION</p>
   <div className="ve-research-area-list">
    <a href="#publications"><span>01</span><strong>Representation and reasoning</strong><span>Models of state, inference and decision</span></a>
    <a href="#publications"><span>02</span><strong>Evidence and memory</strong><span>Provenance, revision and retained knowledge</span></a>
    <a href="#publications"><span>03</span><strong>Learning and transfer</strong><span>Reusable methods and generalisation</span></a>
    <a href="#publications"><span>04</span><strong>Agency and control</strong><span>Planning, execution and verification</span></a>
   </div>
  </section>
  <section className="ve-publications" id="publications">
   <div className="ve-publications-heading"><div><p className="ve-kicker">PUBLICATIONS</p><h2>Selected research</h2></div><p>Three current papers form the public research record. Each is presented as an individual article, with its question, method, evidence, limitations and next steps.</p></div>
   <div className="ve-publication-list">{papers.map((paper,index)=><article className="ve-publication" key={paper.href}>
    <a className="ve-publication-art" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/></a>
    <div className="ve-publication-copy"><div className="ve-publication-meta"><span>{paper.kind}</span><time>{paper.date}</time></div><h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.summary}</p><a className="ve-card-link" href={paper.href}>Read the paper <span aria-hidden="true">↗</span></a></div>
    <span className="ve-publication-number">0{index+1}</span>
   </article>)}</div>
  </section>
  <section className="ve-research-method">
   <p className="ve-kicker">RESEARCH STANDARD</p>
   <div><h2>Evidence sets the limit of every conclusion.</h2><p>A formal result establishes what follows from its assumptions. A simulation establishes behaviour inside its generator. An implementation record establishes what has been built. None, by itself, proves a broader claim about intelligence or real-world reliability.</p><a href="/policy">Read the research principles <span aria-hidden="true">↗</span></a></div>
  </section>
 </div>;
}
