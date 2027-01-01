import { ReferenceArtwork } from './ReferenceArtwork';
const Arrow = () => <span aria-hidden="true">↗</span>;
const principles = [
  ['Define the question', 'A useful investigation begins with a question precise enough to distinguish competing explanations. Assumptions and failure conditions belong in the design, not in the footnotes.'],
  ['Make the work inspectable', 'Methods, source versions, protocols and results should leave a record that another person can examine and, where possible, reproduce.'],
  ['Let evidence set the boundary', 'A research direction is not a finding. An implementation is not a validated capability. The language used to describe the work must reflect the evidence available.'],
  ['Treat reliability as a research problem', 'Memory, uncertainty, authority, verification and recovery shape what an intelligent system can responsibly do. They are part of the system, not polish added at the end.'],
];
export function CompanyPage() {
  return <div className="editorial-page company-page">
    <section className="editorial-hero editorial-wrap">
      <div className="editorial-kicker"><span>VISHN / COMPANY</span><span>RESEARCH · ENGINEERING · EVALUATION</span></div>
      <div className="editorial-hero-grid">
        <div><p className="editorial-eyebrow">AN INDEPENDENT RESEARCH EFFORT</p><h1>Understanding intelligence requires more than building a model.</h1>
          <p className="editorial-deck">Vishn is an independent research and engineering effort studying the mechanisms behind intelligent systems.</p>
          <p className="editorial-body">We work across mathematics, computation and experimental systems. The aim is to understand how capabilities are formed, how they can be combined, and what makes their use dependable. The effort is early; the public record describes work in progress, not a finished intelligence system.</p>
          <a className="editorial-link" href="/research">Read the research <Arrow /></a></div>
        <ReferenceArtwork variant="observatory" className="editorial-figure"/>
      </div>
    </section>
    <section className="editorial-band"><div className="editorial-wrap editorial-two-col">
      <div><p className="editorial-eyebrow">WHY VISHN EXISTS</p><h2>To study intelligence as a system of mechanisms—and to test each account against the world.</h2></div>
      <div className="editorial-prose"><p>Artificial intelligence is often discussed through the systems people can see: a model answering a question, writing code or completing a task. Those performances matter. But they leave deeper questions open. How is information represented? What lets a method transfer? How are conflicting observations resolved? How does a system know that an action succeeded?</p>
        <p>Vishn treats these as connected scientific and engineering questions. The work moves between formal descriptions, executable systems and experiments designed to expose failure as clearly as success. It draws on mathematics, computer science, control theory and empirical methods.</p></div>
    </div></section>
    <section className="editorial-wrap editorial-principles"><div className="editorial-section-heading"><div><p className="editorial-eyebrow">RESEARCH PRACTICE</p><h2>Principles that can be tested in the work.</h2></div><p>These principles describe the standard the effort is working toward. They should be judged by the research record and the systems that implement them.</p></div>
      <div className="editorial-principle-list">{principles.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
    </section>
    <section className="editorial-dark-band"><div className="editorial-wrap editorial-two-col">
      <div><p className="editorial-eyebrow">PUBLIC RECORD</p><h2>Progress should be possible to inspect.</h2></div>
      <div className="editorial-prose"><p>Our publications distinguish proposals, formal arguments, implemented prototypes, completed evaluations and independent replications. We retain negative and inconclusive findings because they define the boundary of what a result can support.</p><p>Questions, technical criticism and reproducibility reports are welcome.</p><a className="editorial-light-link" href="https://github.com/Vishn-AI/VishnAI/issues">Open a research discussion <Arrow /></a></div>
    </div></section>
  </div>;
}
