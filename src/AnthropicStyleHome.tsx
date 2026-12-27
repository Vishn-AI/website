const Arrow = () => <span aria-hidden="true" className="ar-arrow">↗</span>;

const work = [
  { type: 'RESEARCH', date: 'VISHN-R001', title: 'Learning from outcomes, not assumptions.', copy: 'A bounded study of intervention, postcondition verification and recovery in a controlled environment.', href: '/research', visual: 'orbit' },
  { type: 'RESEARCH', date: 'EXP-004', title: 'When evidence is not independent.', copy: 'An evaluation of correlated sources, provenance grouping and the limits of apparent agreement.', href: '/research', visual: 'evidence' },
  { type: 'APPLIED SYSTEMS', date: 'VISHN OPERATIONS', title: 'A clearer view of operational exceptions.', copy: 'A review workflow that connects supplied business records to traceable findings and human decisions.', href: '/product', visual: 'operations' },
];

export function AnthropicStyleHome() {
  return <div className="ar-home">
    <section className="ar-hero">
      <div className="ar-hero-copy">
        <span className="ar-eyebrow">INDEPENDENT RESEARCH & ENGINEERING</span>
        <h1>Understanding intelligence.<br/><em>Building useful systems.</em></h1>
        <p>Vishn investigates how intelligent systems represent the world, reason from evidence, learn from outcomes and act reliably.</p>
        <div className="ar-hero-actions">
          <a className="ar-button" href="/research">Explore our research <Arrow /></a>
          <a className="ar-inline-link" href="/company">About Vishn <Arrow /></a>
        </div>
      </div>
      <div className="ar-hero-art" aria-label="Original abstract diagram of a connected intelligent system">
        <div className="ar-art-meta"><span>FIG. 01 / SYSTEMS INQUIRY</span><span>VISHN · 2026</span></div>
        <svg viewBox="0 0 760 500" role="img" aria-label="Connected layers of memory, reasoning, evaluation and action">
          <defs>
            <radialGradient id="v-core"><stop offset="0" stopColor="#d7a27e" stopOpacity=".7"/><stop offset="1" stopColor="#d7a27e" stopOpacity="0"/></radialGradient>
            <linearGradient id="v-line" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a65f43"/><stop offset="1" stopColor="#c6a17e"/></linearGradient>
          </defs>
          <circle cx="380" cy="245" r="180" fill="url(#v-core)" opacity=".55"/>
          <g fill="none" stroke="url(#v-line)" strokeWidth="1.2" opacity=".8">
            <ellipse cx="380" cy="245" rx="250" ry="100" transform="rotate(-27 380 245)"/>
            <ellipse cx="380" cy="245" rx="250" ry="100" transform="rotate(34 380 245)"/>
            <ellipse cx="380" cy="245" rx="160" ry="220" transform="rotate(73 380 245)"/>
            <circle cx="380" cy="245" r="132" strokeDasharray="2 8"/>
            <path d="M120 155 275 75 468 108 635 230 558 390 360 430 165 340Z"/>
            <path d="m120 155 240 275 198-40L468 108 275 75Z" opacity=".35"/>
          </g>
          <g fill="#9b5a40">
            <circle cx="120" cy="155" r="5"/><circle cx="275" cy="75" r="4"/><circle cx="468" cy="108" r="5"/><circle cx="635" cy="230" r="4"/><circle cx="558" cy="390" r="5"/><circle cx="360" cy="430" r="4"/><circle cx="165" cy="340" r="4"/>
          </g>
          <circle cx="380" cy="245" r="76" fill="#f7f5ef" stroke="#a65f43" strokeWidth="1.4"/>
          <circle cx="380" cy="245" r="59" fill="none" stroke="#c6a17e"/>
          <path d="M355 245h50M380 220v50" stroke="#9b5a40" strokeWidth="1.5"/>
          <g fill="#6e6256" fontFamily="DM Mono,monospace" fontSize="10" letterSpacing="1.5">
            <text x="72" y="132">MEMORY</text><text x="260" y="50">REASONING</text><text x="480" y="82">LEARNING</text><text x="638" y="211">CONTROL</text><text x="565" y="416">EVALUATION</text><text x="315" y="460">VERIFICATION</text>
          </g>
        </svg>
        <div className="ar-art-foot"><span>INTELLIGENCE AS A SYSTEM</span><span>V / 001</span></div>
      </div>
    </section>

    <section className="ar-intro">
      <div className="ar-intro-label"><span className="ar-eyebrow">THE QUESTION</span><span className="ar-index">01 / 03</span></div>
      <div className="ar-intro-content">
        <h2>What makes an intelligent system dependable?</h2>
        <p>Not fluency alone. A useful system must retain context, reason from evidence, coordinate work and verify whether its actions changed the world as intended.</p>
      </div>
      <div className="ar-principles">
        <article><span>01</span><h3>Understand</h3><p>Represent context, state, source and uncertainty.</p></article>
        <article><span>02</span><h3>Investigate</h3><p>Form hypotheses and test them against evidence.</p></article>
        <article><span>03</span><h3>Verify</h3><p>Check outcomes independently before accepting them.</p></article>
      </div>
    </section>

    <section className="ar-work">
      <div className="ar-section-head"><div><span className="ar-eyebrow">LATEST WORK</span><h2>Research, made inspectable.</h2></div><a className="ar-inline-link" href="/research">All research <Arrow /></a></div>
      <div className="ar-work-grid">{work.map((item, i) => <article className="ar-work-card" key={item.date}>
        <a className={'ar-work-visual ar-visual-' + item.visual} href={item.href} aria-label={item.title}>
          <span className="ar-visual-index">0{i + 1}</span>
          {i === 0 ? <div className="ar-orbit-art"><i/><i/><i/><b/></div> : i === 1 ? <div className="ar-evidence-art"><i/><i/><i/><i/><b/></div> : <div className="ar-process-art"><span>OBSERVE</span><b>→</b><span>INVESTIGATE</span><b>→</b><span>VERIFY</span></div>}
          <span className="ar-visual-caption">{item.type} / VISHN</span>
        </a>
        <div className="ar-card-meta"><span>{item.type}</span><span>{item.date}</span></div>
        <h3><a href={item.href}>{item.title}</a></h3><p>{item.copy}</p>
        <a className="ar-card-link" href={item.href}>Read the work <Arrow /></a>
      </article>)}</div>
    </section>

    <section className="ar-research-band">
      <div><span className="ar-eyebrow">RESEARCH PROGRAMMES</span><h2>Hard questions.<br/><em>Open methods.</em></h2></div>
      <div className="ar-research-copy"><p>We investigate the foundations of intelligent systems through explicit hypotheses, executable experiments and measured results. Methods, assumptions and limitations belong in the same record.</p><a className="ar-light-link" href="/research">Explore the research programme <Arrow /></a></div>
    </section>

    <section className="ar-applied">
      <div className="ar-applied-visual">
        <div className="ar-applied-meta"><span>APPLIED SYSTEMS / 001</span><span>BUSINESS OPERATIONS</span></div>
        <div className="ar-operating-loop"><div><small>01</small><b>Observe</b><span>Operational state</span></div><i>→</i><div><small>02</small><b>Investigate</b><span>Source evidence</span></div><i>→</i><div><small>03</small><b>Verify</b><span>Review outcome</span></div></div>
        <div className="ar-applied-foot"><span>BOUNDED WORKFLOW</span><span>HUMAN AUTHORITY</span></div>
      </div>
      <div className="ar-applied-copy"><span className="ar-eyebrow">APPLIED INTELLIGENCE</span><h2>Research that reaches real work.</h2><p>Vishn Operations applies this investigation to business processes. Its current public workflow examines supplied records, traces exceptions to evidence and prepares findings for human review.</p><a className="ar-inline-link" href="/product">Explore Vishn Operations <Arrow /></a><small>Current public capabilities are bounded and read-only. External actions and autonomous remediation are not enabled.</small></div>
    </section>

    <section className="ar-purpose"><span className="ar-eyebrow">OUR PURPOSE</span><h2>Make progress that can be examined.</h2><p>We publish what works, what fails and what remains unknown. Ambition matters. Evidence decides what we can claim.</p><a className="ar-button ar-button-light" href="/company">About Vishn <Arrow /></a></section>
  </div>;
}
