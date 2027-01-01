import { ReferenceArtwork } from './ReferenceArtwork';
const Arrow = () => <span aria-hidden="true">↗</span>;
const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="v2-eyebrow">{children}</p>;

const systemParts = [
  ['01','Persistent state','Objectives, work items, evidence and execution history must survive sessions and restarts. Recovery must preserve the distinction between a completed operation and an uncertain one.'],
  ['02','Research execution','A declared experiment needs a versioned protocol, controlled inputs, bounded execution, retained outputs and a reproducible record of what actually ran.'],
  ['03','Evidence and memory','Information must retain source identity, valid time, receipt time, revision history and uncertainty. Retrieval must not silently turn relevance into truth.'],
  ['04','Verification and control','Independent checks must establish the resulting state. External actions need explicit authority, scoped permissions, safe stopping and a recovery path.']
];
const stages = [
  ['Observe','Collect relevant state and preserve where each observation came from.'],
  ['Interpret','Resolve context, identify uncertainty and compare competing explanations.'],
  ['Plan','Choose bounded work with explicit preconditions and expected outcomes.'],
  ['Execute','Act only within granted authority and record the operation at the effect boundary.'],
  ['Verify','Check the resulting state independently; retain unknown outcomes as unknown.'],
  ['Evaluate','Compare the result with the objective and preserve failures for later analysis.']
];

export function IntelligencePage() {
  return <div className="vh-reference-page vh-reference-systems">
    <header className="vh-reference-page-hero">
      <div className="vh-reference-kicker"><span>VISHN / SYSTEMS</span><span>ENGINEERING · IMPLEMENTATION · EVALUATION</span></div>
      <div className="vh-reference-page-grid"><div>
        <Eyebrow>THE ENGINEERING PROGRAMME</Eyebrow>
        <h1>Intelligence depends on the system around the model.</h1>
        <p className="vh-reference-deck">A capable system must preserve context, work across time, use tools under clear authority and establish whether its actions had the intended effect.</p>
        <p className="vh-reference-body">Vishn is building the foundations for persistent research and operational intelligence. The implementation remains incomplete. This page separates the intended architecture from capabilities that have been demonstrated.</p>
        <a className="vh-reference-text-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the engineering repository <Arrow /></a>
      </div><ReferenceArtwork variant="instrument" className="vh-reference-page-art"/></div>
    </header>
    <section className="vh-reference-question-section">
      <div className="vh-reference-section-head"><div><Eyebrow>ENGINEERING RESPONSIBILITIES</Eyebrow><h2>Four foundations. No shortcuts between them.</h2></div><p>A component is useful only when its behaviour, boundaries and failure modes can be examined.</p></div>
      <div className="vh-reference-question-list">{systemParts.map(([n,title,copy]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>
    <section className="vh-reference-method">
      <div><Eyebrow>OPERATING CYCLE</Eyebrow><h2>From observation to a verified outcome.</h2></div>
      <div className="vh-reference-method-copy"><p>The intended system cycle is not a chat response. It is a controlled sequence of stateful operations, each with a defined input, output and failure condition.</p>
        <ol className="vh-system-cycle">{stages.map(([name,detail],i) => <li key={name}><span>0{i+1}</span><div><strong>{name}</strong><p>{detail}</p></div></li>)}</ol>
      </div>
    </section>
    <section className="vh-reference-question-section">
      <div className="vh-reference-section-head"><div><Eyebrow>IMPLEMENTATION STANDARD</Eyebrow><h2>What a working foundation must prove.</h2></div><p>These are acceptance conditions, not claims that every condition has already been met.</p></div>
      <div className="vh-reference-company-columns">
        <article><h3>Continuity</h3><p>Work survives restart. State transitions are durable, recoverable and attributable to a specific execution.</p></article>
        <article><h3>Correctness</h3><p>Outputs are checked against independent expectations. Tests cover failures, stale state, retries and partial completion.</p></article>
        <article><h3>Control</h3><p>Permissions are explicit and revocable. The system stops when authority or outcome cannot be established.</p></article>
      </div>
    </section>
    <section className="vh-reference-evidence"><div><Eyebrow>CAPABILITY BOUNDARY</Eyebrow><h2>What the current system cannot yet claim.</h2></div><div>
      <p>A running service is not an autonomous researcher. A retained record is not evidence of learning. A passing software test does not establish general capability. Autonomy, transfer and generalisation require separate evaluations with competent baselines and repeatable results.</p>
      <p>External model access is not a capability developed by Vishn. Provider dependencies, integrations, permissions and execution limits must be documented as part of the system itself.</p>
      <a href="/research">Read the research record <Arrow /></a>
    </div></section>
  </div>;
}

export function CompanyPage() {
  return <div className="vh-reference-page vh-reference-company">
    <header className="vh-reference-page-hero">
      <div className="vh-reference-kicker"><span>VISHN / COMPANY</span><span>INDEPENDENT RESEARCH AND ENGINEERING</span></div>
      <div className="vh-reference-page-grid"><div>
        <Eyebrow>ABOUT VISHN</Eyebrow>
        <h1>Build an account of intelligence that can withstand examination.</h1>
        <p className="vh-reference-deck">Vishn is an independent research and engineering effort focused on a central scientific question: how do intelligent systems form useful models, learn from evidence, generalise beyond experience and act reliably?</p>
        <p className="vh-reference-body">The programme connects mathematics, computer science and experimental systems. We translate broad questions into explicit models, build implementations that make assumptions testable, and compare their behaviour with meaningful alternatives. The effort is early. Its ambition is substantial; its public claims remain bounded by the work that has actually been completed.</p>
        <a className="vh-reference-text-link" href="/research">Explore the research <Arrow /></a>
      </div><ReferenceArtwork variant="observatory" className="vh-reference-page-art"/></div>
    </header>
    <section className="vh-reference-method">
      <div><Eyebrow>THE QUESTION</Eyebrow><h2>What makes separate mechanisms work as one system?</h2></div>
      <div className="vh-reference-method-copy"><p>Reasoning depends on representation. Learning depends on what is retained and what can be revised. Planning depends on a model of the world and the limits of available actions. Reliable action depends on authority, state and verification.</p><p>These are not isolated features. They are interacting mechanisms. A system can perform well on one task and still fail when information changes, a method must transfer or an action has consequences.</p></div>
    </section>
    <section className="vh-reference-question-section">
      <div className="vh-reference-section-head"><div><Eyebrow>HOW THE WORK PROCEEDS</Eyebrow><h2>Three disciplines. One inspectable record.</h2></div><p>Research, engineering and evaluation are connected, but they answer different questions.</p></div>
      <div className="vh-reference-company-columns">
        <article><h3>Research</h3><p>Define a question, examine prior work, state assumptions and specify what would count as evidence against the proposed explanation.</p></article>
        <article><h3>Engineering</h3><p>Implement the smallest useful mechanism. Version the code, preserve state transitions and make failure observable rather than silent.</p></article>
        <article><h3>Evaluation</h3><p>Use relevant baselines, held-out conditions and independent checks. Report denominators, uncertainty, resource costs and negative results.</p></article>
      </div>
    </section>
    <section className="vh-reference-evidence"><div><Eyebrow>PUBLIC RECORD</Eyebrow><h2>Claims should remain traceable to evidence.</h2></div><div>
      <p>The research catalogue distinguishes formal arguments, specifications, implemented prototypes, synthetic evaluations and independent replications. These are different forms of evidence and are labelled accordingly.</p>
      <p>Vishn does not claim to have achieved general intelligence or to outperform established research organisations. The objective is to make meaningful progress through explicit questions, reproducible work and honest limits.</p>
      <a href="/policy">Read the research standard <Arrow /></a>
    </div></section>
  </div>;
}
