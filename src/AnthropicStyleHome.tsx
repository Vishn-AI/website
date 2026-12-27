const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const work = [
  { number: "01", label: "RESEARCH", title: "How should intelligent systems represent and retain knowledge?", copy: "An open research programme examining persistent state, evidence, reasoning, coordination and verification. Proposals, experiments and results are distinguished explicitly.", href: "/research", action: "Explore research" },
  { number: "02", label: "ENGINEERING", title: "From a research question to a working system.", copy: "We build and evaluate systems against bounded operational tasks. Current product work is presented with its actual capabilities and limitations.", href: "/product", action: "Explore systems" },
  { number: "03", label: "METHOD", title: "A result must be inspectable.", copy: "Evidence, reproducibility, failure analysis and measured improvement are part of the engineering process—not claims added after the fact.", href: "/research#methods", action: "Read our methods" }
];

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-hero" aria-labelledby="vh-title">
      <div className="vh-identity">
        <img className="vh-hero-logo" src="/vishn-logo.webp" alt="Vishn official mark" />
        <h1 id="vh-title">V/SHN</h1>
      </div>
      <p className="vh-hero-kicker">INDEPENDENT RESEARCH &amp; ENGINEERING</p>
      <h2 className="vh-hero-statement">Understanding intelligence.<br/><em>Engineering what comes next.</em></h2>
      <p className="vh-hero-deck">Vishn is an independent research and engineering company investigating intelligent systems and building practical systems for consequential work.</p>
      <div className="vh-hero-links"><a href="/research">Research <Arrow/></a><a href="/product">Systems <Arrow/></a><a href="/contact">Evaluate VIDH <Arrow/></a></div>
    </section>

    <section className="vh-feature" aria-label="Our work">
      <div className="vh-feature-panel">
        <div className="vh-feature-meta"><span>VISHN</span><span>RESEARCH · ENGINEERING · EVALUATION</span></div>
        <div className="vh-feature-copy"><p>THE WORK</p><h2>Ideas are not<br/>the evidence.</h2><span>We build. We test. We publish what the work supports.</span><a href="/research">Explore the research programme <Arrow/></a></div>
        <div className="vh-feature-index" aria-hidden="true"><span>01</span><i/><span>02</span><i/><span>03</span></div>
      </div>
      <div className="vh-feature-caption"><span>AN INDEPENDENT RESEARCH AND ENGINEERING EFFORT</span><span>VISHN / INDIA</span></div>
    </section>

    <section className="vh-work">
      <div className="vh-section-heading"><span>RESEARCH &amp; ENGINEERING</span><a href="/research">View the research programme <Arrow/></a></div>
      <div className="vh-work-list">{work.map(item => <article className="vh-work-item" key={item.number}>
        <div className="vh-work-meta"><span>{item.number}</span><span>{item.label}</span></div>
        <div className="vh-work-copy"><h2><a href={item.href}>{item.title}</a></h2><p>{item.copy}</p><a className="vh-text-link" href={item.href}>{item.action} <Arrow/></a></div>
      </article>)}</div>
    </section>

    <section className="vh-learn">
      <div className="vh-section-heading"><span>EXPLORE VISHN</span><span>OUR WORK AND ORGANISATION</span></div>
      <div className="vh-learn-grid">
        <a href="/research" className="vh-learn-card"><span>01 / RESEARCH</span><h3>Questions worth investigating.</h3><p>Research directions, methods, experiments and evaluation records.</p><b>Explore research <Arrow/></b></a>
        <a href="/product" className="vh-learn-card"><span>02 / SYSTEMS</span><h3>Research put to work.</h3><p>Our current applied systems work, with capabilities and boundaries stated plainly.</p><b>Explore systems <Arrow/></b></a>
        <a href="/company" className="vh-learn-card"><span>03 / COMPANY</span><h3>An independent effort.</h3><p>Our purpose, principles and approach to responsible engineering.</p><b>About Vishn <Arrow/></b></a>
      </div>
    </section>

    <section className="vh-mission">
      <div className="vh-mission-label">OUR PRINCIPLE</div>
      <h2>Build only what can be examined. Claim only what can be demonstrated.</h2>
      <div className="vh-mission-copy"><p>We investigate difficult questions, implement testable systems and report results with their assumptions and limitations. Evidence comes before assertion.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
