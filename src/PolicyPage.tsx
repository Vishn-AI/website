import { ReferenceArtwork } from './ReferenceArtwork';

const Eyebrow = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;
const standards = [
  ['Research integrity', 'Every report should state its question, assumptions, method and evidence. Conclusions must remain within the conditions actually tested. A benchmark score is interpretable only with its task definition, data provenance, baseline and evaluation protocol.'],
  ['Prior work and novelty', 'Review the closest relevant literature before making a novelty claim. Distinguish a new question, a new formalisation, an engineering adaptation and a demonstrated scientific contribution. A combination of established techniques is not automatically a new method.'],
  ['Evidence and uncertainty', 'Keep conjecture, specification, implementation, evaluation and independent replication distinct. Preserve negative and inconclusive findings. Report missing data, conflicting evidence and uncertainty rather than smoothing them into a single conclusion.'],
  ['Reproducibility', 'Record source versions, dependencies, inputs, seeds, configurations and analysis scripts. Hashes and passing tests support traceability; neither establishes that a scientific conclusion is valid.'],
  ['Evaluation quality', 'Use relevant baselines and held-out conditions. Report denominators, uncertainty, failure modes and resource budgets. Test sensitivity to assumptions and distribution shifts. Synthetic success must not be presented as production performance.'],
  ['Human authority and external action', 'Technical access is not permission. Authority must be explicit, scoped, current and revocable. Consequential external actions require appropriate approval and an inspectable record of the resulting state.'],
  ['Safety, privacy and security', 'Use least privilege, reversible operations, resource bounds and safe stopping. Collect only information needed for a stated purpose. Protect credentials, private data and confidential records throughout the research lifecycle.'],
  ['Public communication and correction', 'Describe what is implemented, tested and still planned. Label synthetic data and conceptual illustrations. Correct material errors promptly, preserve revision history and make the scope of corrections clear.']
];

export function PolicyPage() {
  return (
    <div className="vh-reference-page vh-reference-policy">
      <header className="vh-reference-page-hero">
        <div className="vh-reference-kicker"><span>VISHN / RESEARCH STANDARD</span><span>PUBLIC POLICY · VERSION 1.2</span></div>
        <div className="vh-reference-page-grid">
          <div>
            <Eyebrow>RESEARCH INTEGRITY AND SYSTEMS PRACTICE</Eyebrow>
            <h1>How we make claims, test systems and report what we find.</h1>
            <p className="vh-reference-deck">This standard sets out the requirements for research design, engineering evaluation, public reporting and the use of systems that can affect external state.</p>
            <p className="vh-reference-body">It describes the standard the work is expected to meet. It is not a certification that every control is already implemented in every prototype.</p>
          </div>
          <ReferenceArtwork variant="correlation" className="vh-reference-page-art" />
        </div>
      </header>

      <section className="vh-reference-method">
        <div><Eyebrow>THE GOVERNING RULE</Eyebrow><h2>A claim must not outrun its evidence. An action must not outrun its authority.</h2></div>
        <div className="vh-reference-method-copy">
          <p>A policy document is not a safeguard by itself. Each system record must identify which controls exist, which have been tested and which remain planned. Where a control is absent or unverified, the limitation must be visible.</p>
        </div>
      </section>

      <section className="vh-reference-question-section">
        <div className="vh-reference-section-head">
          <div><Eyebrow>THE STANDARD</Eyebrow><h2>Requirements for responsible research.</h2></div>
          <p>These requirements apply to research design, implementation, evaluation, release and revision.</p>
        </div>
        <div className="vh-reference-policy-list">
          {standards.map(([title, copy], i) => <article key={title}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
        </div>
      </section>

      <section className="vh-reference-evidence">
        <div><Eyebrow>LIMITS AND ACCOUNTABILITY</Eyebrow><h2>A written standard does not remove risk.</h2></div>
        <div>
          <p>No policy can eliminate uncertainty or guarantee that every implementation follows it. For a particular system or experiment, consult its technical record for the controls implemented, the evidence collected and the limitations observed. If those details are absent, treat the capability as unverified.</p>
        </div>
      </section>
    </div>
  );
}
