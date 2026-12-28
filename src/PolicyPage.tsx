const Label = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;

const principles = [
  ['Evidence and public claims','We distinguish implemented capabilities, active experiments, proposed work and untested hypotheses. Public claims must be traceable to evidence and proportionate to its strength.'],
  ['Human authority and consequential action','Systems should not infer permission from capability. Actions with financial, legal, security or material operational consequences require explicit authority, scoped permissions and a record of the decision.'],
  ['Privacy and data stewardship','Collect only information needed for a defined purpose. Minimise retention, restrict access, protect credentials and avoid placing confidential customer records in public channels or demonstrations.'],
  ['Reliability and independent verification','A requested action is not a completed action until its postconditions are checked against an appropriate source. Unknown, partial and failed outcomes must remain distinguishable.'],
  ['Evaluation and disclosure','Evaluation should include competent baselines, adversarial cases, failure analysis and reproducible protocols. Material limitations and known incidents should be communicated clearly.'],
  ['Learning and change control','System updates should be measured against a stable reference, reviewed for regressions and reversible where practical. An improvement claim requires comparative evidence.'],
];

export function PolicyPage() {
  return <div className="policy-page">
    <section className="subhero wrap"><Label>VISHN / POLICY</Label><h1>A public account of how we work.</h1><p className="subhero-deck">This policy describes the principles governing Vishn's research, engineering and public systems. It is intended to make our commitments and present limitations legible to users, collaborators and independent reviewers.</p></section>
    <section className="wrap section policy-intro"><div className="section-heading"><div><Label>OUR POSITION</Label><h2>The standard applies at every stage.</h2></div><p>Research, development and deployment are connected responsibilities. A capability is not ready for consequential use merely because it works in a demonstration.</p></div>
      <div className="policy-principles">{principles.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>
    <section className="wrap section policy-commitments">
      <div className="section-heading"><div><Label>HOW THE POLICY IS APPLIED</Label><h2>Commitments that can be examined.</h2></div><p>A policy has value only when it changes design decisions and can be checked against the system. These commitments guide implementation and public reporting.</p></div>
      <div className="policy-commitment-grid">
        <article><span>01</span><h3>Before development</h3><p>Define the intended use, affected parties, data boundaries, threat assumptions and conditions under which the system must defer.</p></article>
        <article><span>02</span><h3>Before release</h3><p>Test the stated capability, document known failure modes, review access controls and verify that the public description matches the implementation.</p></article>
        <article><span>03</span><h3>After release</h3><p>Monitor for regressions, preserve incident context, provide a route to report concerns and correct misleading claims when evidence changes.</p></article>
      </div>
    </section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>STATUS & SCOPE</Label><h2>Principles are not certifications.</h2></div><div><p>These principles are intended to guide the work. They do not constitute a security certification, legal opinion, guarantee of risk elimination or claim that every safeguard is implemented in every current system.</p><p>Current system capabilities and limitations are described on the relevant product and research pages. Where a control has not been implemented or independently checked, we will not describe it as established.</p><p>Policy owner: Vishn · Applies to public research and systems · Review: as capabilities and evidence change.</p></div></div></section>
  </div>;
}
