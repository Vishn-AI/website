const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;
const researchPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Lab-notebook-python-simulation.jpg/960px-Lab-notebook-python-simulation.jpg";

const announcements = [
  { kind: "RESEARCH", ref: "PROGRAMME / 001", title: "How can an intelligent system maintain a reliable model of the world?", copy: "We investigate persistent state, evidence, decisions, coordination and verified action.", href: "/research", action: "Explore the research" },
  { kind: "SYSTEMS", ref: "VIDH / BUSINESS OPERATIONS", title: "Put operational questions against real evidence.", copy: "VIDH examines bounded business workflows and produces source-linked findings for human review.", href: "/product", action: "Explore VIDH" },
  { kind: "METHOD", ref: "EVALUATION / STANDARD", title: "A result is only as strong as its method.", copy: "Protocols, baselines, limitations and failure analysis stay attached to every research claim.", href: "/research#methods", action: "Read our methods" }
];

const resources = [
  { no: "01", tag: "RESEARCH", title: "The foundations of intelligence.", copy: "Questions and experiments about systems that maintain context and act reliably.", href: "/research", action: "Explore research", art: "orbit" },
  { no: "02", tag: "APPLICATION", title: "Intelligence in operation.", copy: "A working business-operations workspace, with current capabilities stated plainly.", href: "/product", action: "Explore VIDH", art: "ledger" },
  { no: "03", tag: "EVALUATION", title: "Evidence before assertion.", copy: "Protocols, baselines and verification standards for intelligent systems.", href: "/research#methods", action: "Read the methods", art: "method" },
  { no: "04", tag: "COMPANY", title: "An independent research effort.", copy: "Our purpose, principles and approach to accountable engineering.", href: "/company", action: "About Vishn", art: "structure" }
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

function ResearchCollage() {
  return <figure className="vh-research-collage">
    <div className="vh-research-photo-frame"><img src={researchPhoto} alt="A computational research notebook beside a computer displaying a text editor" loading="lazy" /></div>
    <div className="vh-research-collage-note"><span>FIELD NOTE / 001</span><span>COMPUTATIONAL RESEARCH</span></div>
    <figcaption>Research notebook and code. Photo by <a href="https://commons.wikimedia.org/wiki/File:Lab-notebook-python-simulation.jpg" target="_blank" rel="noreferrer">MikeRun</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>; cropped.</figcaption>
  </figure>;
}

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-home-hero">
      <div className="vh-home-hero-grid">
        <div className="vh-home-hero-copy">
          <p className="vh-eyebrow">INDEPENDENT RESEARCH &amp; ENGINEERING</p>
          <h1>Understanding intelligence.<br/><em>Building systems that work.</em></h1>
        </div>
        <div className="vh-home-hero-aside">
          <p>Vishn studies the mechanisms behind intelligent systems and builds software to test them in consequential work.</p>
          <a className="vh-dark-link" href="/research">Explore our research <Arrow/></a>
        </div>
      </div>
      <div className="vh-hero-footnote"><span>RESEARCH / ENGINEERING / EVIDENCE</span><span>INDEPENDENT / 2026</span></div>
    </section>

    <section className="vh-featured" aria-label="Featured research">
      <div className="vh-featured-panel">
        <div className="vh-featured-meta"><span>01 / RESEARCH PROGRAMME</span><span>INTELLIGENCE AS A SYSTEM</span></div>
        <div className="vh-featured-content">
          <div className="vh-featured-copy"><p className="vh-eyebrow">THE CENTRAL QUESTION</p><h2>What allows an intelligent system to act reliably?</h2><p>It must maintain state, reason from evidence, coordinate work and verify the consequences of its actions. We study these mechanisms as testable engineering and scientific problems.</p><a href="/research">Read the research programme <Arrow/></a></div>
          <ResearchCollage/>
        </div>
      </div>
    </section>

    <section className="vh-announcements">
      <div className="vh-section-head"><h2>What we are working on</h2><a href="/research">Research programme <Arrow/></a></div>
      <div className="vh-announcement-list">{announcements.map((item) => <article className="vh-announcement" key={item.kind}>
        <div className="vh-announcement-meta"><span>{item.kind}</span><span>{item.ref}</span></div>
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
      <div className="vh-mission-inner"><p className="vh-eyebrow">OUR PURPOSE</p><h2>Understand the mechanisms. Build the systems. Publish the evidence.</h2><p>We investigate difficult questions, implement testable systems and report results with their assumptions, methods and limitations. Evidence determines what we claim.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
