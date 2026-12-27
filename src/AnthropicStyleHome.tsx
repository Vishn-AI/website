const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const announcements = [
  { category: "RESEARCH", date: "RESEARCH PROGRAMME", title: "The foundations of dependable intelligent systems", copy: "A research programme examining how systems represent state, reason under uncertainty, coordinate specialised work and verify outcomes.", href: "/research", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85", alt: "Scientific laboratory glassware and research equipment" },
  { category: "APPLIED SYSTEMS", date: "PRODUCT", title: "From operational records to reviewable decisions", copy: "A bounded business-operations workflow for investigating exceptions, tracing evidence and preparing work for human review.", href: "/product", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85", alt: "Business analytics displayed on a computer screen" },
  { category: "METHODS", date: "ENGINEERING", title: "Evaluation is part of the system", copy: "We treat baselines, reproducibility, failure analysis and postcondition checks as core engineering requirements.", href: "/research#methods", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85", alt: "Close view of a printed circuit board" },
];

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-hero">
      <div className="vh-hero-kicker">INDEPENDENT RESEARCH & ENGINEERING</div>
      <h1>Intelligence is more than a model.<br/><em>It is a system.</em></h1>
      <p className="vh-hero-deck">Vishn is an independent research and engineering company investigating the foundations of intelligent systems — and building practical systems for consequential work.</p>
      <div className="vh-hero-links"><a href="/research">Explore research <Arrow /></a><a href="/product">Explore the product <Arrow /></a></div>
    </section>

    <section className="vh-feature">
      <a className="vh-feature-image" href="/research" aria-label="Explore Vishn research">
        <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=2400&q=90" alt="A research laboratory with scientific equipment" />
        <span className="vh-feature-index">VISHN / RESEARCH</span>
        <span className="vh-feature-title">Understanding<br/>intelligence<br/><i>from first principles.</i></span>
        <span className="vh-feature-action">Explore the research programme <Arrow /></span>
      </a>
      <div className="vh-feature-caption"><span>RESEARCH PROGRAMME</span><span>REPRESENTATION · REASONING · ADAPTATION · VERIFICATION</span></div>
    </section>

    <section className="vh-announcements">
      <div className="vh-section-heading"><span>01 / CURRENT WORK</span><a href="/research">All research and work <Arrow /></a></div>
      <div className="vh-announcement-list">
        {announcements.map((item, index) => <article className="vh-announcement" key={item.title}>
          <div className="vh-announcement-meta"><span>{item.category}</span><span>{item.date}</span></div>
          <div className="vh-announcement-copy"><span className="vh-announcement-number">0{index + 1}</span><h2><a href={item.href}>{item.title}</a></h2><p>{item.copy}</p><a className="vh-text-link" href={item.href}>Read more <Arrow /></a></div>
          <a className="vh-announcement-image" href={item.href} aria-label={item.title}><img src={item.image} alt={item.alt} loading="lazy"/></a>
        </article>)}
      </div>
    </section>

    <section className="vh-principles">
      <div className="vh-principles-head"><span>02 / HOW WE WORK</span><h2>Build carefully.<br/><i>Measure honestly.</i></h2></div>
      <div className="vh-principles-grid">
        <article><span>01</span><h3>Research as a discipline</h3><p>Questions are made explicit. Methods are documented. Results are compared with baselines and prior work.</p></article>
        <article><span>02</span><h3>Engineering as evidence</h3><p>Ideas are implemented, tested and examined under stated conditions. A prototype is not presented as a validated system.</p></article>
        <article><span>03</span><h3>Reliability by verification</h3><p>Systems preserve provenance, expose uncertainty and check whether an operation achieved its intended postcondition.</p></article>
      </div>
    </section>

    <section className="vh-learn">
      <div className="vh-section-heading"><span>03 / EXPLORE VISHN</span><span>RESEARCH · PRODUCT · COMPANY</span></div>
      <div className="vh-learn-grid">
        <a href="/research" className="vh-learn-card"><div className="vh-learn-image"><img src="https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1200&q=85" alt="A scientific instrument in a research environment" loading="lazy"/></div><span>RESEARCH</span><h3>Questions worth investigating.</h3><p>Research directions, experimental methods and evaluation records.</p><b>Explore research <Arrow /></b></a>
        <a href="/product" className="vh-learn-card"><div className="vh-learn-image"><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85" alt="Data visualisation on a monitor" loading="lazy"/></div><span>PRODUCT</span><h3>Intelligence applied to work.</h3><p>A product direction focused on business operations and verifiable execution.</p><b>Explore the product <Arrow /></b></a>
        <a href="/company" className="vh-learn-card"><div className="vh-learn-image"><img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85" alt="Earth at night viewed from space" loading="lazy"/></div><span>COMPANY</span><h3>An independent research effort.</h3><p>Our purpose, working principles and approach to open research.</p><b>About Vishn <Arrow /></b></a>
      </div>
    </section>

    <section className="vh-mission">
      <div><span>OUR PURPOSE</span><h2>Advance the understanding<br/>and practice of intelligence.</h2></div>
      <p>We publish methods, results and limitations. We build systems that can be examined. We do not ask an audience to accept a claim that the evidence cannot support.</p>
    </section>
  </div>;
}
