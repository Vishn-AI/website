const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const announcements = [
  {
    category: "RESEARCH",
    date: "RESEARCH PROGRAMME",
    title: "The foundations of dependable intelligent systems",
    copy: "A programme of research into persistent state, evidence-grounded decisions, coordination and verification in systems that act in changing environments.",
    href: "/research",
    visual: "research"
  },
  {
    category: "APPLIED SYSTEMS",
    date: "PRODUCT",
    title: "A system for investigating financial operations",
    copy: "A focused operational workflow that reconciles supplied records, identifies exceptions and prepares traceable findings for review.",
    href: "/product",
    visual: "operations"
  },
  {
    category: "METHODS",
    date: "ENGINEERING",
    title: "Reliability must be measured at the point of action",
    copy: "Our engineering work treats provenance, postconditions, recovery and independent evaluation as core system properties.",
    href: "/research#methods",
    visual: "methods"
  }
];

function ResearchVisual() {
  return <div className="vh-editorial-visual vh-visual-research" aria-label="Research visual: layered field notes and a systems diagram">
    <div className="vh-visual-paper"><span>VISHN / RESEARCH NOTE 001</span><div className="vh-visual-lines"><i/><i/><i/><i/><i/></div><div className="vh-visual-orbit"><b/><b/><b/><b/><b/></div><small>STATE / EVIDENCE / CONTROL</small></div>
  </div>;
}
function OperationsVisual() {
  return <div className="vh-editorial-visual vh-visual-operations" aria-label="Illustrative financial operations review interface">
    <div className="vh-case-window"><div className="vh-case-top"><span>|v⟩ / CASE REVIEW</span><span>READ ONLY</span></div><div className="vh-case-label">UNRECONCILED BALANCE</div><strong>₹18,420</strong><div className="vh-case-bars"><i/><i/><i/></div><div className="vh-case-foot"><span>RECORDS MATCHED</span><span>2 / 3</span></div></div>
  </div>;
}
function MethodsVisual() {
  return <div className="vh-editorial-visual vh-visual-methods" aria-label="Evidence verification and provenance visual">
    <div className="vh-method-grid"><div className="vh-method-cell vh-method-main"><span>01 / OBSERVATION</span><b>Source record</b><small>Origin · timestamp · authority</small></div><div className="vh-method-cell"><span>02 / ANALYSIS</span><b>Reconciliation</b><small>Rules · uncertainty</small></div><div className="vh-method-cell"><span>03 / CHECK</span><b>Postcondition</b><small>Independent evidence</small></div><div className="vh-method-line"/></div>
  </div>;
}

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-hero">
      <p className="vh-hero-kicker">INDEPENDENT RESEARCH & ENGINEERING</p>
      <h1>Researching intelligence.<br/>Building systems that <em>work.</em></h1>
      <p className="vh-hero-deck">Vishn is an independent research and engineering company studying how intelligent systems represent the world, reason from evidence and act reliably in complex environments.</p>
      <div className="vh-hero-links"><a href="/research">Explore our research <Arrow/></a><a href="/product">Explore |v⟩ <Arrow/></a></div>
    </section>

    <section className="vh-feature" aria-label="Featured work">
      <div className="vh-feature-art">
        <div className="vh-feature-art-meta"><span>FEATURED WORK</span><span>VISHN / 001</span></div>
        <div className="vh-feature-art-copy"><span>THE RESEARCH PROGRAMME</span><h2>Intelligence<br/>as a system.</h2><p>State. Evidence. Decision. Action.</p><a href="/research">Explore the programme <Arrow/></a></div>
        <div className="vh-feature-art-graphic" aria-hidden="true"><div className="vh-orbit vh-orbit-one"/><div className="vh-orbit vh-orbit-two"/><div className="vh-orbit vh-orbit-three"/><div className="vh-orbit-core"/><span className="vh-orbit-label label-a">MEMORY</span><span className="vh-orbit-label label-b">REASONING</span><span className="vh-orbit-label label-c">VERIFICATION</span></div>
      </div>
      <div className="vh-feature-caption"><span>RESEARCH / SYSTEMS INTELLIGENCE</span><span>AN OPEN PROGRAMME OF INVESTIGATION</span></div>
    </section>

    <section className="vh-announcements">
      <div className="vh-section-heading"><span>ANNOUNCEMENTS & CURRENT WORK</span><a href="/research">View all research <Arrow/></a></div>
      <div className="vh-announcement-list">
        {announcements.map((item, index) => <article className="vh-announcement" key={item.title}>
          <div className="vh-announcement-meta"><span>{item.category}</span><span>{item.date}</span></div>
          <div className="vh-announcement-copy"><h2><a href={item.href}>{item.title}</a></h2><p>{item.copy}</p><a className="vh-text-link" href={item.href}>Read more <Arrow/></a></div>
          <a className="vh-announcement-art" href={item.href} aria-label={item.title}>{item.visual === "research" ? <ResearchVisual/> : item.visual === "operations" ? <OperationsVisual/> : <MethodsVisual/>}</a>
        </article>)}
      </div>
    </section>

    <section className="vh-learn">
      <div className="vh-section-heading"><span>LEARN MORE</span><span>RESEARCH · SYSTEMS · COMPANY</span></div>
      <div className="vh-learn-grid">
        <a href="/research" className="vh-learn-card"><div className="vh-learn-mark vh-learn-mark-research"><span>R</span><i/><i/><i/></div><span>RESEARCH</span><h3>Questions about intelligence.</h3><p>Research directions, methods, experiments and evaluation records.</p><b>Explore research <Arrow/></b></a>
        <a href="/product" className="vh-learn-card"><div className="vh-learn-mark vh-learn-mark-product"><span>|v⟩</span><i/><i/><i/></div><span>PRODUCT</span><h3>Intelligence applied to operations.</h3><p>A working direction for evidence-led financial operations.</p><b>Explore |v⟩ <Arrow/></b></a>
        <a href="/company" className="vh-learn-card"><div className="vh-learn-mark vh-learn-mark-company"><span>V</span><i/><i/><i/></div><span>COMPANY</span><h3>An independent research effort.</h3><p>Our purpose, principles and approach to responsible engineering.</p><b>About Vishn <Arrow/></b></a>
      </div>
    </section>

    <section className="vh-mission">
      <div className="vh-mission-index">01 <span>/</span> 03</div>
      <div className="vh-mission-main"><span>OUR MISSION</span><h2>To advance the understanding and practice of intelligent systems.</h2></div>
      <div className="vh-mission-copy"><p>We investigate difficult questions, build systems that can be examined and publish results with their limitations. Our work is guided by evidence, not assertion.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
