const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const announcements = [
  { kind: "RESEARCH", date: "PROGRAMME / 001", title: "Intelligence must be examined through what it can reliably do.", copy: "A research programme on representation, memory, reasoning, coordination, adaptation and verified action.", href: "/research", action: "Explore the research" },
  { kind: "SYSTEMS", date: "VIDH / BUSINESS OPERATIONS", title: "From an operational question to an inspectable result.", copy: "VIDH investigates bounded business workflows, reconciles supplied records and produces source-linked findings for review.", href: "/product", action: "Explore VIDH" },
  { kind: "METHOD", date: "EVALUATION / STANDARD", title: "A result must be reproducible, inspectable and open to challenge.", copy: "We publish methods, baselines, limitations and failure analysis alongside the claims they support.", href: "/research#methods", action: "Read our methods" }
];

const resources = [
  { no: "01", tag: "RESEARCH", title: "Reasoning, memory and state.", copy: "How should a system represent a changing world, preserve what matters and reason when its knowledge is incomplete?", href: "/research", action: "Explore research", art: "orbit" },
  { no: "02", tag: "APPLICATION", title: "Intelligence applied to work.", copy: "VIDH applies bounded operational intelligence to records, exceptions and decisions that people need to inspect.", href: "/product", action: "Explore VIDH", art: "ledger" },
  { no: "03", tag: "EVALUATION", title: "Methods that make claims testable.", copy: "Protocols, baselines, ablations and failure analysis distinguish a working mechanism from a persuasive demonstration.", href: "/research#methods", action: "Read the methods", art: "method" },
  { no: "04", tag: "INSTITUTE", title: "An independent research programme.", copy: "A small research and engineering effort, grounded in implementation, explicit uncertainty and public evidence.", href: "/company", action: "About Vishn", art: "structure" }
];

function ResearchArtwork({ type }: { type: string }) {
  return <div className={`vh-artwork vh-artwork-${type}`} aria-hidden="true">
    <span className="vh-artwork-index">V / {type.toUpperCase()}</span>
    {type === "orbit" && <><svg viewBox="0 0 440 270"><g fill="none" stroke="currentColor" strokeWidth="1"><ellipse cx="220" cy="132" rx="164" ry="62" transform="rotate(-28 220 132)"/><ellipse cx="220" cy="132" rx="164" ry="62" transform="rotate(28 220 132)"/><ellipse cx="220" cy="132" rx="88" ry="124"/><path d="M32 132H408M220 12V254M78 40 362 224M362 40 78 224" opacity=".38"/><circle cx="220" cy="132" r="12" fill="currentColor"/><circle cx="86" cy="76" r="5" fill="currentColor"/><circle cx="353" cy="188" r="5" fill="currentColor"/><path d="M220 132 86 76M220 132 353 188" strokeDasharray="3 5"/></g></svg><span className="vh-artwork-stamp">FIG. 01 / STATE SPACE</span></>}
    {type === "ledger" && <><div className="vh-ledger"><i/><i/><i/><i/><i/><b/><b/><b/></div><span className="vh-collage-note">SOURCE / RECORD / TRACE</span></>}
    {type === "method" && <><div className="vh-method"><span>OBSERVE</span><b>→</b><span>REASON</span><b>→</b><span>VERIFY</span></div><span className="vh-method-orbit"/></>}
    {type === "structure" && <svg viewBox="0 0 440 270"><g fill="none" stroke="currentColor" strokeWidth="1"><path d="M220 24 74 104v112l146 31 146-31V104z"/><path d="M220 24v223M74 104l146 77 146-77M74 216l146-35 146 35"/><path d="m145 65 150 140M295 65 145 205" opacity=".4"/><circle cx="220" cy="24" r="6" fill="currentColor"/><circle cx="74" cy="104" r="6" fill="currentColor"/><circle cx="366" cy="104" r="6" fill="currentColor"/><circle cx="220" cy="181" r="6" fill="currentColor"/></g></svg>}
    <span className="vh-artwork-caption">INTELLIGENCE / SYSTEMS / EVIDENCE</span>
  </div>;
}

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-home-hero">
      <div className="vh-home-hero-grid">
        <div className="vh-home-hero-copy">
          <p className="vh-eyebrow">INDEPENDENT RESEARCH &amp; ENGINEERING</p>
          <h1><strong>Intelligence is more than an answer.</strong><br/><em>It is a system that must learn.</em></h1>
        </div>
        <div className="vh-home-hero-aside">
          <p>Vishn AI is an independent research and engineering company investigating how computational systems represent changing environments, reason from incomplete evidence, learn from experience and carry work through to verified outcomes. We turn research questions into working systems, then test what those systems can actually do.</p>
          <a className="vh-dark-link" href="/research">Explore our research <Arrow/></a>
        </div>
      </div>
      <div className="vh-hero-footnote"><span>REASONING / LEARNING / VERIFICATION</span><span>VISHN · EST. 2026</span></div>
    </section>

    <section className="vh-featured" aria-label="Featured research">
      <div className="vh-featured-panel">
        <div className="vh-featured-meta"><span>01 / RESEARCH PROGRAMME</span><span>THE QUESTION OF RELIABILITY</span></div>
        <div className="vh-featured-content">
          <div><p className="vh-eyebrow">A FOUNDATIONAL QUESTION</p><h2>What must a system understand before it can act?</h2><p>Reliable action depends on more than a plausible response. A system must maintain a coherent account of its environment, distinguish evidence from assumption, recognise uncertainty, select an appropriate next step and establish whether the intended result occurred. Each of these is a research problem in its own right.</p><a href="/research">Read the research programme <Arrow/></a></div>
          <div className="vh-featured-figure"><ResearchArtwork type="orbit"/></div>
        </div>
      </div>
    </section>

    <section className="vh-announcements">
      <div className="vh-section-head"><h2>Research and work</h2><a href="/research">All research <Arrow/></a></div>
      <div className="vh-announcement-list">{announcements.map((item) => <article className="vh-announcement" key={item.kind}>
        <div className="vh-announcement-meta"><span>{item.kind}</span><span>{item.date}</span></div>
        <div className="vh-announcement-copy"><h3><a href={item.href}>{item.title}</a></h3><p>{item.copy}</p><a className="vh-underlined-link" href={item.href}>{item.action} <Arrow/></a></div>
      </article>)}</div>
    </section>

    <section className="vh-learn">
      <div className="vh-section-head"><h2>Explore Vishn</h2><span>RESEARCH · SYSTEMS · METHODS</span></div>
      <div className="vh-resource-grid">{resources.map(item => <a className="vh-resource" href={item.href} key={item.no}>
        <ResearchArtwork type={item.art}/>
        <div className="vh-resource-meta"><span>{item.no} / {item.tag}</span><Arrow/></div>
        <h3>{item.title}</h3><p>{item.copy}</p><b>{item.action}</b>
      </a>)}</div>
    </section>

    <section className="vh-mission">
      <div className="vh-mission-inner"><p className="vh-eyebrow">OUR PURPOSE</p><h2>Understand the mechanisms. Test the systems. Publish what the evidence supports.</h2><p>We study the mechanisms behind intelligent behaviour, implement them as explicit systems and evaluate them against defined alternatives. We report the methods, assumptions, failures and limitations alongside every result. The ambition is large; the claims remain answerable to evidence.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
