const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;
const researchPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Lab-notebook-python-simulation.jpg/960px-Lab-notebook-python-simulation.jpg";

const announcements = [
  { kind: "RESEARCH", ref: "PROGRAMME / 001", title: "Intelligence must be examined through what it can reliably do.", copy: "A research programme on representation, memory, reasoning, coordination, adaptation and verified action.", href: "/research", action: "Explore the research" },
  { kind: "SYSTEMS", ref: "VIDH / BUSINESS OPERATIONS", title: "Put operational questions against real evidence.", copy: "VIDH examines bounded business workflows and produces source-linked findings for human review.", href: "/product", action: "Explore VIDH" },
  { kind: "METHOD", ref: "EVALUATION / STANDARD", title: "A result must be reproducible, inspectable and open to challenge.", copy: "We publish methods, baselines, limitations and failure analysis alongside the claims they support.", href: "/research#methods", action: "Read our methods" }
];

const resources = [
  { no: "01", tag: "RESEARCH", title: "Reasoning, memory and state.", copy: "How should a system represent a changing world, preserve what matters and reason when its knowledge is incomplete?", href: "/research", action: "Explore research", art: "orbit" },
  { no: "02", tag: "APPLICATION", title: "Intelligence applied to work.", copy: "VIDH applies bounded operational intelligence to records, exceptions and decisions that people need to inspect.", href: "/product", action: "Explore VIDH", art: "ledger" },
  { no: "03", tag: "EVALUATION", title: "Methods that make claims testable.", copy: "Protocols, baselines, ablations and failure analysis distinguish a working mechanism from a persuasive demonstration.", href: "/research#methods", action: "Read the methods", art: "method" },
  { no: "04", tag: "COMPANY", title: "An independent research programme.", copy: "A research and engineering effort grounded in implementation, explicit uncertainty and public evidence.", href: "/company", action: "About Vishn", art: "structure" }
];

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
          <h1>Intelligence is more than an answer.<br/><em>It is a system that must learn.</em></h1>
        </div>
        <div className="vh-home-hero-aside">
          <p>Vishn AI is an independent research and engineering company investigating how computational systems represent changing environments, reason from incomplete evidence, learn from experience and carry work through to verified outcomes. We turn research questions into working systems, then test what those systems can actually do.</p>
          <a className="vh-dark-link" href="/research">Explore our research <Arrow/></a>
        </div>
      </div>
      <div className="vh-hero-footnote"><span>REASONING / LEARNING / VERIFICATION</span><span>INDEPENDENT / 2026</span></div>
    </section>

    <section className="vh-featured" aria-label="Featured research">
      <div className="vh-featured-panel">
        <div className="vh-featured-meta"><span>01 / RESEARCH PROGRAMME</span><span>INTELLIGENCE AS A SYSTEM</span></div>
        <div className="vh-featured-content">
          <div className="vh-featured-copy"><p className="vh-eyebrow">THE CENTRAL QUESTION</p><h2>What must a system understand before it can act?</h2><p>Reliable action depends on more than a plausible response. A system must maintain a coherent account of its environment, distinguish evidence from assumption, recognise uncertainty, select an appropriate next step and establish whether the intended result occurred. Each of these is a research problem in its own right.</p><a href="/research">Read the research programme <Arrow/></a></div>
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
        <div className="vh-resource-number" aria-hidden="true">{item.no}</div>
        <div className="vh-resource-meta"><span>{item.no} / {item.tag}</span><Arrow/></div>
        <h3>{item.title}</h3><p>{item.copy}</p><b>{item.action}</b>
      </a>)}</div>
    </section>

    <section className="vh-mission">
      <div className="vh-mission-inner"><p className="vh-eyebrow">OUR PURPOSE</p><h2>Understand the mechanisms. Test the systems. Publish what the evidence supports.</h2><p>We study the mechanisms behind intelligent behaviour, implement them as explicit systems and evaluate them against defined alternatives. We report the methods, assumptions, failures and limitations alongside every result. The ambition is large; the claims remain answerable to evidence.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
