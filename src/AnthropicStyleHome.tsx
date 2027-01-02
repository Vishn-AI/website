const Arrow = () => <span aria-hidden="true">↗</span>;
const investigations = [
  { area: 'AGENCY & CONTROL', title: 'The validation-to-effect gap in delegated action', summary: 'A formal account of a simple but consequential problem: a decision may be valid when approved and stale when applied. The paper defines the conditions a target must enforce at the point of effect, and separates that guarantee from idempotency and later verification.', status: 'Formal working paper · confirmatory implementation pending', href: '/research/decision-validity', image: '/artwork/editorial-decision.svg', alt: 'Editorial diagram of a decision moving through evidence review, a conditional effect boundary and independent verification.' },
  { area: 'EVIDENCE & MEMORY', title: 'Evidence-bound decisions under delayed correction', summary: 'A controlled simulation of records that arrive late, conflict with earlier assertions or are later corrected. It measures false authorisation alongside the cost of blocking work when the evidence can no longer support the original decision.', status: 'Synthetic evaluation · results conditional on the declared generator', href: '/research/evidence-bound-decisions', image: '/artwork/editorial-evidence.svg', alt: 'An editorial timeline showing an original assertion, a later correction and a decision made against a versioned record.' },
  { area: 'SOURCE DEPENDENCE', title: 'When many reports are only one source', summary: 'A synthetic study of false corroboration. It examines how reports derived from a shared origin can create the appearance of independent agreement, and compares flat aggregation with provenance-aware grouping.', status: 'Synthetic study · 100 seeds · 300,000 generated cases', href: '/research/correlated-evidence', image: '/artwork/editorial-sources.svg', alt: 'A branching source map showing several reports that share one upstream origin.' }
];
const areas = [
  ['Representation', 'How should a system encode a problem, preserve the relations that matter and recognise when its model no longer applies?'],
  ['Evidence and memory', 'How should information retain its source, authority, time and uncertainty as the underlying record changes?'],
  ['Learning and transfer', 'When does experience become a reusable method, and how can transfer be distinguished from familiarity?'],
  ['Agency and control', 'What must remain true when reasoning becomes action, and how can the resulting state be established?']
];
export function AnthropicStyleHome() {
 return <div className="vishn-site vishn-home">
  <section className="v-home-hero v-container">
   <div className="v-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span></div>
   <div className="v-hero-grid">
    <div className="v-hero-copy">
     <p className="v-eyebrow">MATHEMATICS · COMPUTATION · INTELLIGENCE</p>
     <h1>To build intelligent systems, first understand what intelligence requires.</h1>
     <p className="v-hero-deck">Vishn investigates the principles that let systems form useful models, learn from evidence and act reliably.</p>
     <p className="v-hero-body">We work across mathematics, computation and experimental systems. We make claims precise, test them against alternatives, and publish what the evidence does—and does not—show.</p>
     <div className="v-actions"><a className="v-button" href="/research">Explore the research <Arrow/></a><a className="v-underlink" href="/company">About Vishn <Arrow/></a></div>
    </div>
    <figure className="v-hero-art"><img src="/artwork/editorial-intelligence.svg" alt="A scientific illustration of interacting representations, evidence paths and a changing system state."/><figcaption><span>VISHN / RESEARCH</span><span>REPRESENTATION · EVIDENCE · ACTION</span></figcaption></figure>
   </div>
   <div className="v-proof-strip"><span>PRECISE QUESTIONS</span><span>INSPECTABLE METHODS</span><span>BOUNDED CLAIMS</span></div>
  </section>
  <section className="v-thesis">
   <div className="v-container v-two-col"><div><p className="v-eyebrow">THE PROBLEM</p><h2>What must a system represent, remember, learn and verify before it can act reliably?</h2></div><div className="v-prose"><p>Intelligent behaviour is not exhausted by producing a plausible answer. A capable system must construct useful models, distinguish evidence from assumption, revise its beliefs when the record changes, and recognise the limits of its authority.</p><p>These are not isolated features. They are connected requirements. We study the mechanisms beneath them—and the points where one mechanism can invalidate another.</p></div></div>
  </section>
  <section className="v-container v-selected">
   <div className="v-section-head"><div><p className="v-eyebrow">SELECTED RESEARCH</p><h2>Questions made precise. Results kept in scope.</h2></div><p>Our current public work examines evidence and reliable action. Each paper distinguishes formal implications from synthetic findings and states what remains to be tested.</p></div>
   <div className="v-paper-list">{investigations.map((item,i)=><article className="v-paper-row" key={item.href}>
    <a className="v-paper-image" href={item.href}><img src={item.image} alt={item.alt}/></a>
    <div className="v-paper-copy"><p className="v-paper-meta"><span>0{i+1}</span><span>{item.area}</span></p><h3><a href={item.href}>{item.title}</a></h3><p>{item.summary}</p><div className="v-paper-status">{item.status}</div><a className="v-underlink" href={item.href}>Read the paper <Arrow/></a></div>
   </article>)}</div>
   <a className="v-section-link" href="/research">View the research programme <Arrow/></a>
  </section>
  <section className="v-areas-band"><div className="v-container">
   <div className="v-section-head"><div><p className="v-eyebrow">AREAS OF INVESTIGATION</p><h2>Four connected foundations.</h2></div><p>Representation shapes reasoning. Evidence shapes learning. Learning shapes what can transfer. Control determines whether a decision remains valid in the world.</p></div>
   <div className="v-area-grid">{areas.map(([name,copy],i)=><article key={name}><span>0{i+1}</span><h3>{name}</h3><p>{copy}</p></article>)}</div>
  </div></section>
  <section className="v-container v-method">
   <div><p className="v-eyebrow">RESEARCH STANDARD</p><h2>Make the question precise. Make the result inspectable.</h2></div>
   <div className="v-prose"><p>We state claims before testing them. We define assumptions, compare against credible baselines, preserve protocols and report negative results. A proof, a synthetic experiment and a deployed system answer different questions; we do not present one as another.</p><a className="v-underlink" href="/policy">Read the research standard <Arrow/></a></div>
  </section>
 </div>;
}
