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
            <h1>Intelligence is a system of interacting capabilities.</h1>
            <p className="vh-reference-deck">Reasoning, memory, research, execution and verification must work together—and remain inspectable.</p>
            <p className="vh-reference-body">Vishn's engineering foundation is under active development. The public record describes implemented components and their limits; it does not present a finished autonomous general intelligence.</p>
            <a className="vh-reference-text-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the engineering repository <Arrow /></a>
          </div>
          <ReferenceArtwork variant="instrument" className="vh-reference-page-art" />
        </div>
      </header>

      <section className="vh-reference-question-section">
        <div className="vh-reference-section-head">
          <div><Eyebrow>ENGINEERING RESPONSIBILITIES</Eyebrow><h2>Four parts of the foundation.</h2></div>
          <p>Each has a distinct purpose, interface and verification boundary.</p>
        </div>
        <div className="vh-reference-question-list">
          {systemParts.map(([n, title, copy]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
        </div>
      </section>

      <section className="vh-reference-method">
        <div><Eyebrow>OPERATING MODEL</Eyebrow><h2>Observe. Investigate. Plan. Act. Verify.</h2></div>
        <div className="vh-reference-method-copy">
          <p>A persistent process is only a foundation. A useful system must notice relevant changes, form a plan from evidence, act within explicit authority and inspect the resulting state.</p>
          <p>A successful tool response is not proof that the intended change persisted. When the evidence is incomplete, the system must preserve the uncertainty rather than manufacture closure.</p>
        </div>
      </section>

      <section className="vh-reference-evidence">
        <div><Eyebrow>CAPABILITY BOUNDARY</Eyebrow><h2>What has not been established.</h2></div>
        <div>
          <p>Persistence is not independent research. Stored corrections are not proof of learning. Passing software tests does not establish broad capability. Claims of autonomy, transfer and generalisation require separate, repeatable evidence.</p>
          <p>No external model or provider is represented as a capability owned by Vishn. The system's actual runtime, integrations and execution limits must be documented separately.</p>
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
            <h1>Understanding intelligence is a scientific and engineering problem.</h1>
            <p className="vh-reference-deck">Vishn investigates how intelligent systems learn, reason, remember and act.</p>
            <p className="vh-reference-body">The work brings mathematical inquiry, computational experiments and systems engineering into one research programme. The aim is to develop mechanisms that can be inspected, tested and improved—not to present ambition as an achieved capability.</p>
          </div>
          <ReferenceArtwork variant="observatory" className="vh-reference-page-art" />
        </div>
      </header>

      <section className="vh-reference-question-section">
        <div className="vh-reference-section-head">
          <div><Eyebrow>METHOD</Eyebrow><h2>Make the question precise. Make the result inspectable.</h2></div>
          <p>Research, engineering and evaluation are separate responsibilities.</p>
        </div>
        <div className="vh-reference-company-columns">
          <article><h3>Research</h3><p>Identify a concrete problem, examine the closest prior work, state assumptions and define what evidence would change the conclusion.</p></article>
          <article><h3>Engineering</h3><p>Build the smallest system that can test the mechanism. Preserve versions, inputs, state transitions and failure records.</p></article>
          <article><h3>Evaluation</h3><p>Use relevant baselines, controlled conditions and independent checks. Report negative results and the limits of each experiment.</p></article>
        </div>
      </section>

      <section className="vh-reference-method">
        <div><Eyebrow>PUBLIC RECORD</Eyebrow><h2>Describe the work as it exists.</h2></div>
        <div className="vh-reference-method-copy">
          <p>Vishn is a developing research and engineering effort, not a completed research institution or a finished general intelligence system. Public descriptions distinguish formal arguments, prototypes, synthetic evaluations and independently replicated findings.</p>
          <p>The current papers examine evidence dependence, delayed corrections and decision validity at the point of effect. They are starting points for deeper work, not claims of superiority over other laboratories.</p>
          <a href="/research">Read the research record <Arrow /></a>
        </div>
      </section>
    </div>
  );
}
