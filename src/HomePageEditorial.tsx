import { ArrowMark } from './components/ArrowMark';
const Arrow = () => <ArrowMark/>;

export function HomePageEditorial() {
  return <div className="v-editorial-page v-home-editorial">
    <header className="ve-home-hero">
      <div className="ve-home-copy">
        <p className="ve-kicker">VISHN / INTELLIGENCE</p>
        <h1>Understanding intelligence. Building what follows.</h1>
        <p className="ve-deck">We investigate the principles that let intelligent systems form models, learn from evidence and act reliably in a changing world.</p>
        <p className="ve-body">Vishn is an independent research and engineering initiative. Our work moves from mathematical questions to implemented systems, with experiments that make each claim open to scrutiny.</p>
        <div className="ve-actions"><a className="ve-link ve-link-solid" href="/research">Explore our research <Arrow/></a><a className="ve-link" href="/company">About Vishn <Arrow/></a></div>
      </div>
      <figure className="ve-hero-figure">
        <img src="/editorial/intelligence-field.svg" alt="An original study of connected structures and relationships."/>
        <figcaption><span>VISHN / INTELLIGENCE</span><span>FIELD STUDY 01</span></figcaption>
      </figure>
    </header>

    <section className="ve-introduction">
      <div className="ve-section-label"><p className="ve-kicker">THE WORK</p><span>01 — 02</span></div>
      <div className="ve-introduction-copy">
        <h2>Progress requires more than a convincing answer.</h2>
        <p>A capable system must represent the problem, distinguish observation from assumption, revise its conclusions when evidence changes and establish whether its actions achieved the intended result.</p>
        <p>We study these capabilities as connected technical problems. The research programme records the questions and evidence; the systems programme turns selected mechanisms into working software.</p>
      </div>
    </section>

    <section className="ar-home-directions">
      <div className="ar-wrap">
        <p className="ar-eyebrow">RESEARCH AND ENGINEERING</p>
        <div className="ar-direction-list">
          <article>
            <span>01</span>
            <div>
              <h2>Research the foundations.</h2>
              <p>We define questions, formalise assumptions and test hypotheses. Each publication distinguishes established results from experiments, limitations and open work.</p>
              <a className="ar-action" href="/research">Explore research <Arrow/></a>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h2>Engineer the mechanisms.</h2>
              <p>We implement selected ideas as inspectable systems, with explicit state, bounded execution and independent checks on consequential results.</p>
              <a className="ar-action" href="/systems">Explore systems <Arrow/></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>;
}
