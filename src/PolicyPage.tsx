import { ReferenceArtwork } from './ReferenceArtwork';
const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="v2-eyebrow">{children}</p>;

const standards = [
  ['Research questions','State the question before interpreting the result. Define the target phenomenon, competing explanations, assumptions, scope and conditions that would count against the claim.'],
  ['Prior work and contribution','Review the closest relevant literature. Distinguish a new question, formalisation, implementation, empirical result and independent replication. A combination of established techniques is not automatically a novel method.'],
  ['Evidence and uncertainty','Keep conjecture, specification, implementation, evaluation and replication distinct. Preserve negative and inconclusive findings. Report missing data, conflicting observations and uncertainty rather than compressing them into a single confident conclusion.'],
  ['Methods and reproducibility','Record source versions, dependencies, data provenance, inputs, seeds, configurations, analysis code and execution environment. A passing test supports a claim about that test; it does not establish scientific validity by itself.'],
  ['Evaluation quality','Use relevant baselines and held-out conditions. Report denominators, uncertainty, failure modes and resource budgets. Test sensitivity to assumptions and distribution shifts. Synthetic performance must not be described as production performance.'],
  ['Systems and external action','Technical access is not permission. Authority must be explicit, scoped, current and revocable. Consequential actions require appropriate approval, precondition checks and an inspectable record of the resulting state.'],
  ['Safety, privacy and security','Apply least privilege, bounded execution, safe stopping and recovery. Collect only information needed for a stated purpose. Protect credentials, personal information and confidential records throughout the research lifecycle.'],
  ['Communication and correction','Describe what is implemented, tested and still planned. Label synthetic data and conceptual illustrations. Correct material errors promptly, preserve revision history and state what changed.']
];

export function PolicyPage() {
  return <div className="vh-reference-page vh-reference-policy">
    <header className="vh-reference-page-hero">
      <div className="vh-reference-kicker"><span>VISHN / POLICY</span><span>RESEARCH STANDARD · VERSION 1.3</span></div>
      <div className="vh-reference-page-grid"><div>
        <Eyebrow>RESEARCH INTEGRITY AND SYSTEMS PRACTICE</Eyebrow>
        <h1>Make claims carefully. Test them openly. Correct them when needed.</h1>
        <p className="vh-reference-deck">This standard governs how Vishn frames research questions, builds and evaluates systems, handles external authority and communicates the state of its work.</p>
        <p className="vh-reference-body">It defines the standard the programme is expected to meet. It is not a certification that every control is already implemented in every prototype.</p>
      </div><ReferenceArtwork variant="correlation" className="vh-reference-page-art"/></div>
    </header>
    <section className="vh-reference-method">
      <div><Eyebrow>THE GOVERNING PRINCIPLE</Eyebrow><h2>A claim must not outrun its evidence. An action must not outrun its authority.</h2></div>
      <div className="vh-reference-method-copy"><p>A policy document is not a safeguard by itself. Each system and experiment must identify which controls exist, which have been tested and which remain planned. Where a control is absent or unverified, the limitation must be visible.</p><p>When the evidence does not settle a question, the correct status is unresolved—not complete by implication.</p></div>
    </section>
    <section className="vh-reference-question-section">
      <div className="vh-reference-section-head"><div><Eyebrow>THE STANDARD</Eyebrow><h2>Requirements for responsible research.</h2></div><p>These requirements apply to research design, implementation, evaluation, release and revision.</p></div>
      <div className="vh-reference-policy-list">{standards.map(([title,copy],i) => <article key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>
    <section className="vh-reference-evidence"><div><Eyebrow>ACCOUNTABILITY</Eyebrow><h2>The standard must be visible in the work.</h2></div><div>
      <p>For any particular system or experiment, consult its technical record for the controls implemented, the evidence collected and the limitations observed. If those details are absent, treat the capability as unverified.</p>
      <p>Questions, reproducibility reports and substantive corrections are part of the research process.</p>
      <a href="https://github.com/Vishn-AI/VishnAI/issues">Discuss the research standard <span aria-hidden="true">↗</span></a>
    </div></section>
  </div>;
}
