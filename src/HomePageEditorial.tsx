import { ArrowMark } from './components/ArrowMark';
const Arrow = () => <ArrowMark/>;

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-hero">
      <p className="vh-home-kicker">VISHN / INDEPENDENT RESEARCH</p>
      <h1>Understanding intelligence from first principles.</h1>
      <p className="vh-home-deck">Vishn is an independent research and engineering initiative studying the mechanisms behind intelligent systems: how they represent the world, reason from evidence, learn reusable methods and act reliably.</p>
      <div className="vh-home-actions">
        <a className="vh-home-primary" href="/research">Explore our research <Arrow/></a>
        <a className="vh-home-secondary" href="/company">About Vishn <Arrow/></a>
      </div>
    </header>

    <figure className="vh-home-image">
      <img src="/artwork/editorial-intelligence.svg" alt="An original editorial composition bringing together architecture, sculpture, botanical forms and geometric study."/>
      <figcaption><span>VISHN</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></figcaption>
    </figure>

    <section className="vh-home-statement">
      <div className="vh-home-statement-label">THE RESEARCH QUESTION</div>
      <div className="vh-home-statement-copy">
        <h2>What makes an intelligent system dependable beyond the conditions it was built for?</h2>
        <p>Answering that question requires more than a capable model. It requires representations that preserve what matters, reasoning that can be examined, memory that can be corrected, learning that transfers, and actions whose outcomes can be established.</p>
      </div>
    </section>

    <section className="vh-home-research-engineering">
      <p className="vh-home-label">RESEARCH AND ENGINEERING</p>
      <div className="vh-re-grid">
        <article>
          <span className="vh-re-number">01</span>
          <div>
            <h2>Investigate the underlying mechanisms.</h2>
            <p>We formulate precise questions, examine prior work and test hypotheses through mathematical analysis and controlled experiments.</p>
            <a href="/research">Explore research <Arrow/></a>
          </div>
        </article>
        <article>
          <span className="vh-re-number">02</span>
          <div>
            <h2>Build what can be examined.</h2>
            <p>We translate selected ideas into computational systems with explicit state, bounded execution, inspectable records and independent verification.</p>
            <a href="/systems">Explore systems <Arrow/></a>
          </div>
        </article>
      </div>
    </section>
  </div>;
}
