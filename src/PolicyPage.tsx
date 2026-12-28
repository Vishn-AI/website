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
    <section className="subhero wrap"><Label>VISHN / POLICY</Label><h1>Principles for responsible research and deployment.</h1><p className="subhero-deck">Our work concerns systems that may increasingly influence decisions and carry out tasks. These principles describe the standards we use to guide research, engineering, evaluation and deployment.</p></section>
    <section className="wrap section policy-intro"><div className="section-heading"><div><Label>OUR POSITION</Label><h2>Capability does not remove responsibility.</h2></div><p>We aim to build useful systems while remaining clear about what they can do, what they cannot yet do and who remains accountable for their use.</p></div>
      <div className="policy-principles">{principles.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>APPLICATION</Label><h2>Safeguards belong in the system.</h2></div><div><p>These principles are implemented through scoped permissions, provenance, evaluation, human review, audit records and postcondition checks. Where those controls are absent or unverified, the capability must be described as limited or unavailable.</p><p>This policy is a statement of current principles, not a certification, legal opinion or claim that every control has been implemented in every system.</p></div></div></section>
  </div>;
}
