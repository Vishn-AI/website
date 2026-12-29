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
      <h1>Standards for research, engineering and public claims.</h1>
      <p className="subhero-deck">This policy describes the standards that guide Vishn's research, engineering and public communication. It applies to design, evaluation, release and revision. It is a statement of commitments, not a certification that every safeguard is already implemented.</p>
      <div className="policy-meta"><span>POLICY / 001</span><span>PUBLIC VERSION · DECEMBER 2026</span><span>REVIEWED AS THE WORK CHANGES</span></div>
    </section>
    <section className="wrap section policy-intro">
      <div className="section-heading"><div><Label>OUR POSITION</Label><h2>A capability claim requires evidence. Permission requires authority.</h2></div><p>Systems that influence decisions must account for uncertainty, affected people, operational context and failure. Ambition does not lower the standard of evidence or grant permission to act.</p></div>
      <div className="policy-principles">{principles.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>
    <section className="wrap section policy-commitments">
      <div className="section-heading"><div><Label>IMPLEMENTATION</Label><h2>How these principles shape the work.</h2></div><p>Policy is useful only when it changes engineering decisions and can be examined against actual system behaviour.</p></div>
      <div className="policy-commitment-grid">
        <article><span>BEFORE DEVELOPMENT</span><h3>Define the boundary</h3><p>Specify intended use, excluded use, data scope, authority model, threat assumptions, resource limits and conditions requiring deferral.</p></article>
        <article><span>BEFORE RELEASE</span><h3>Test the claim</h3><p>Verify the implementation, evaluate relevant failure modes, review access controls and ensure public descriptions match shipped behaviour.</p></article>
        <article><span>AFTER RELEASE</span><h3>Preserve accountability</h3><p>Monitor regressions, retain incident context, provide a route for reporting concerns and revise claims when the evidence changes.</p></article>
      </div>
    </section>
    <section className="wrap section policy-oversight"><div className="section-heading"><div><Label>REVIEW AND ACCOUNTABILITY</Label><h2>Commitments must be tested against implementation.</h2></div><p>A policy cannot establish that a safeguard works. Each system should document its implemented capabilities, relevant evaluations and known limitations. Material changes should prompt a review of controls and public claims.</p></div><div className="policy-commitment-grid"><article><span>PUBLIC RECORD</span><h3>Versioned claims</h3><p>Identify the release, status and evidence behind material capability statements. Correct outdated descriptions when the implementation changes.</p></article><article><span>REPORTING</span><h3>Concerns and incidents</h3><p>Provide a route for reporting reproducible defects, security concerns and misleading claims. Public channels must not receive sensitive information.</p></article><article><span>REASSESSMENT</span><h3>Review when risk changes</h3><p>Reassess controls when capability, access, data sensitivity or operational impact materially changes. A prior review is not permanent approval.</p></article></div></section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>SCOPE AND LIMITATIONS</Label><h2>A public commitment, not a guarantee.</h2></div><div><p>This policy is not legal advice, a security certification or a guarantee that risk can be eliminated. It does not imply that every listed safeguard is active in every current system.</p><p>Current capabilities and limitations are described on the relevant research and product pages. Where a control has not been implemented or independently evaluated, we will say so.</p><p>Policy owner: Vishn. Scope: public research, engineering and systems. Review: when material capabilities, risks or operating conditions change.</p></div></div></section>
  </div>;
}
