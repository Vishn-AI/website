import { BrandMark } from './components/BrandMark';

const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const research = [
  { type: 'RESEARCH', date: 'EXPERIMENT 004', title: 'When correlated evidence produces a false majority', body: 'An evaluation of provenance-aware evidence grouping, with the conditions where it helps and where it loses useful information.', href: '/research' },
  { type: 'RESEARCH', date: 'EXPERIMENT 006', title: 'The cost of caution in uncertain systems', body: 'A pilot that matched baseline error rates but abstained more often. We report the underperformance and its limits.', href: '/research' },
  { type: 'ENGINEERING', date: 'VISHN OPERATIONS', title: 'Financial exceptions, traced to their source', body: 'A bounded workflow for reconciling supplied records and preparing source-linked cases for human review.', href: '/product' },
];

const learn = [
  { label: 'Research', title: 'Questions, methods and experimental results', href: '/research' },
  { label: 'Systems', title: 'Applied intelligence for business operations', href: '/product' },
  { label: 'Principles', title: 'How we evaluate, verify and report our work', href: '/company' },
  { label: 'Company', title: 'The people and purpose behind Vishn', href: '/company' },
];

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-intro">
      <div className="vh-intro-title">
        <p className="vh-eyebrow">VISHN / INDEPENDENT RESEARCH & ENGINEERING</p>
        <h1>Building intelligent systems for work that matters.</h1>
      </div>
      <div className="vh-intro-copy">
        <p>We research and build systems that understand operational context, reason from evidence, coordinate specialised work and verify outcomes.</p>
        <a className="vh-link" href="/research">Explore our research <Arrow /></a>
      </div>
    </section>

    <section className="vh-feature">
      <div className="vh-feature-art" aria-label="Abstract illustration of a coordinated intelligence system">
        <div className="vh-feature-art-head"><span>VISHN SYSTEMS / 001</span><span>CONTEXT → ACTION → VERIFICATION</span></div>
        <div className="vh-system-orbit vh-orbit-a" /><div className="vh-system-orbit vh-orbit-b" />
        <div className="vh-system-core"><BrandMark size={54} withWordmark={false}/><span>VISHN</span></div>
        <div className="vh-system-node vh-node-a">CONTEXT <i>01</i></div>
        <div className="vh-system-node vh-node-b">EVIDENCE <i>02</i></div>
        <div className="vh-system-node vh-node-c">COORDINATION <i>03</i></div>
        <div className="vh-system-node vh-node-d">VERIFICATION <i>04</i></div>
        <div className="vh-feature-art-foot"><span>AN OPERATIONAL INTELLIGENCE SYSTEM</span><span>V/001</span></div>
      </div>
      <div className="vh-feature-copy">
        <p className="vh-eyebrow">FEATURED / APPLIED SYSTEMS</p>
        <h2>Intelligence that follows work through to a verifiable result.</h2>
        <p>Vishn Operations applies our research to bounded business workflows. Its current public evaluation focuses on financial exceptions: reconciling supplied records, tracing discrepancies and preparing findings for human review.</p>
        <a className="vh-button" href="/product">Explore the system <Arrow /></a>
        <small>Current scope is limited to documented workflows. No autonomous external actions are implied.</small>
      </div>
    </section>

    <section className="vh-news">
      <div className="vh-section-heading"><div><p className="vh-eyebrow">LATEST WORK</p><h2>Research and engineering</h2></div><a className="vh-link" href="/research">All research <Arrow /></a></div>
      <div className="vh-news-grid">{research.map((item, i) => <article className="vh-news-card" key={item.date}>
        <div className="vh-news-art" data-index={i}><span>0{i + 1}</span><div className={'vh-motif vh-motif-' + i}>{i === 0 ? <><i/><i/><i/></> : i === 1 ? <><i/><i/><i/><i/></> : <><i/><i/><i/><i/><i/></>}</div><small>{item.date}</small></div>
        <div className="vh-news-meta"><span>{item.type}</span><span>{item.date}</span></div>
        <h3>{item.title}</h3><p>{item.body}</p><a href={item.href}>Read more <Arrow /></a>
      </article>)}</div>
    </section>

    <section className="vh-learn">
      <div className="vh-learn-intro"><p className="vh-eyebrow">EXPLORE VISHN</p><h2>Independent research. Working systems. Open evidence.</h2><p>Our work moves between foundational questions and practical systems. We publish what has been tested, what remains uncertain and what still needs to be built.</p></div>
      <div className="vh-learn-list">{learn.map((item, i) => <a href={item.href} key={item.label}><span className="vh-learn-number">0{i + 1}</span><span className="vh-learn-text"><b>{item.label}</b><small>{item.title}</small></span><Arrow /></a>)}</div>
    </section>

    <section className="vh-mission">
      <p className="vh-eyebrow">OUR PURPOSE</p>
      <h2>Make intelligence useful, inspectable and accountable.</h2>
      <p>We build from first principles, test against explicit baselines and keep the limits of each result visible. A demonstration is not evidence of a general capability.</p>
      <a className="vh-link" href="/company">How we work <Arrow /></a>
    </section>

    <section className="vh-bottom">
      <div><p className="vh-eyebrow">VISHN / OPEN WORK</p><h2>Examine the work.<br/>Follow what comes next.</h2></div>
      <div className="vh-bottom-links"><a href="/research">Research & experiments <Arrow /></a><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Source code <Arrow /></a><a href="/contact">Contact <Arrow /></a></div>
    </section>
  </div>;
}
