const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

function ResearchPlate() {
  return <figure className="vh-research-collage" aria-label="Original diagram of a changing evidence field and temporal memory">
    <div className="vh-plate-top"><span>VISHN / RESEARCH PLATE 001</span><span>FORM · OBSERVATION · INFERENCE</span></div>
    <div className="vh-plate-image"><img src="/artwork/field-memory.svg" alt="Original diagram of observations, temporal paths and changing state"/></div>
    <figcaption><span>FIG. 01 · VISHN RESEARCH</span><span>OBSERVATIONS / VALID TIME / PROVENANCE</span></figcaption>
  </figure>;
}

const work = [
  { tag: 'RESEARCH / 001', title: 'What must a system know before it acts?', copy: 'Research on state, evidence lineage, uncertainty, decision-making and independently checked postconditions.', href: '/research', action: 'Explore the research' },
  { tag: 'SYSTEMS / VIDH', title: 'Operational decisions, grounded in evidence.', copy: 'VIDH investigates bounded business workflows, traces findings to source records and prepares reviewable next steps.', href: '/product', action: 'Explore systems' },
  { tag: 'POLICY / PRINCIPLES', title: 'Capability carries responsibility.', copy: 'Our policy describes the standards governing evidence, deployment, privacy, oversight and consequential action.', href: '/policy', action: 'Read our policy' },
];

const areas = [
  { no: '01', title: 'Representation and memory', copy: 'How should an intelligent system represent a changing world, preserve provenance and resolve conflicting observations?', image: '/artwork/field-memory.svg', alt: 'Original diagram of observations, temporal paths and changing state' },
  { no: '02', title: 'Reasoning and control', copy: 'How can a system choose between acting, gathering information, requesting authority or deferring?', image: '/artwork/decision-geometry.svg', alt: 'Original diagram of constraints and a feasible decision region' },
  { no: '03', title: 'Evaluation and reliability', copy: 'Which baselines and independent checks distinguish a robust mechanism from a persuasive demonstration?', image: '/artwork/verification-lattice.svg', alt: 'Original diagram of independent verification and postcondition checks' },
];

export function AnthropicStyleHome() {
  return <div className="vh-home"><title>Home / Vishn</title>
    <section className="vh-home-hero">
      <div className="vh-home-hero-grid">
        <div className="vh-home-hero-copy">
          <p className="vh-eyebrow">INDEPENDENT RESEARCH &amp; ENGINEERING</p>
          <h1>Building systems that can <em>reason, adapt and be examined.</em></h1>
        </div>
        <div className="vh-home-hero-aside">
          <p>Vishn studies the computational foundations of intelligence: representation, memory, reasoning, learning, planning and reliable action. We develop executable hypotheses, compare them with established approaches and publish the evidence needed to judge the result.</p>
          <a className="vh-dark-link" href="/research">Explore our research <Arrow/></a>
        </div>
      </div>
      <div className="vh-hero-footnote"><span>REPRESENTATION / REASONING / VERIFICATION</span><span>INDEPENDENT RESEARCH</span></div>
    </section>
    <section className="vh-featured" aria-label="Featured research">
      <div className="vh-featured-panel">
        <div className="vh-featured-meta"><span>VISHN-R001 / RESEARCH RECORD</span><span>VERIFIED INTERVENTION-BASED SELF-CORRECTION</span></div>
        <div className="vh-featured-content">
          <div className="vh-featured-copy"><p className="vh-eyebrow">A REPRODUCIBLE SYNTHETIC STUDY</p><h2>Can a system learn which intervention works—and know when it has?</h2><p>VISHN-R001 tests a narrow control mechanism: try bounded interventions, verify the resulting state independently, and retain a correction only when its postcondition is observed. In the registered simulator, the verified policy recovered 100% of 9,000 episodes across 30 seeds, against 14.31% for a fixed one-shot baseline and 33.74% for a random one-shot baseline.</p><p className="vh-evidence-boundary">The environment is stationary, noiseless and deliberately small. This result does not establish general causal reasoning or performance outside the simulator.</p><a href="https://github.com/Vishn-AI/research/tree/main/VISHN-R001" target="_blank" rel="noreferrer">Inspect protocol and results <Arrow/></a></div>
          <ResearchPlate/>
        </div>
      </div>
    </section>
    <section className="vh-current-question">
      <div className="vh-current-question-copy">
        <p className="vh-eyebrow">CURRENT FOCAL STUDY / EXP-005 · G0</p>
        <h2>What can a system guarantee between validation and action?</h2>
        <p>An agent may check its evidence and authority, then act after either has changed. This study examines the gap between a final validation and an external effect—and distinguishes a recent observation from a condition the target can enforce atomically.</p>
        <a href="/research">Read the research question <Arrow/></a>
      </div>
      <figure className="vh-current-question-art">
        <img src="/artwork/validation-to-effect-gap.svg" alt="Original timeline diagram of validation, an intervening authority change and an external effect."/>
        <figcaption><span>EXP-005 / VALIDATION-TO-EFFECT GAP</span><span>CONCEPTUAL MODEL</span></figcaption>
      </figure>
    </section>
    <section className="vh-announcements">
      <div className="vh-section-head"><h2>Current work</h2><a href="/research">Research programme <Arrow/></a></div>
      <div className="vh-announcement-list">{work.map(item => <article className="vh-announcement" key={item.tag}>
        <div className="vh-announcement-meta"><span>{item.tag}</span></div>
        <div className="vh-announcement-copy"><h3><a href={item.href}>{item.title}</a></h3><p>{item.copy}</p><a className="vh-underlined-link" href={item.href}>{item.action} <Arrow/></a></div>
      </article>)}</div>
    </section>
    <section className="vh-learn">
      <div className="vh-section-head"><h2>Research directions</h2><span>QUESTIONS / MECHANISMS / EVIDENCE</span></div>
      <div className="vh-resource-grid">{areas.map(item => <article className="vh-resource" key={item.no}>
        <div className="vh-artwork"><img src={item.image} alt={item.alt}/><span className="vh-artwork-index">{item.no} / STUDY</span></div>
        <div className="vh-resource-meta"><span>{item.no} / RESEARCH AREA</span></div>
        <h3>{item.title}</h3><p>{item.copy}</p>
      </article>)}</div>
    </section>
    <section className="vh-mission">
      <div className="vh-mission-inner"><p className="vh-eyebrow">OUR APPROACH</p><h2>Ambitious questions. Measured claims.</h2><p>We develop mechanisms, specify experiments and report what the evidence supports. Research status, baselines, assumptions and limitations remain visible. An open question is not a result; a demonstration is not a guarantee.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
