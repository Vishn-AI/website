const Arrow = () => <span aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

const areas = [
  { n:'01', title:'Representation and reasoning', text:'How a system forms an account of its environment, draws conclusions from it and detects when that account is no longer adequate.', href:'/research/general-intelligence', image:'/artwork/research-capability-map.svg', alt:'A radial map of connected capabilities and their dependencies.' },
  { n:'02', title:'Evidence and memory', text:'How knowledge keeps its source, context and history—and how a system should respond when the record changes.', href:'/research/exp-003', image:'/artwork/field-memory.svg', alt:'An original diagram of evidence records and temporal memory.' },
  { n:'03', title:'Learning and generalisation', text:'How experience becomes a reusable capability, and whether that capability survives unfamiliar tasks and changing conditions.', href:'/research/comp-001', image:'/artwork/learning-transfer.svg', alt:'A diagram of learned structure transferring across tasks.' },
  { n:'04', title:'Agency and verification', text:'How a system turns a decision into an action without losing the conditions that made the decision valid.', href:'/research/exp-005', image:'/artwork/validation-to-effect-gap.svg', alt:'A technical plate showing the boundary between validation and effect.' },
];

const studies = [
  { code:'EXP-005', type:'FORMAL WORKING PAPER', title:'Decision validity at the boundary of action', copy:'A formal account of what can go wrong between checking an operation and the moment it takes effect. The paper states the guarantees available under explicit assumptions—and the guarantees that observation alone cannot provide.', status:'Formal model published · Confirmatory experiment pending', href:'/research/exp-005', image:'/artwork/exp-005-validity-boundary.svg', alt:'Formal diagram of a validity boundary around an external action.' },
  { code:'EXP-004', type:'SYNTHETIC EXPERIMENT', title:'When several sources are not several witnesses', copy:'A simulation of correlated reports asks when majority agreement becomes misleading, and whether grouping evidence by origin changes the decisions that follow.', status:'300,000 generated cases · Synthetic evaluation', href:'/research/exp-004', image:'/artwork/exp-004-correlated-evidence.svg', alt:'Evidence graph showing correlated sources and shared origin.' },
  { code:'COMP-001', type:'BOUNDED EXPERIMENT', title:'Learning a procedure from its examples', copy:'A finite symbolic benchmark tests whether a system can infer hidden transformations and compose them on programs it has not seen.', status:'Benchmark implemented · Reproducible CI run required', href:'/research/comp-001', image:'/artwork/comp-001-composition.svg', alt:'Compositional operators arranged as a sequence of transformations.' },
];

export function AnthropicStyleHome() {
  return <div className="vh-reference-home editorial-home vishn-home-editorial">
    <section className="vh-reference-hero editorial-home-hero">
      <div className="vh-reference-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span></div>
      <div className="vh-reference-hero-grid">
        <div className="vh-reference-hero-copy">
          <Label>RESEARCH · MATHEMATICS · COMPUTATION</Label>
          <h1>What does it take for a system to reason about a world that keeps changing?</h1>
          <p className="vh-reference-deck">Vishn investigates how intelligent systems represent what they observe, revise what they know, learn new methods and act under changing conditions. Our research examines the foundations of intelligence: representation, reasoning, memory, learning and action.</p>
          <p className="vh-reference-body">The aim is not to make a system sound intelligent. It is to make its capabilities measurable, its reasoning inspectable and its failures useful for the next experiment.</p>
          <div className="vh-reference-actions"><a className="vh-reference-primary-link" href="/research">Explore the research <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div>
        </div>
        <figure className="vishn-hero-plate">
          <img src="/artwork/research-hero-collage.svg" alt="An original research plate connecting architectural geometry, evidence records, mathematical relations and changing states."/>
          <figcaption><span>FIG. 01</span><span>REPRESENTATION · EVIDENCE · STATE</span></figcaption>
        </figure>
      </div>
    </section>

    <section className="home-introduction-band">
      <div className="home-introduction-label"><Label>THE RESEARCH QUESTION</Label></div>
      <div><h2>Intelligence is not one operation. It is a collection of abilities that must work together.</h2><p>A system may solve a problem and still fail to recognise a changed fact, carry a method into a new setting or establish that an action had the intended effect. We study these capabilities individually, then examine the dependencies between them.</p></div>
    </section>

    <section className="home-research-areas">
      <div className="home-section-heading"><div><Label>RESEARCH AREAS</Label><h2>Four connected lines of inquiry.</h2></div><a href="/research">All research <Arrow/></a></div>
      <div className="home-area-grid">
        {areas.map(area => <a className="home-area-card" key={area.n} href={area.href}>
          <figure className="home-area-art"><img src={area.image} alt={area.alt}/></figure>
          <div className="home-area-meta"><span>{area.n}</span><span>RESEARCH AREA</span></div>
          <h3>{area.title}</h3><p>{area.text}</p><span className="home-area-link">Explore this area <Arrow/></span>
        </a>)}
      </div>
    </section>

    <section className="home-featured-research vishn-latest-research">
      <div className="home-section-heading"><div><Label>SELECTED RESEARCH</Label><h2>Questions made concrete.</h2></div><a href="/research">Browse the research record <Arrow/></a></div>
      <div className="vishn-study-grid">
        {studies.map(study => <article className="vishn-study-card" key={study.code}>
          <a className="vishn-study-art" href={study.href} aria-label={study.title}><img src={study.image} alt={study.alt}/></a>
          <div className="vishn-study-meta"><span>{study.code}</span><span>{study.type}</span></div>
          <h3><a href={study.href}>{study.title}</a></h3>
          <p>{study.copy}</p>
          <div className="vishn-study-status">{study.status}</div>
          <a className="vishn-study-link" href={study.href}>Read the research <Arrow/></a>
        </article>)}
      </div>
    </section>

    <section className="home-method-section">
      <div><Label>METHOD</Label><h2>Every claim has to answer to its evidence.</h2></div>
      <div><p>We begin by defining the question and the conditions under which an answer would count. We identify the closest relevant work, state the assumptions, choose a baseline and decide in advance what would count against the hypothesis.</p><p>Our records distinguish a proposal from a specification, a working implementation from an evaluated result, and a result from an independent replication. Negative findings and unresolved questions remain part of the record.</p><a href="/policy">Read our research standard <Arrow/></a></div>
    </section>

    <section className="home-closing-section">
      <div><Label>ABOUT THE WORK</Label><h2>An independent effort, with its limits in view.</h2></div>
      <div><p>Vishn is an early research and engineering effort. Its programme is broad; its demonstrated results are narrower. We publish the work at the stage it has reached, so that progress can be assessed on evidence rather than expectation.</p><a href="/company">About Vishn <Arrow/></a></div>
    </section>
  </div>;
}
