import { ArrowMark } from './components/ArrowMark';
const Arrow = () => <ArrowMark/>;

export function HomePageEditorial() {
  return <div className="v-editorial-page vh-home-rebuilt">
    <header className="vh-home-hero">
      <div className="vh-home-hero-inner">
        <p className="vh-home-kicker">VISHN / INDEPENDENT RESEARCH AND ENGINEERING</p>
        <h1>Understanding intelligence. Building the systems that follow.</h1>
        <p className="vh-home-deck">We study the principles that let intelligent systems form useful models, reason from evidence, learn beyond experience and act reliably in a changing world.</p>
        <div className="vh-home-actions">
          <a className="vh-home-primary" href="/research">Explore research <Arrow/></a>
          <a className="vh-home-secondary" href="/systems">Explore systems <Arrow/></a>
        </div>
      </div>
    </header>

    <section className="vh-home-statement">
      <p className="vh-home-label">THE PURPOSE</p>
      <div>
        <h2>Progress is measured in what a system can establish, not what it can say.</h2>
        <p>Intelligence is a problem of representation, reasoning, memory, learning and action. Vishn approaches it as an engineering and scientific discipline: define the problem, build the mechanism, test the result and preserve the evidence.</p>
      </div>
    </section>

    <section className="vh-home-research-engineering">
      <div className="vh-re-heading">
        <p className="vh-home-label">RESEARCH AND ENGINEERING</p>
        <h2>Two disciplines. One continuous effort.</h2>
      </div>
      <div className="vh-re-grid">
        <article>
          <span className="vh-re-number">01</span>
          <h3>Research the foundations.</h3>
          <p>We investigate the mathematical and computational questions beneath intelligent behaviour. We formalise assumptions, construct experiments and publish results with their limitations.</p>
          <a href="/research">Explore research <Arrow/></a>
        </article>
        <article>
          <span className="vh-re-number">02</span>
          <h3>Engineer the mechanisms.</h3>
          <p>We turn selected ideas into working systems. Each implementation is built to be inspected, tested and improved against explicit requirements and observable outcomes.</p>
          <a href="/systems">Explore systems <Arrow/></a>
        </article>
      </div>
      <p className="vh-re-footnote">FROM FIRST PRINCIPLES TO TESTABLE SYSTEMS</p>
    </section>
  </div>;
}
