const Arrow = () => <span aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

const features = [
  { code:'EXP-005', category:'FORMAL WORKING PAPER', title:'Decision validity at the boundary of action', text:'A formal model of the gap between validating an operation and the moment it takes effect. It defines conditional guarantees and the limits of observation-only checks.', status:'Formal model · Confirmatory experiment pending', href:'/research/exp-005', image:'/artwork/exp-005-validity-boundary.svg', alt:'A formal illustration of a decision passing through validation and an effect boundary.' },
  { code:'EXP-004', category:'SYNTHETIC EXPERIMENT', title:'When several sources are not several witnesses', text:'A controlled simulation of correlated reports, shared origins and the conditions under which majority agreement becomes misleading.', status:'300,000 generated cases · Synthetic evaluation', href:'/research/exp-004', image:'/artwork/exp-004-correlated-evidence.svg', alt:'A diagram of evidence sources connected by shared origins.' },
  { code:'COMP-001', category:'BOUNDED EXPERIMENT', title:'Learning a procedure from its examples', text:'A finite symbolic benchmark for inferring hidden transformations and composing them on programs not seen during training.', status:'Benchmark implemented · Reproducible CI run required', href:'/research/comp-001', image:'/artwork/comp-001-composition.svg', alt:'A diagram of symbolic operations composed into a new procedure.' }
];
const areas = [
  { title:'Representation and reasoning', text:'How a system builds useful models of its environment, draws conclusions and recognises when its assumptions no longer fit.', href:'/research/general-intelligence' },
  { title:'Evidence and memory', text:'How information retains its source, context and history—and how conclusions change when the record changes.', href:'/research/exp-003' },
  { title:'Learning and generalisation', text:'When experience becomes a reusable capability, and whether it survives unfamiliar tasks and conditions.', href:'/research/comp-001' },
  { title:'Agency and verification', text:'What must remain true when a decision becomes an external action, and how the resulting state can be checked.', href:'/research/exp-005' }
];

export function AnthropicStyleHome() {
  return <main className="anth-home">
    <section className="anth-hero">
      <div className="anth-hero-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span></div>
      <div className="anth-hero-content">
        <div className="anth-hero-copy">
          <Label>MATHEMATICS · COMPUTATION · INTELLIGENCE</Label>
          <h1>Understanding intelligence, from its underlying mechanisms to its real-world consequences.</h1>
          <p>Vishn is an independent research and engineering effort studying how intelligent systems represent information, learn from experience, reason across problems and act in changing environments.</p>
          <div className="anth-hero-actions"><a className="anth-button-primary" href="/research">Explore our research <Arrow/></a><a className="anth-text-link" href="/company">About Vishn <Arrow/></a></div>
        </div>
        <figure className="anth-hero-visual">
          <img src="/artwork/research-hero-collage.svg" alt="An original visual study of connected mathematical structures, evidence and changing states."/>
          <figcaption><span>VISHN / RESEARCH</span><span>REPRESENTATION · EVIDENCE · STATE</span></figcaption>
        </figure>
      </div>
    </section>

    <section className="anth-feature-band">
      <div className="anth-feature-copy"><Label>THE RESEARCH PROGRAMME</Label><h2>Intelligence is not a single capability.</h2><p>Reasoning depends on representation. Learning depends on memory and feedback. Planning depends on a model of the world. Reliable action depends on authority and verification. We study these mechanisms separately, then examine how they work together.</p><a href="/research">Discover the research programme <Arrow/></a></div>
      <div className="anth-feature-art"><img src="/artwork/research-capability-map.svg" alt="A visual map of interdependent capabilities in an intelligent system."/></div>
    </section>

    <section className="anth-announcements">
      <div className="anth-section-heading"><div><Label>SELECTED RESEARCH</Label><h2>Questions, methods and evidence.</h2></div><a href="/research">View all research <Arrow/></a></div>
      <div className="anth-announcement-list">{features.map((item,i)=><article className="anth-announcement" key={item.code}>
        <div className="anth-announcement-main"><div className="anth-announcement-meta"><span>{item.code}</span><span>{item.category}</span></div><h3><a href={item.href}>{item.title}</a></h3><p>{item.text}</p><div className="anth-announcement-status">{item.status}</div><a className="anth-text-link" href={item.href}>Read the research <Arrow/></a></div>
        <a className="anth-announcement-image" href={item.href} aria-label={item.title}><img src={item.image} alt={item.alt}/></a>
      </article>)}</div>
    </section>

    <section className="anth-areas">
      <div className="anth-section-heading"><div><Label>AREAS OF INVESTIGATION</Label><h2>Explore the questions behind the work.</h2></div><p>Each area has its own questions, methods and standards of evidence. The research catalogue records how far each investigation has progressed.</p></div>
      <div className="anth-area-grid">{areas.map((area,i)=><a className="anth-area" href={area.href} key={area.title}><span className="anth-area-number">0{i+1}</span><h3>{area.title}</h3><p>{area.text}</p><span className="anth-area-link">Explore area <Arrow/></span></a>)}</div>
    </section>

    <section className="anth-learn-more">
      <div className="anth-section-heading"><div><Label>LEARN MORE</Label><h2>How the work is organised.</h2></div></div>
      <div className="anth-learn-grid">
        <a href="/policy"><span>01 / STANDARD</span><h3>Research integrity and evaluation</h3><p>How we distinguish proposals, implementations, experiments and results.</p><b>Read the standard <Arrow/></b></a>
        <a href="/systems"><span>02 / ENGINEERING</span><h3>Systems for persistent intelligence</h3><p>The engineering foundations, current implementation and open limitations.</p><b>Explore systems <Arrow/></b></a>
        <a href="/company"><span>03 / COMPANY</span><h3>An independent research effort</h3><p>The questions that guide Vishn and the way the work proceeds.</p><b>About Vishn <Arrow/></b></a>
      </div>
    </section>
  </main>;
}
