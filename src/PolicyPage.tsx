import { ReferenceArtwork } from './ReferenceArtwork';

const Eyebrow = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;
const standards = [
  ['Research integrity', 'State the question, assumptions, method and evidence. Do not extend a result beyond the conditions tested. A benchmark score is meaningful only alongside its task definition, data provenance and evaluation protocol.'],
  ['Prior work and novelty', 'Review the closest relevant literature before claiming novelty. Distinguish a new question, a new formalisation, an implementation adaptation and a demonstrated scientific contribution. Combining established techniques is not automatically a new method.'],
  ['Evidence and uncertainty', 'Separate conjecture, specification, implementation, evaluation and independent replication. Preserve negative and inconclusive findings. Report missing data, conflicting evidence and uncertainty.'],
  ['Reproducibility', 'Record source versions, dependencies, inputs, seeds, configurations and analysis scripts. A hash or passing test supports traceability; neither proves scientific validity.'],
  ['Evaluation quality', 'Use relevant baselines and held-out conditions. Report denominators, uncertainty, failure modes and resource budgets. Test sensitivity to assumptions and distribution shifts. Synthetic success is not production performance.'],
  ['Human authority and external action', 'Technical access is not permission. Authority must be explicit, scoped, current and revocable. Consequential external actions require appropriate approval and an inspectable record of the resulting state.'],
  ['Safety, privacy and security', 'Use least privilege, reversible operations, resource bounds and safe stopping. Collect only information needed for a stated purpose. Protect credentials and confidential records.'],
  ['Public communication and correction', 'Describe what is implemented, tested and still planned. Label synthetic data and conceptual illustrations. Correct material errors promptly and preserve a visible revision history.']
];

export function PolicyPage() {
  return (
    <div className="vh-reference-page vh-reference-policy">
      <header className="vh-reference-page-hero">
        <div className="vh-reference-kicker"><span>VISHN / POLICY</span><span>PUBLIC STANDARD · VERSION 1.2</span></div>
        <div className="vh-reference-page-grid">
          <div>
            <Eyebrow>POLICY</Eyebrow>
            <h1>Ambitious questions. Exact claims. Accountable systems.</h1>
            <p className="vh-reference-deck">The standards that govern how Vishn investigates, builds, evaluates and describes its work.</p>
            <p className="vh-reference-body">This policy describes the standard the work is expected to meet. It is not a certification that every control is already implemented in every prototype.</p>
          </div>
          <ReferenceArtwork variant="correlation" className="vh-reference-page-art" />
        </div>
      </header>

      <section className="vh-reference-method">
        <div><Eyebrow>THE GOVERNING PRINCIPLE</Eyebrow><h2>Evidence limits the claim. Authority limits the action.</h2></div>
        <div className="vh-reference-method-copy">
          <p>A written policy is not a safeguard by itself. Each system record must state which controls exist, which have been tested and which remain planned. When a control is absent, the limitation must be visible.</p>
        </div>
      </section>

      <section className="vh-reference-question-section">
        <div className="vh-reference-section-head">
          <div><Eyebrow>THE STANDARD</Eyebrow><h2>Commitments that guide decisions.</h2></div>
          <p>These principles apply to research design, implementation, evaluation, release and revision.</p>
        </div>
        <div className="vh-reference-policy-list">
          {standards.map(([title, copy], i) => <article key={title}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
        </div>
      </section>

      <section className="vh-reference-evidence">
        <div><Eyebrow>STATUS AND LIMITATIONS</Eyebrow><h2>A standard, not a promise of zero risk.</h2></div>
        <div>
          <p>No policy can eliminate uncertainty. For any particular system or experiment, consult its technical record for the implemented scope, evidence status and known limitations. Where those details are absent, the capability should be treated as unverified.</p>
        </div>
      </section>
    </div>
  );
}
