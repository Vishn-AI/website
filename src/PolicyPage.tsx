const Label = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;

const principles = [
  ['Truthful capability claims','We distinguish shipped behaviour, evaluated behaviour, active experiments, proposals and aspirations. A claim must identify the system and version to which it applies, the evidence supporting it and the conditions under which it may fail. Public descriptions must not imply that a roadmap item, research hypothesis or demonstration is a deployed capability.'],
  ['Human authority','Technical capability does not confer permission. Consequential actions require an identified authority, a defined scope and a record of approval. Where authority is absent, unclear or revoked, the system must not proceed.'],
  ['Evidence and provenance','Material conclusions should retain their source, time, scope and transformation history. Conflicting observations must remain visible until reconciled; missing information must not be silently converted into certainty.'],
  ['Safety and controlled execution','Systems should operate within explicit capability and resource boundaries. Irreversible or externally consequential operations require stronger controls, independent checks and a recoverable plan.'],
  ['Privacy and security','Collect only information necessary for a defined purpose. Restrict access, protect credentials, minimise retention and keep confidential information out of public repositories, demonstrations and support channels.'],
  ['Verification and recovery','An acknowledgement is not proof of an outcome. Completion requires an appropriate postcondition check. Partial, delayed, failed and unknown outcomes must remain distinct, with recovery paths documented.'],
  ['Evaluation and disclosure','Evaluation should use relevant baselines, repeated trials where appropriate, adversarial cases, error analysis and reproducible protocols. Negative and inconclusive results are part of the record. Comparative claims require comparable conditions, held-out tasks and uncertainty estimates; novelty claims require a review of the closest prior work.'],
  ['Learning and change control','Changes should be evaluated against a stable reference, checked for regressions and reversible where practical. An improvement claim requires comparative evidence; updates must not silently widen permissions. Research artefacts, system releases and policy revisions should retain versioned records.'],
  ['Incident response and correction','Material errors, security concerns and misleading public statements should be investigated and corrected. The record should preserve what was known, what changed and why.'],
];

export function PolicyPage() {
  return <div className="policy-page"><title>Policy / Vishn</title>
    <section className="subhero wrap policy-hero">
      <Label>VISHN / POLICY</Label>
      <h1>Principles for responsible research and engineering.</h1>
      <p className="subhero-deck">This policy sets out the standards that guide Vishn's research, systems and public communication. It applies across design, evaluation, deployment and revision. The commitments below describe the intended standard; they are not a certification that every control is already implemented.</p>
      <div className="policy-meta"><span>POLICY / 001</span><span>PUBLIC VERSION · DECEMBER 2026</span><span>REVIEWED AS THE WORK CHANGES</span></div>
    </section>
    <section className="wrap section policy-intro">
      <div className="section-heading"><div><Label>OUR POSITION</Label><h2>Capability is not evidence. Access is not authority.</h2></div><p>We build and study systems that may influence real decisions. Their design must account for uncertainty, affected people, operational context and the possibility of failure. Ambition does not relax the standard of proof.</p></div>
      <div className="policy-principles">{principles.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>
    <section className="wrap section policy-commitments">
      <div className="section-heading"><div><Label>IMPLEMENTATION</Label><h2>How the policy changes engineering decisions.</h2></div><p>Policy is useful only when it changes engineering decisions and can be examined against actual system behaviour.</p></div>
      <div className="policy-commitment-grid">
        <article><span>BEFORE DEVELOPMENT</span><h3>Define the boundary</h3><p>Specify intended use, excluded use, data scope, authority model, threat assumptions, resource limits and conditions requiring deferral.</p></article>
        <article><span>BEFORE RELEASE</span><h3>Test the claim</h3><p>Verify the implementation, evaluate relevant failure modes, review access controls and ensure public descriptions match shipped behaviour.</p></article>
        <article><span>AFTER RELEASE</span><h3>Preserve accountability</h3><p>Monitor regressions, retain incident context, provide a route for reporting concerns and revise claims when the evidence changes.</p></article>
      </div>
    </section>
    <section className="wrap section policy-oversight"><div className="section-heading"><div><Label>REVIEW AND ACCOUNTABILITY</Label><h2>Readers should be able to check whether we kept them.</h2></div><p>Policy is not a substitute for implementation evidence. Each system should publish its current capability boundary, relevant evaluation record and known limitations. Material changes should trigger review of the applicable controls and public claims.</p></div><div className="policy-commitment-grid"><article><span>PUBLIC RECORD</span><h3>Versioned claims</h3><p>Identify the release, status and evidence behind material capability statements. Correct outdated descriptions when the implementation changes.</p></article><article><span>REPORTING</span><h3>Concerns and incidents</h3><p>Provide a route for reporting reproducible defects, security concerns and misleading claims. Public channels must not receive sensitive information.</p></article><article><span>REASSESSMENT</span><h3>Review when risk changes</h3><p>Reassess controls when capability, access, data sensitivity or operational impact materially changes. A prior review is not permanent approval.</p></article></div></section>
    <section className="wrap section policy-release">
      <div className="section-heading"><div><Label>RESEARCH AND RELEASE STANDARD</Label><h2>What we publish, and what we do not.</h2></div><p>Publication is not a reward for producing a positive result. It is a record of what was examined and what the evidence supports.</p></div>
      <div className="policy-commitment-grid">
        <article><span>RESEARCH RECORD</span><h3>Methods before conclusions</h3><p>Where practical, publish the question, assumptions, task construction, baselines, metrics, seed schedule and analysis method. Distinguish planned work from completed runs.</p></article>
        <article><span>RESULTS</span><h3>Report the whole result</h3><p>Include negative, mixed and inconclusive findings. Report uncertainty and relevant failure cases. Do not select only the metric that makes a method look strongest.</p></article>
        <article><span>RELEASE</span><h3>Match access to risk</h3><p>Before releasing a system or capability, consider misuse, security, privacy, reliability and the consequences of failure. Where review is incomplete, state the limitation and restrict the claim.</p></article>
      </div>
    </section>
    <section className="wrap section policy-positions">
      <div className="section-heading"><div><Label>OPEN RESEARCH POSITIONS</Label><h2>Questions we expect the work to challenge.</h2></div><p>These are working conjectures, not established findings. They are useful only if experiments can show where they are wrong.</p></div>
      <div className="policy-principles">
        <article><span>C1</span><div><h3>Generality should be measured by transfer.</h3><p>Performance on familiar tasks is insufficient. A stronger account of generality should test adaptation to new task structures, delayed retention and distribution shift.</p></div></article>
        <article><span>C2</span><div><h3>Memory needs more than similarity.</h3><p>Useful memory may need to preserve when a claim held, where it came from, what superseded it and how confident the system should be in retrieving it.</p></div></article>
        <article><span>C3</span><div><h3>Reliable action depends on the effect boundary.</h3><p>Checking a proposal before a network call may not be enough if evidence, authority or resource state can change before the target applies it.</p></div></article>
        <article><span>C4</span><div><h3>Autonomy must be evaluated over time.</h3><p>Short successful demonstrations do not establish durable performance. Long-horizon tests should include interruption, recovery, resource limits and independent verification.</p></div></article>
      </div>
      <p className="research-evaluation-note">These conjectures may be revised or rejected as evidence accumulates. Their presence on this page is not evidence that Vishn has validated them.</p>
    </section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>SCOPE AND LIMITATIONS</Label><h2>A public commitment, not a guarantee.</h2></div><div><p>This policy is not legal advice, a security certification or a guarantee that risk can be eliminated. It does not imply that every listed safeguard is active in every current system.</p><p>Current capabilities and limitations are described on the relevant research and product pages. Where a control has not been implemented or independently evaluated, we will say so.</p><p>Policy owner: Vishn. Scope: public research, engineering and systems. Review: when material capabilities, risks or operating conditions change.</p></div></div></section>
  </div>;
}
