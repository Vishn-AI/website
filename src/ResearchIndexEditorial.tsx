const papers = [
  {kind:'FORMAL ANALYSIS',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal model of the conditions that must remain true when an operation takes effect, not only when it is approved.',href:'/research/decision-validity',image:'/artwork/editorial-decision.svg',alt:'An architectural form representing a boundary between decision and effect.'},
  {kind:'CONTROLLED SIMULATION',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A controlled study of how late-arriving corrections change the evidence supporting an operational decision.',href:'/research/evidence-bound-decisions',image:'/artwork/editorial-evidence.svg',alt:'Research papers and records arranged as an editorial still life.'},
  {kind:'SEMANTIC STUDY',date:'21 DECEMBER 2026',title:'Bitemporal authority selection',summary:'Six constructed histories test how valid time and transaction time affect the selection of authoritative records.',href:'/research/exp-003',image:'/artwork/editorial-sources.svg',alt:'Several archival records connected by a common provenance line.'},
  {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'An investigation of how shared origins change the evidential weight of apparently separate reports.',href:'/research/correlated-evidence',image:'/artwork/editorial-representation.svg',alt:'A layered geometric instrument representing source relationships.'},
  {kind:'BOUNDED EVALUATION',date:'26 DECEMBER 2026',title:'Temporal outcome verification under incomplete evidence',summary:'A finite control-environment evaluation of intervention learning when observations are incomplete.',href:'/research/vishn-r001',image:'/artwork/plate-verification.svg',alt:'A geometric construction representing verification of an outcome.'},
  {kind:'COMPOSITIONAL INDUCTION',date:'30 DECEMBER 2026',title:'Compositional program induction',summary:'A bounded experiment on identifying primitive transformations and composing them on held-out programs.',href:'/research/comp-001',image:'/artwork/plate-geometry.svg',alt:'A geometric study of composition and transformation.'},
  {kind:'RESEARCH INFRASTRUCTURE',date:'24 DECEMBER 2026',title:'An evidence-gated runtime for controlled research',summary:'A technical record of an experiment runtime, its evidence ledger and the limits of what it can establish.',href:'/research/genesis-001',image:'/artwork/plate-memory.svg',alt:'A botanical diagram representing persistent research records.'},
  {kind:'SYNTHETIC PILOT',date:'24 DECEMBER 2026',title:'Provenance-aware operational state',summary:'A bounded pilot examining whether temporal provenance survives selected operational faults.',href:'/research/exp-006',image:'/artwork/editorial-evidence.svg',alt:'A layered archival composition representing changing operational records.'},
  {kind:'ENGINEERING RESEARCH NOTE',date:'30 DECEMBER 2026',title:'Evidence-gated evolution of decision policies',summary:'A bounded approach to candidate search, held-out evaluation and authorised policy promotion.',href:'/research/evidence-gated-evolution',image:'/artwork/plate-verification.svg',alt:'A formal geometric construction representing evaluation and verification.'},
  {kind:'TECHNICAL RECORD',date:'24 DECEMBER 2026',title:'A bounded kernel for objective-bearing task execution',summary:'A technical account of registered capabilities, explicit budgets, execution state and separate verification.',href:'/research/vsk-001',image:'/artwork/editorial-decision.svg',alt:'A stone architectural composition representing controlled execution.'},
  {kind:'TECHNICAL RECORD',date:'24 DECEMBER 2026',title:'A declarative formalism for entities, state and dynamics',summary:'A finite language for typed entities, state, guarded transitions and invariants, with a deterministic reference interpreter.',href:'/research/ced-001',image:'/artwork/plate-geometry.svg',alt:'A geometric construction representing typed state and transitions.'},
  {kind:'RESEARCH PROGRAMME',date:'ACTIVE PROGRAMME',title:'What would it take to build general intelligence?',summary:'A research agenda spanning representation, reasoning, memory, learning, planning, scientific inquiry and control.',href:'/research/general-intelligence',image:'/artwork/plate-celestial.svg',alt:'A celestial instrument representing a connected programme of research.'}
];

export function ResearchIndexEditorial() {
  return <div className="v-research-editorial">
    <header className="ve-research-hero">
      <p className="ve-kicker">VISHN / RESEARCH</p>
      <h1>Research into the mechanisms of intelligence.</h1>
      <p className="ve-deck">We investigate how intelligent systems represent the world, reason from evidence, retain and revise knowledge, acquire capabilities and act under changing conditions.</p>
    </header>
    <figure className="ve-research-feature">
      <img src="/artwork/research-hero-collage.svg" alt="An original research collage combining architectural studies, mathematical constructions and linked evidence records."/>
      <figcaption><span>RESEARCH AT VISHN</span><span>FORMAL METHODS · COMPUTATIONAL STUDIES · SYSTEMS</span></figcaption>
    </figure>
    <section className="ve-research-intro">
      <p className="ve-kicker">THE PROGRAMME</p>
      <div>
        <h2>From a precise question to an inspectable result.</h2>
        <p>Our work moves between mathematical analysis, executable models and controlled experiments. Each publication identifies its assumptions, method, result and limitations. Proposals, specifications, implementations and evaluated capabilities are reported as different kinds of evidence.</p>
      </div>
    </section>
    <section className="ve-publications">
      <div className="ve-publications-heading">
        <div><p className="ve-kicker">PUBLICATIONS AND TECHNICAL RECORDS</p><h2>Research archive</h2></div>
        <p>Read each study on its own terms. The record includes the method and the limits of the claim.</p>
      </div>
      <div className="ve-publication-list">{papers.map((paper,index)=><article className="ve-publication" key={paper.href}>
        <a className="ve-publication-art" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy"/></a>
        <div className="ve-publication-copy">
          <div className="ve-publication-meta"><span>{paper.kind}</span><time>{paper.date}</time></div>
          <h3><a href={paper.href}>{paper.title}</a></h3>
          <p>{paper.summary}</p>
          <a className="ve-card-link" href={paper.href}>Read the research <span aria-hidden="true">↗</span></a>
        </div>
        <span className="ve-publication-number">{String(index+1).padStart(2,'0')}</span>
      </article>)}</div>
    </section>
    <section className="ve-research-method">
      <p className="ve-kicker">RESEARCH STANDARD</p>
      <div><h2>Evidence sets the limit of every conclusion.</h2><p>A formal proof establishes what follows from its assumptions. A simulation establishes behaviour inside its generator. An implementation record establishes what has been built. Broader claims require broader evidence.</p><a href="/policy">Read the research principles <span aria-hidden="true">↗</span></a></div>
    </section>
  </div>;
}
