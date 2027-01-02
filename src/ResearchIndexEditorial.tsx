const papers = [
  {kind:'FORMAL ANALYSIS',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal model of the conditions that must remain true when an operation takes effect, not only when it is approved.',href:'/research/decision-validity',image:'/artwork/editorial-decision.svg',alt:'An architectural study of decision and effect.'},
  {kind:'CONTROLLED SIMULATION',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A controlled study of how late-arriving corrections change the evidence supporting an operational decision.',href:'/research/evidence-bound-decisions',image:'/artwork/editorial-evidence.svg',alt:'An editorial study of changing research records.'},
  {kind:'SEMANTIC STUDY',date:'21 DECEMBER 2026',title:'Bitemporal authority selection',summary:'Six constructed histories test how valid time and transaction time affect the selection of authoritative records.',href:'/research/exp-003',image:'/artwork/editorial-sources.svg',alt:'An archival study of provenance.'},
  {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'An investigation of how shared origins change the evidential weight of apparently separate reports.',href:'/research/correlated-evidence',image:'/artwork/editorial-representation.svg',alt:'A study of source relationships.'},
  {kind:'BOUNDED EVALUATION',date:'26 DECEMBER 2026',title:'Temporal outcome verification under incomplete evidence',summary:'A finite control-environment evaluation of intervention learning when observations are incomplete.',href:'/research/vishn-r001',image:'/artwork/plate-verification.svg',alt:'A formal construction representing verification.'},
  {kind:'COMPOSITIONAL INDUCTION',date:'30 DECEMBER 2026',title:'Compositional program induction',summary:'A bounded experiment on identifying primitive transformations and composing them on held-out programs.',href:'/research/comp-001',image:'/artwork/plate-geometry.svg',alt:'A geometric study of composition.'},
  {kind:'RESEARCH INFRASTRUCTURE',date:'24 DECEMBER 2026',title:'An evidence-gated runtime for controlled research',summary:'A technical record of an experiment runtime, its evidence ledger and the limits of what it can establish.',href:'/research/genesis-001',image:'/artwork/plate-memory.svg',alt:'A study of persistent research records.'},
  {kind:'SYNTHETIC PILOT',date:'24 DECEMBER 2026',title:'Provenance-aware operational state',summary:'A bounded pilot examining whether temporal provenance survives selected operational faults.',href:'/research/exp-006',image:'/artwork/editorial-evidence.svg',alt:'An archival composition of operational records.'},
  {kind:'ENGINEERING RESEARCH NOTE',date:'30 DECEMBER 2026',title:'Evidence-gated evolution of decision policies',summary:'A bounded approach to candidate search, held-out evaluation and authorised policy promotion.',href:'/research/evidence-gated-evolution',image:'/artwork/plate-verification.svg',alt:'A geometric study of evaluation.'},
  {kind:'TECHNICAL RECORD',date:'24 DECEMBER 2026',title:'A bounded kernel for objective-bearing task execution',summary:'A technical account of registered capabilities, explicit budgets, execution state and separate verification.',href:'/research/vsk-001',image:'/artwork/editorial-decision.svg',alt:'An architectural study of controlled execution.'},
  {kind:'TECHNICAL RECORD',date:'24 DECEMBER 2026',title:'A declarative formalism for entities, state and dynamics',summary:'A finite language for typed entities, state, guarded transitions and invariants, with a deterministic reference interpreter.',href:'/research/ced-001',image:'/artwork/plate-geometry.svg',alt:'A geometric study of typed state and transitions.'},
  {kind:'RESEARCH PROGRAMME',date:'ACTIVE PROGRAMME',title:'What would it take to build general intelligence?',summary:'A research agenda spanning representation, reasoning, memory, learning, planning, scientific inquiry and control.',href:'/research/general-intelligence',image:'/artwork/plate-celestial.svg',alt:'A study of connected research questions.'}
];

export function ResearchIndexEditorial() {
  return <div className="v-research-editorial">
    <header className="ve-research-hero">
      <h1 className="ve-research-truth">Understanding intelligence requires more than a convincing answer.</h1>
      <p className="ve-research-introduction">We study how intelligent systems represent the world, reason from evidence, learn reusable methods and act under changing conditions. Our work moves between mathematical analysis, executable models and controlled experiments.</p>
    </header>
    <section className="ve-research-areas">
      <p className="ve-kicker">RESEARCH AREAS</p>
      <div className="ve-research-area-list">
        <a href="#archive"><span>01</span><strong>Representation and reasoning</strong><span>Models of state, inference and decision</span></a>
        <a href="#archive"><span>02</span><strong>Learning and adaptation</strong><span>Acquiring methods and correcting errors</span></a>
        <a href="#archive"><span>03</span><strong>Memory and evidence</strong><span>Provenance, revision and retained knowledge</span></a>
        <a href="#archive"><span>04</span><strong>Agency and control</strong><span>Planning, execution and verification</span></a>
      </div>
    </section>
    <section className="ve-publications" id="archive">
      <div className="ve-publications-heading">
        <div><p className="ve-kicker">PUBLICATIONS AND TECHNICAL RECORDS</p><h2>Research archive</h2></div>
        <p>Studies, working papers and engineering records. Each item distinguishes its method, result and limitations.</p>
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
