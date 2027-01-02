import { ArrowMark } from './components/ArrowMark';
const Arrow = () => <ArrowMark/>;
export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-hero">
      <h1 className="vh-home-truth">Research into intelligence, and the systems that make it possible.</h1>
      <p className="vh-home-introduction">Vishn is an independent research initiative studying the mathematical and computational foundations of intelligent systems. We investigate how systems represent the world, reason from evidence, learn reusable methods and act—and build working systems to test those ideas.</p>
    </header>
    <figure className="vh-home-image">
      <img src="/artwork/armillary-state.svg" alt="An original scientific engraving of nested state spaces and intersecting orbital planes."/>
      <figcaption><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></figcaption>
    </figure>
    <section className="vh-home-statement"><div className="vh-home-statement-label">OUR APPROACH</div><div className="vh-home-statement-copy"><h2>Understand the mechanism. Build the system. Test what it can do.</h2><p>We move between mathematical analysis, computational models and controlled experiments. We make ideas concrete in working systems, then test their behaviour against explicit evidence, meaningful baselines and stated limitations.</p></div></section>
    <section className="vh-home-research-engineering"><p className="vh-home-label">RESEARCH AND ENGINEERING</p><div className="vh-re-grid">
      <article><span className="vh-re-number">01</span><div><h2>Study the mechanisms of intelligence.</h2><p>Investigate representation, reasoning, memory, learning and agency through precise questions and reproducible work.</p><a href="/research">Explore research <Arrow/></a></div></article>
      <article><span className="vh-re-number">02</span><div><h2>Build systems that can be examined.</h2><p>Develop computational systems with explicit state, bounded execution, inspectable records and independent verification.</p><a href="/systems">Explore systems <Arrow/></a></div></article>
    </div></section>
    <section className="vh-home-latest"><div className="vh-home-latest-heading"><p className="vh-home-label">SELECTED RESEARCH</p><a href="/research">View all research <Arrow/></a></div>
      <a className="vh-home-latest-item" href="/research/decision-validity"><span>FORMAL ANALYSIS · 30 DECEMBER 2026</span><strong>The validation-to-effect gap in delegated action</strong><span>Read paper <Arrow/></span></a>
      <a className="vh-home-latest-item" href="/research/evidence-bound-decisions"><span>CONTROLLED STUDY · 24 DECEMBER 2026</span><strong>Evidence-bound decisions under delayed correction</strong><span>Read paper <Arrow/></span></a>
      <a className="vh-home-latest-item" href="/research/correlated-evidence"><span>SYNTHETIC STUDY · 23 DECEMBER 2026</span><strong>When many reports are only one source</strong><span>Read paper <Arrow/></span></a>
    </section>
  </div>;
}