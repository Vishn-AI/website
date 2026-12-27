import { cloudReference } from './assets/cloudReference';

const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const directions = [
  {
    number: '01',
    label: 'REPRESENTATION',
    title: 'State, memory and context',
    copy: 'How can an intelligent system preserve the information that matters, track where it came from and represent uncertainty without losing the thread?',
    href: '/research',
    action: 'Explore the research'
  },
  {
    number: '02',
    label: 'REASONING',
    title: 'Evidence and verification',
    copy: 'How should a system test its conclusions, detect contradictions and establish whether an operation has actually achieved its intended result?',
    href: '/research#methods',
    action: 'Read our methods'
  },
  {
    number: '03',
    label: 'ENGINEERING',
    title: 'Intelligence in operation',
    copy: 'We translate research questions into bounded systems, evaluate them against explicit conditions and publish the limits of what has been demonstrated.',
    href: '/product',
    action: 'Explore VIDH'
  }
];

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-hero" aria-labelledby="vh-title">
      <div className="vh-hero-topline">
        <span>INDEPENDENT RESEARCH &amp; ENGINEERING</span>
        <span>HYDERABAD · INDIA</span>
      </div>
      <div className="vh-hero-grid">
        <div className="vh-hero-main">
          <h1 id="vh-title"><strong>Researching intelligence.</strong> <em>Building systems that work.</em></h1>
          <p className="vh-hero-deck">Vishn is an independent research and engineering effort investigating intelligent systems and translating that work into practical systems for consequential operations.</p>
          <div className="vh-hero-actions">
            <a className="vh-button vh-button-dark" href="/research">Explore research <Arrow /></a>
            <a className="vh-inline-link" href="/product">Explore VIDH <Arrow /></a>
          </div>
        </div>
        <aside className="vh-hero-aside">
          <span className="vh-aside-index">OUR APPROACH / 001</span>
          <p>We study how systems represent information, reason from evidence, coordinate work and verify outcomes.</p>
          <p>We publish what works, what fails and what remains unknown.</p>
        </aside>
      </div>
    </section>

    <section className="vh-feature" aria-labelledby="vh-feature-title">
      <div className="vh-feature-art">
        <img src={cloudReference} alt="Founder-supplied atmospheric cloud study" />
        <span className="vh-art-index">VISHN / FIELD NOTE 001</span>
      </div>
      <div className="vh-feature-copy">
        <div className="vh-feature-meta"><span>THE WORK</span><span>RESEARCH · ENGINEERING · EVALUATION</span></div>
        <h2 id="vh-feature-title">Ideas are a beginning.<br/><em>Evidence is the work.</em></h2>
        <p>Research becomes meaningful when its claims survive implementation, measurement and scrutiny. That is the standard we work toward.</p>
        <a className="vh-inline-link" href="/research">Inside the research programme <Arrow /></a>
      </div>
      <div className="vh-feature-caption"><span>Atmospheric study supplied by the founder</span><span>VISHN / INDIA</span></div>
    </section>

    <section className="vh-directions" aria-labelledby="vh-directions-title">
      <div className="vh-section-head">
        <div><span className="vh-eyebrow">RESEARCH &amp; ENGINEERING</span><h2 id="vh-directions-title">Questions worth working on.</h2></div>
        <p>Our work focuses on the mechanisms behind dependable intelligent systems.</p>
      </div>
      <div className="vh-direction-list">{directions.map(item => <article className="vh-direction" key={item.number}>
        <div className="vh-direction-meta"><span>{item.number}</span><span>{item.label}</span></div>
        <div className="vh-direction-body"><h3><a href={item.href}>{item.title}</a></h3><p>{item.copy}</p><a className="vh-text-link" href={item.href}>{item.action} <Arrow /></a></div>
      </article>)}</div>
    </section>

    <section className="vh-system-band">
      <div className="vh-system-heading"><span className="vh-eyebrow">APPLIED SYSTEMS / VIDH</span><span className="vh-system-status">BOUNDED EVALUATION</span></div>
      <div className="vh-system-grid">
        <div><h2>Research, applied to business operations.</h2><p>VIDH is an applied system for reviewing supplied operational and financial records. Its current workflows focus on reconciliation, exception analysis and evidence-linked findings prepared for human review.</p><a className="vh-button vh-button-light" href="/product">Examine the system <Arrow /></a></div>
        <div className="vh-system-note"><span>01 / CURRENT SCOPE</span><strong>Financial reconciliation</strong><i></i><strong>Exception review</strong><i></i><strong>Evidence-linked findings</strong><small>Read-only evaluation. No autonomous external actions or claims of recovered revenue.</small></div>
      </div>
    </section>

    <section className="vh-principle">
      <span className="vh-eyebrow">A WORKING PRINCIPLE</span>
      <h2>Build only what can be examined. Claim only what can be demonstrated.</h2>
      <div className="vh-principle-copy"><p>We investigate difficult questions, implement testable systems and report results with their assumptions and limitations. Evidence comes before assertion.</p><a className="vh-inline-link" href="/company">About Vishn <Arrow /></a></div>
    </section>
  </div>;
}
