import { BrandMark } from './components/BrandMark';

const Arrow = () => <span aria-hidden="true" className="vh-arrow">↗</span>;

const work = [
  { type: 'RESEARCH NOTE', ref: 'EXP-004', title: 'When evidence is not independent', body: 'A synthetic evaluation of provenance-aware grouping, including the conditions where it helps and where it loses information.', href: '/research' },
  { type: 'RESEARCH NOTE', ref: 'EXP-006', title: 'The cost of caution', body: 'A pilot that matched baseline error rates but abstained more often. The limitation is part of the result.', href: '/research' },
  { type: 'APPLIED SYSTEMS', ref: 'VISHN OPERATIONS', title: 'Financial exceptions, traced to source', body: 'A bounded workflow for reconciling supplied records and preparing source-linked cases for human review.', href: '/product' },
];

export function AnthropicStyleHome() {
  return <div className="vh-home">
    <section className="vh-hero">
      <div className="vh-hero-copy">
        <p className="vh-eyebrow">VISHN / INDEPENDENT RESEARCH & ENGINEERING</p>
        <h1>Intelligence for work that matters.</h1>
        <p className="vh-hero-deck">We research and build intelligent systems that understand context, reason from evidence, coordinate work and verify outcomes.</p>
        <div className="vh-hero-actions">
          <a className="vh-button" href="/product">Explore Vishn Operations <Arrow /></a>
          <a className="vh-link" href="/research">Our research <Arrow /></a>
        </div>
        <p className="vh-hero-note">Independent research. Practical systems. Evidence before claims.</p>
      </div>
      <div className="vh-hero-art" aria-label="Vishn identity mark and system diagram">
        <div className="vh-art-meta"><span>VISHN SYSTEMS / 001</span><span>CONTEXT · EVIDENCE · ACTION</span></div>
        <div className="vh-art-grid" />
        <div className="vh-art-orbit vh-art-orbit-a" />
        <div className="vh-art-orbit vh-art-orbit-b" />
        <div className="vh-art-mark"><BrandMark size={150} withWordmark={false} /></div>
        <span className="vh-art-node vh-art-node-a">01 / OBSERVE</span>
        <span className="vh-art-node vh-art-node-b">02 / REASON</span>
        <span className="vh-art-node vh-art-node-c">03 / VERIFY</span>
        <div className="vh-art-foot"><span>RESEARCH INTO WORKING SYSTEMS</span><span>V/001</span></div>
      </div>
    </section>

    <section className="vh-statement">
      <p className="vh-eyebrow">THE VISHN APPROACH</p>
      <div><h2>Build what can be tested.<br/>Trust what can be verified.</h2><p>Intelligence should do more than produce plausible answers. It should preserve context, make decisions traceable and remain accountable for what happens next.</p></div>
    </section>

    <section className="vh-feature">
      <div className="vh-feature-art">
        <div className="vh-feature-art-top"><span>APPLIED SYSTEM / 001</span><span>BUSINESS OPERATIONS</span></div>
        <div className="vh-flow">
          <div><small>01</small><b>Observe</b><span>Business state</span></div><i>→</i>
          <div><small>02</small><b>Investigate</b><span>Evidence</span></div><i>→</i>
          <div><small>03</small><b>Verify</b><span>Outcome</span></div>
        </div>
        <div className="vh-feature-art-bottom"><span>READ THE EVIDENCE</span><span>NO CLAIM WITHOUT PROOF</span></div>
      </div>
      <div className="vh-feature-copy">
        <p className="vh-eyebrow">VISHN OPERATIONS / APPLIED INTELLIGENCE</p>
        <h2>Business operations, followed through.</h2>
        <p>Our first commercial system focuses on operational exceptions: investigating records, identifying what remains unresolved and preparing evidence-backed next steps for human review.</p>
        <a className="vh-link" href="/product">Explore the product <Arrow /></a>
        <small>Current public workflows are bounded and read-only. Live external actions and autonomous remediation are not yet enabled.</small>
      </div>
    </section>

    <section className="vh-work">
      <div className="vh-section-heading"><div><p className="vh-eyebrow">RESEARCH & ENGINEERING</p><h2>Work in progress, in the open.</h2></div><a className="vh-link" href="/research">All research <Arrow /></a></div>
      <div className="vh-work-grid">{work.map((item, i) => <article className="vh-work-card" key={item.ref}>
        <div className="vh-work-art"><span>0{i + 1}</span><div className={'vh-work-motif motif-' + i}><i/><i/><i/><i/></div><small>{item.ref}</small></div>
        <div className="vh-work-meta"><span>{item.type}</span><span>{item.ref}</span></div>
        <h3>{item.title}</h3><p>{item.body}</p><a href={item.href}>Read the work <Arrow /></a>
      </article>)}</div>
    </section>

    <section className="vh-research-band">
      <div><p className="vh-eyebrow">INTELLIGENCE RESEARCH</p><h2>Understand the mechanism.<br/>Measure the result.</h2></div>
      <div><p>Vishn's research programme investigates memory, reasoning, learning, coordination and reliable action. We build experiments around explicit questions, deterministic baselines and held-out evaluation. A working prototype is not, by itself, evidence of a scientific breakthrough.</p><a className="vh-link vh-link-light" href="/research">Explore the research programme <Arrow /></a></div>
    </section>

    <section className="vh-principles">
      <div><p className="vh-eyebrow">HOW WE WORK</p><h2>Serious about evidence.<br/>Clear about limits.</h2></div>
      <div className="vh-principle-list">
        <article><span>01</span><div><h3>First principles</h3><p>Start with a concrete problem and a mechanism that can be inspected.</p></div></article>
        <article><span>02</span><div><h3>Measured progress</h3><p>Compare against baselines. Preserve failures, uncertainty and reproducibility.</p></div></article>
        <article><span>03</span><div><h3>Human authority</h3><p>Keep permissions, consequential decisions and production changes under explicit control.</p></div></article>
      </div>
    </section>

    <section className="vh-bottom">
      <div><p className="vh-eyebrow">VISHN / OPEN WORK</p><h2>Examine the work.<br/>Build what comes next.</h2></div>
      <div className="vh-bottom-links"><a href="/product">Explore Vishn Operations <Arrow /></a><a href="/research">Read research and experiments <Arrow /></a><a href="/contact">Discuss a pilot or collaboration <Arrow /></a></div>
    </section>
  </div>;
}
