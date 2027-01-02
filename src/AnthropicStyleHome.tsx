const Arrow = () => <span aria-hidden="true">↗</span>;
const investigations = [
  { area: 'AGENCY & CONTROL', title: 'The validation-to-effect gap in delegated action', summary: 'A formal model of the interval between authorising an operation and its effect. It identifies the conditions required for a target to reject stale decisions, and separates prevention from postcondition verification.', status: 'Formal working paper · Confirmatory implementation pending', href: '/research/decision-validity', image: '/artwork/decision-boundary.svg', alt: 'A three-stage diagram of decision validation, target-side conditional commit and independent verification.' },
  { area: 'EVIDENCE & MEMORY', title: 'Evidence-bound decisions under delayed correction', summary: 'A controlled simulation of records that arrive late, conflict with earlier assertions or are later corrected. It measures false authorisation alongside the cost of conservative blocking.', status: 'Synthetic evaluation · Generator-dependent results', href: '/research/evidence-bound-decisions', image: '/artwork/evidence-history.svg', alt: 'A layered timeline of evidence records, corrections and a decision snapshot.' },
  { area: 'SOURCE DEPENDENCE', title: 'When many reports are only one source', summary: 'A synthetic study of correlated reports and false corroboration. It examines how shared origins change the information carried by repeated observations.', status: 'Synthetic study · 100 seeds · 300,000 generated cases', href: '/research/correlated-evidence', image: '/artwork/source-dependence.svg', alt: 'A branching diagram showing many reports derived from a smaller number of common sources.' }
];
const areas = [
  ['Representation', 'How should a system encode the structure of a problem, preserve relevant relationships and recognise when its model no longer applies?'],
  ['Evidence and memory', 'How should information retain its origin, authority, time and uncertainty as the underlying record changes?'],
  ['Learning and transfer', 'When does experience become a reusable method, and how can transfer be tested beyond familiar examples?'],
  ['Agency and control', 'What must remain true when reasoning becomes action, and how can the resulting state be independently established?']
];
export function AnthropicStyleHome() {
 return <main className="vishn-site vishn-home">
  <section className="v-home-hero v-container">
   <div className="v-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span></div>
   <div className="v-hero-grid">
    <div className="v-hero-copy">
     <p className="v-eyebrow">MATHEMATICS · COMPUTATION · INTELLIGENCE</p>
     <h1>We study the foundations of intelligence—and what it takes to make intelligent systems reliable.</h1>
     <p className="v-hero-deck">Vishn is an independent research and engineering initiative investigating how intelligent systems represent the world, form and revise knowledge, learn reusable methods, and act under changing conditions.</p>
     <p className="v-hero-body">We develop formal accounts, build working mechanisms and test them against explicit alternatives. We publish the evidence, the assumptions and the limits of each result.</p>
     <div className="v-actions"><a className="v-button" href="/research">Explore the research <Arrow/></a><a className="v-underlink" href="/company">About Vishn <Arrow/></a></div>
    </div>
    <figure className="v-hero-art"><img src="/artwork/intelligence-field-plate.svg" alt="An original mathematical illustration of a changing system, its observations and a model of its state."/><figcaption><span>VISHN / RESEARCH</span><span>MODELS · EVIDENCE · ACTION</span></figcaption></figure>
   </div>
   <div className="v-proof-strip"><span>FORMAL QUESTIONS</span><span>CONTROLLED EVIDENCE</span><span>REPRODUCIBLE METHODS</span></div>
  </section>
  <section className="v-thesis">
   <div className="v-container v-two-col"><div><p className="v-eyebrow">THE CENTRAL QUESTION</p><h2>How can a system know what is true, what has changed, and what it is justified in doing?</h2></div><div className="v-prose"><p>Intelligent behaviour depends on more than producing a plausible answer. A system needs representations that preserve relevant structure, evidence that can be traced and revised, learning that survives unfamiliar conditions, and mechanisms that keep action within the limits of current authority.</p><p>These are connected problems. We study their foundations and the interfaces between them.</p></div></div>
  </section>
  <section className="v-container v-selected">
   <div className="v-section-head"><div><p className="v-eyebrow">SELECTED RESEARCH</p><h2>Three investigations. Explicit claims.</h2></div><p>Our current public record focuses on evidence and reliable action. Each paper distinguishes formal implications from synthetic findings and identifies the work still required.</p></div>
   <div className="v-paper-list">{investigations.map((item,i)=><article className="v-paper-row" key={item.href}>
    <a className="v-paper-image" href={item.href}><img src={item.image} alt={item.alt}/></a>
    <div className="v-paper-copy"><p className="v-paper-meta"><span>0{i+1}</span><span>{item.area}</span></p><h3><a href={item.href}>{item.title}</a></h3><p>{item.summary}</p><div className="v-paper-status">{item.status}</div><a className="v-underlink" href={item.href}>Read the paper <Arrow/></a></div>
   </article>)}</div>
   <a className="v-section-link" href="/research">View the research programme <Arrow/></a>
  </section>
  <section className="v-areas-band"><div className="v-container">
   <div className="v-section-head"><div><p className="v-eyebrow">AREAS OF INVESTIGATION</p><h2>Four foundations. One connected problem.</h2></div><p>Representation shapes reasoning. Evidence shapes learning. Learning shapes what can transfer. Control determines whether a decision remains valid in the world.</p></div>
   <div className="v-area-grid">{areas.map(([name,copy],i)=><article key={name}><span>0{i+1}</span><h3>{name}</h3><p>{copy}</p></article>)}</div>
  </div></section>
  <section className="v-container v-method">
   <div><p className="v-eyebrow">HOW WE WORK</p><h2>Make the question precise. Make the result inspectable.</h2></div>
   <div className="v-prose"><p>We state the claim before the test. We define assumptions, compare against credible baselines, preserve the protocol and report negative results. A proof, a synthetic experiment and a deployed system answer different questions; we do not present one as another.</p><a className="v-underlink" href="/policy">Read our research standard <Arrow/></a></div>
  </section>
 </main>;
}
