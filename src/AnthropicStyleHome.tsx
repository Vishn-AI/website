const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const announcements = [
  { kind: "RESEARCH", date: "RESEARCH PROGRAMME", title: "Can an intelligent system act reliably when the world changes?", copy: "An open programme on persistent state, evidence, decisions, coordination and verification.", href: "/research", action: "Read the programme" },
  { kind: "ENGINEERING", date: "VIDH / CURRENT SYSTEM", title: "Operational work, with evidence attached.", copy: "VIDH investigates bounded business workflows and produces reviewable findings from public pages and supplied records.", href: "/product", action: "Explore VIDH" },
  { kind: "METHOD", date: "EVALUATION STANDARD", title: "A demonstration is not a result.", copy: "Protocols, baselines, reproducibility, failure analysis and explicit limitations shape every public claim.", href: "/research#methods", action: "Read our methods" }
];

const resources = [
  { no: "01", tag: "RESEARCH", title: "Questions worth investigating.", copy: "Research directions, experiments, methods and the limits of current evidence.", href: "/research", action: "Explore research", art: "orbit" },
  { no: "02", tag: "SYSTEMS", title: "Research put to work.", copy: "The applied systems we are building, what they do and what they cannot yet do.", href: "/product", action: "Explore VIDH", art: "ledger" },
  { no: "03", tag: "METHOD", title: "Make the work inspectable.", copy: "How we define a question, test a mechanism and report what the evidence supports.", href: "/research#methods", action: "Read our methods", art: "method" },
  { no: "04", tag: "COMPANY", title: "An independent effort.", copy: "Our purpose, working principles and approach to responsible engineering.", href: "/company", action: "About Vishn", art: "structure" }
];

function ResearchArtwork({ type }: { type: string }) {
  return <div className={`vh-artwork vh-artwork-${type}`} aria-hidden="true">
    <span className="vh-artwork-index">V / {type.toUpperCase()}</span>
    {type === "orbit" && <svg viewBox="0 0 360 220"><g fill="none" stroke="currentColor" strokeWidth="1"><ellipse cx="180" cy="110" rx="128" ry="48" transform="rotate(-28 180 110)"/><ellipse cx="180" cy="110" rx="128" ry="48" transform="rotate(28 180 110)"/><ellipse cx="180" cy="110" rx="68" ry="96"/><circle cx="180" cy="110" r="8" fill="currentColor"/><circle cx="75" cy="68" r="4" fill="currentColor"/><circle cx="281" cy="151" r="4" fill="currentColor"/></g></svg>}
    {type === "ledger" && <div className="vh-ledger"><i/><i/><i/><i/><i/><b/><b/><b/></div>}
    {type === "method" && <div className="vh-method"><span>OBSERVE</span><b>→</b><span>REASON</span><b>→</b><span>VERIFY</span></div>}
    {type === "structure" && <svg viewBox="0 0 360 220"><g fill="none" stroke="currentColor" strokeWidth="1"><path d="M180 35 75 92v90l105 23 105-23V92z"/><path d="M180 35v170M75 92l105 56 105-56M75 182l105-34 105 34"/><circle cx="180" cy="35" r="5" fill="currentColor"/><circle cx="75" cy="92" r="5" fill="currentColor"/><circle cx="285" cy="92" r="5" fill="currentColor"/><circle cx="180" cy="148" r="5" fill="currentColor"/></g></svg>}
    <span className="vh-artwork-caption">INTELLIGENCE / SYSTEMS / EVIDENCE</span>
  </div>;
}

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-home-hero">
      <div className="vh-home-hero-grid">
        <div className="vh-home-hero-copy">
          <p className="vh-eyebrow">INDEPENDENT RESEARCH &amp; ENGINEERING</p>
          <h1>Researching intelligence.<br/><em>Engineering what comes next.</em></h1>
        </div>
        <div className="vh-home-hero-aside">
          <p>Vishn is an independent research and engineering company investigating intelligent systems and building practical systems for consequential work.</p>
          <a className="vh-dark-link" href="/research">Explore our work <Arrow/></a>
        </div>
      </div>
    </section>

    <section className="vh-featured" aria-label="Featured research">
      <div className="vh-featured-panel">
        <div className="vh-featured-meta"><span>FEATURED / RESEARCH</span><span>VISHN · 001</span></div>
        <div className="vh-featured-content">
          <div><p className="vh-eyebrow">THE CENTRAL QUESTION</p><h2>What makes an intelligent system reliable?</h2><p>Not a fluent answer. A system that can maintain state, work from evidence, act within boundaries and verify what changed.</p><a href="/research">Read the research programme <Arrow/></a></div>
          <div className="vh-featured-figure"><ResearchArtwork type="orbit"/></div>
        </div>
      </div>
    </section>

    <section className="vh-announcements">
      <div className="vh-section-head"><h2>From Vishn</h2><a href="/research">All research <Arrow/></a></div>
      <div className="vh-announcement-list">{announcements.map((item) => <article className="vh-announcement" key={item.kind}>
        <div className="vh-announcement-meta"><span>{item.kind}</span><span>{item.date}</span></div>
        <div className="vh-announcement-copy"><h3><a href={item.href}>{item.title}</a></h3><p>{item.copy}</p><a className="vh-underlined-link" href={item.href}>{item.action} <Arrow/></a></div>
      </article>)}</div>
    </section>

    <section className="vh-learn">
      <div className="vh-section-head"><h2>Learn more</h2><span>RESEARCH · SYSTEMS · COMPANY</span></div>
      <div className="vh-resource-grid">{resources.map(item => <a className="vh-resource" href={item.href} key={item.no}>
        <ResearchArtwork type={item.art}/>
        <div className="vh-resource-meta"><span>{item.no} / {item.tag}</span><Arrow/></div>
        <h3>{item.title}</h3><p>{item.copy}</p><b>{item.action}</b>
      </a>)}</div>
    </section>

    <section className="vh-mission">
      <div className="vh-mission-inner"><p className="vh-eyebrow">OUR MISSION</p><h2>Build what can be examined. Claim only what can be demonstrated.</h2><p>We investigate difficult questions, implement testable systems and report results with their assumptions and limitations. Evidence comes before assertion.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
