const Arrow = () => <span aria-hidden="true">↗</span>;
const principles = [
  ['Start with the question', 'Define the problem before selecting a method. Make assumptions, competing explanations and failure conditions explicit.'],
  ['Build what can be inspected', 'Prefer executable models, reproducible experiments and systems whose behaviour can be traced to evidence.'],
  ['Separate ambition from achievement', 'A research direction is not a result. A working prototype is not a validated capability. Public claims must follow the record.'],
  ['Treat reliability as part of intelligence', 'Memory, authority, verification, recovery and uncertainty are not finishing details. They shape whether a system can act responsibly.'],
];
export function CompanyPage() {
  return <div className="editorial-page company-page">
    <section className="editorial-hero editorial-wrap">
      <div className="editorial-kicker"><span>VISHN / COMPANY</span><span>RESEARCH · ENGINEERING · EVALUATION</span></div>
      <div className="editorial-hero-grid">
        <div><p className="editorial-eyebrow">AN INDEPENDENT RESEARCH EFFORT</p><h1>A long question. Work that can be examined.</h1>
          <p className="editorial-deck">Vishn is an independent research and engineering effort focused on the foundations of intelligent systems.</p>
          <p className="editorial-body">The long-term aim is to build systems that can develop useful capabilities, investigate problems and act with increasing independence. The work is early. We publish the questions, implementations and evidence we have—not the achievements we hope to reach.</p>
          <a className="editorial-link" href="/research">Explore the research <Arrow /></a></div>
        <figure className="editorial-figure"><img src="/artwork/vishn-institution-field.svg" alt="An original geometric study of connected structures and relationships."/><figcaption><span>VISHN / RESEARCH PLATE</span><span>STRUCTURE AND RELATION</span></figcaption></figure>
      </div>
    </section>
    <section className="editorial-band"><div className="editorial-wrap editorial-two-col">
      <div><p className="editorial-eyebrow">PURPOSE</p><h2>Understand the mechanisms. Build the system. Test what it can do.</h2></div>
      <div className="editorial-prose"><p>Progress in artificial intelligence is often described through model scale, benchmark scores or product demonstrations. Those are useful observations, but they do not settle deeper questions: how a system represents a changing world, acquires reusable methods, corrects its beliefs, plans under constraints and knows whether an action worked.</p>
        <p>Vishn approaches these as connected research and engineering problems. The work draws on mathematics, computer science, control, formal methods and empirical evaluation. It is not yet a mature research organisation, and it does not claim a completed general intelligence system.</p></div>
    </div></section>
    <section className="editorial-wrap editorial-principles"><div className="editorial-section-heading"><div><p className="editorial-eyebrow">HOW WE WORK</p><h2>Standards for difficult work.</h2></div><p>These principles are intended to shape actual research and engineering decisions. They are not a claim that every control is already implemented.</p></div>
      <div className="editorial-principle-list">{principles.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
    </section>
    <section className="editorial-dark-band"><div className="editorial-wrap editorial-two-col">
      <div><p className="editorial-eyebrow">PUBLIC RECORD</p><h2>Show the work at the level it has reached.</h2></div>
      <div className="editorial-prose"><p>Research records distinguish proposals, formal specifications, implemented prototypes, executed experiments and independently replicated results. Where a result is narrow, synthetic, incomplete or negative, that boundary belongs beside the result.</p><p>We welcome careful criticism, reproducibility reports and correspondence about the research.</p><a className="editorial-light-link" href="mailto:dhairytopia@gmail.com">dhairytopia@gmail.com <Arrow /></a></div>
    </div></section>
  </div>;
}
