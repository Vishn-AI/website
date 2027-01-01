import { ReferenceArtwork } from './ReferenceArtwork';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Eyebrow = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

const systemParts = [
  ['01', 'Persistent state', 'Task records, objectives and execution history that survive process restarts.'],
  ['02', 'Research execution', 'A place to define experiments, isolate conditions and retain outputs for review.'],
  ['03', 'Evidence and memory', 'Source identity, timestamps, corrections and uncertainty preserved with the records they qualify.'],
  ['04', 'Verification and control', 'Independent checks, explicit authority and safe stopping when the result is unknown.']
];

export function IntelligencePage() {
  return (
    <div className="vh-reference-page vh-reference-systems">
      <header className="vh-reference-page-hero">
        <div className="vh-reference-kicker"><span>VISHN / SYSTEMS</span><span>ENGINEERING AND IMPLEMENTATION</span></div>
        <div className="vh-reference-page-grid">
          <div>
            <Eyebrow>SYSTEMS</Eyebrow>
            <h1>A dependable system must connect reasoning to memory, execution and verification.</h1>
            <p className="vh-reference-deck">The question is not whether each component exists. It is whether the complete system behaves coherently when information changes, tasks fail and actions have consequences.</p>
            <p className="vh-reference-body">The engineering foundation remains under active development. This page describes the intended architecture and the limits recorded in the current implementation; it does not describe a finished autonomous intelligence.</p>
            <a className="vh-reference-text-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the engineering repository <Arrow /></a>
          </div>
          <figure className="vh-reference-page-art vishn-photo-figure"><img src="https://images.unsplash.com/photo-1778867127717-8e55e8e9dea4?fm=jpg&q=85&w=1600&fit=crop" alt="Historic electricity laboratory with scientific instruments and work tables."/><figcaption>Electricity Laboratory, Arts and Industries Building · Smithsonian, via Unsplash</figcaption></figure>
        </div>
      </header>

      <section className="vh-reference-question-section">
        <div className="vh-reference-section-head">
          <div><Eyebrow>ENGINEERING RESPONSIBILITIES</Eyebrow><h2>The responsibilities the system must meet.</h2></div>
          <p>Each responsibility requires its own implementation, evidence and failure handling.</p>
        </div>
        <div className="vh-reference-question-list">
          {systemParts.map(([n, title, copy]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
        </div>
      </section>

      <section className="vh-reference-method">
        <div><Eyebrow>OPERATING MODEL</Eyebrow><h2>From observation to verified outcome.</h2></div>
        <div className="vh-reference-method-copy">
          <p>Persistence keeps work available across time. It does not make the work correct. A useful system must identify relevant changes, reason from current evidence, plan within constraints, act under explicit authority and establish what changed.</p>
          <p>A successful tool response is not proof that the intended change persisted. When the evidence is incomplete, the system must preserve the uncertainty rather than manufacture closure.</p>
        </div>
      </section>

      <section className="vh-reference-evidence">
        <div><Eyebrow>CAPABILITY BOUNDARY</Eyebrow><h2>What the current system cannot yet claim.</h2></div>
        <div>
          <p>A running service is not an autonomous researcher. A retained record is not evidence of learning. Passing software tests does not establish general capability. Autonomy, transfer and generalisation require separate evaluations with defined baselines and repeatable results.</p>
          <p>Access to an external model is not a capability developed by Vishn. Runtime dependencies, integrations, permissions and execution limits must be documented as part of the system itself.</p>
          <a href="/research">Read the research record <Arrow /></a>
        </div>
      </section>
    </div>
  );
}

export function CompanyPage() {
  return (
    <div className="vh-reference-page vh-reference-company">
      <header className="vh-reference-page-hero">
        <div className="vh-reference-kicker"><span>VISHN / COMPANY</span><span>INDEPENDENT RESEARCH</span></div>
        <div className="vh-reference-page-grid">
          <div>
            <Eyebrow>COMPANY</Eyebrow>
            <h1>A research effort built around the mechanisms of intelligence.</h1>
            <p className="vh-reference-deck">Vishn studies how intelligent systems represent information, acquire capabilities, reason from evidence and act in changing environments.</p>
            <p className="vh-reference-body">The programme connects mathematical inquiry, computational experiments and systems engineering. Its purpose is to turn broad questions about intelligence into mechanisms that can be specified, implemented and tested. The work remains in development; its public claims are limited to what has been demonstrated.</p>
          </div>
          <figure className="vh-reference-page-art vishn-photo-figure"><img src="https://images.unsplash.com/photo-1773178102669-19f1b173c2b8?fm=jpg&q=85&w=1600&fit=crop" alt="Close view of a telescope in an observatory."/><figcaption>Observational instruments · Al Butler, via Unsplash</figcaption></figure>
        </div>
      </header>

      <section className="vh-reference-question-section">
        <div className="vh-reference-section-head">
          <div><Eyebrow>METHOD</Eyebrow><h2>A research process with separate standards for discovery, implementation and evaluation.</h2></div>
          <p>They inform one another, but one cannot stand in for another.</p>
        </div>
        <div className="vh-reference-company-columns">
          <article><h3>Research</h3><p>Identify a concrete problem, examine the closest prior work, state assumptions and define what evidence would change the conclusion.</p></article>
          <article><h3>Engineering</h3><p>Build the smallest system that can test the mechanism. Preserve versions, inputs, state transitions and failure records.</p></article>
          <article><h3>Evaluation</h3><p>Use relevant baselines, controlled conditions and independent checks. Report negative results and the limits of each experiment.</p></article>
        </div>
      </section>

      <section className="vh-reference-method">
        <div><Eyebrow>PUBLIC RECORD</Eyebrow><h2>The public record reflects the state of the work.</h2></div>
        <div className="vh-reference-method-copy">
          <p>Vishn is an independent research and engineering effort in an early stage of development. Its public record distinguishes formal arguments, prototypes, synthetic evaluations and independently replicated findings. No general-intelligence capability or superiority over other research organisations is claimed.</p>
          <p>The current papers examine evidence dependence, delayed corrections and decision validity at the point of effect. They are starting points for deeper work, not claims of superiority over other laboratories.</p>
          <a href="/research">Read the research record <Arrow /></a>
        </div>
      </section>
    </div>
  );
}
