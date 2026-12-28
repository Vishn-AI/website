const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

function ResearchPlate() {
  return <figure className="vh-research-collage" aria-label="Original diagram of interacting state, evidence and control systems">
    <div className="vh-plate-top"><span>VISHN / RESEARCH NOTE 001</span><span>STATE · EVIDENCE · CONTROL</span></div>
    <svg viewBox="0 0 680 360" role="img" aria-labelledby="plate-title plate-desc">
      <title id="plate-title">A system for reasoning under changing conditions</title>
      <desc id="plate-desc">A geometric research diagram connecting observation, state estimation, decision and verification through a feedback loop.</desc>
      <defs><pattern id="vh-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".13" strokeWidth="1"/></pattern></defs>
      <rect width="680" height="360" fill="url(#vh-grid)"/>
      <g fill="none" stroke="#a36e4d" strokeWidth="1.5">
        <path d="M130 180H245M340 180H455M550 180H615V285H340V240"/>
        <path d="M245 180L234 174M245 180L234 186M455 180L444 174M455 180L444 186M340 285L330 274M340 285L350 274"/>
        <circle cx="130" cy="180" r="48"/><circle cx="292" cy="180" r="48"/><circle cx="502" cy="180" r="48"/>
        <path d="M130 132V82H502V132" strokeDasharray="4 5" opacity=".6"/>
      </g>
      <g fill="#24231f" fontFamily="Inter, sans-serif" textAnchor="middle">
        <text x="130" y="176" fontSize="12" letterSpacing="2">OBSERVE</text><text x="130" y="195" fontSize="10" fill="#746d62">sources</text>
        <text x="292" y="176" fontSize="12" letterSpacing="2">REASON</text><text x="292" y="195" fontSize="10" fill="#746d62">state &amp; evidence</text>
        <text x="502" y="176" fontSize="12" letterSpacing="2">VERIFY</text><text x="502" y="195" fontSize="10" fill="#746d62">postconditions</text>
        <text x="340" y="65" fontSize="10" letterSpacing="2" fill="#8b604a">DECISION UNDER UNCERTAINTY</text>
        <text x="340" y="316" fontSize="10" letterSpacing="2" fill="#8b604a">FEEDBACK · CORRECTION · LEARNING</text>
      </g>
    </svg>
    <figcaption><span>FIG. 01</span><span>Conceptual model · not an experimental result</span></figcaption>
  </figure>;
}

const work = [
  { tag: 'RESEARCH / 001', title: 'What does a system need to know before it can act?', copy: 'A programme on persistent state, evidence provenance, uncertainty, decision-making and postcondition verification.', href: '/research', action: 'Explore the research' },
  { tag: 'SYSTEMS / VIDH', title: 'Operational intelligence grounded in records.', copy: 'VIDH is being developed around bounded business workflows, traceable findings and reviewable next steps.', href: '/product', action: 'Explore VIDH' },
  { tag: 'POLICY / PRINCIPLES', title: 'Capability requires accountability.', copy: 'Our policy sets out how we approach evidence, deployment, privacy, oversight and the limits of autonomous action.', href: '/policy', action: 'Read our policy' },
];

const areas = [
  { no: '01', title: 'Representation and memory', copy: 'How should an intelligent system represent a changing world, preserve provenance and resolve conflicting observations?' },
  { no: '02', title: 'Reasoning and control', copy: 'How can a system choose between acting, gathering information, asking for authority or deferring?' },
  { no: '03', title: 'Evaluation and reliability', copy: 'Which baselines, tests and independent checks distinguish a robust mechanism from a persuasive demonstration?' },
];

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-home-hero">
      <div className="vh-home-hero-grid">
        <div className="vh-home-hero-copy">
          <p className="vh-eyebrow">INDEPENDENT RESEARCH &amp; ENGINEERING</p>
          <h1>Building systems that can <em>reason, adapt and be examined.</em></h1>
        </div>
        <div className="vh-home-hero-aside">
          <p>Vishn is an independent research and engineering effort studying the foundations of computational intelligence. We investigate how systems represent changing environments, reason from incomplete evidence, learn from outcomes and carry work through to verifiable results.</p>
          <a className="vh-dark-link" href="/research">Explore our research <Arrow/></a>
        </div>
      </div>
      <div className="vh-hero-footnote"><span>REPRESENTATION / REASONING / VERIFICATION</span><span>INDEPENDENT RESEARCH</span></div>
    </section>
    <section className="vh-featured" aria-label="Featured research">
      <div className="vh-featured-panel">
        <div className="vh-featured-meta"><span>RESEARCH NOTE / 001</span><span>INTELLIGENCE AS A CLOSED LOOP</span></div>
        <div className="vh-featured-content">
          <div className="vh-featured-copy"><p className="vh-eyebrow">THE CENTRAL QUESTION</p><h2>What must be true before an intelligent system acts?</h2><p>Reliable action requires a coherent representation of the environment, evidence with known provenance, calibrated uncertainty, an explicit decision and a check that the intended outcome occurred. These are separate technical problems. We study them as such.</p><a href="/research">Read the research programme <Arrow/></a></div>
          <ResearchPlate/>
        </div>
      </div>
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
        <div className="vh-resource-number" aria-hidden="true">{item.no}</div>
        <div className="vh-resource-meta"><span>{item.no} / RESEARCH AREA</span></div>
        <h3>{item.title}</h3><p>{item.copy}</p>
      </article>)}</div>
    </section>
    <section className="vh-mission">
      <div className="vh-mission-inner"><p className="vh-eyebrow">OUR APPROACH</p><h2>Ambitious questions. Measured claims.</h2><p>We develop mechanisms, specify experiments and report what the evidence supports. Research status, baselines, assumptions and limitations remain visible. An open question is not a result; a demonstration is not a guarantee.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
