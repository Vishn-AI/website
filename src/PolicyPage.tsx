const Arrow=()=> <span aria-hidden="true">↗</span>;
const Eyebrow=({children}:{children:string})=><p className="v2-eyebrow">{children}</p>;
const standards=[
 ['Research integrity','State the question, method, assumptions and evidence. Do not extend a result beyond the conditions tested.'],
 ['Evidence and uncertainty','Distinguish proposals, specifications, implementations, evaluations and independent replications. Preserve negative and inconclusive findings.'],
 ['Reproducibility','Record code versions, dependencies, inputs, seeds and configuration. Make the process inspectable where it is safe and lawful to do so.'],
 ['Human authority','Technical access is not permission. External actions must use explicit, scoped and revocable authority, with approval where the consequences require it.'],
 ['Safety and containment','Define operating limits and failure conditions. Prefer least privilege, reversible operations and safe stopping over unchecked execution.'],
 ['Privacy and security','Collect only necessary information. Protect credentials and confidential records, and restrict access to those who need it.'],
 ['Evaluation quality','Use relevant baselines and held-out tests. Report sample sizes, uncertainty, failure modes and the limits of the evaluation.'],
 ['Public communication','Describe implemented capabilities accurately. Label synthetic data and conceptual illustrations. Avoid unsupported claims of novelty or autonomy.'],
 ['Correction and accountability','Correct material errors and preserve the history needed to understand what changed and why.']
];
export function PolicyPage(){return <div className="ah-page ah-policy-page">
 <header className="ah-page-hero ah-policy-hero"><div className="ah-page-kicker"><span>VISHN / POLICY</span><span>PUBLIC STANDARD · VERSION 1.0</span></div><Eyebrow>POLICY</Eyebrow><h1>Principles for responsible research and engineering.</h1><p className="ah-page-deck">The standards that guide how Vishn develops, evaluates and describes its work.</p><p className="ah-page-intro">This policy states the standard we intend to meet. It is not a certification that every control is already implemented.</p></header>
 <section className="ah-split-band"><div><Eyebrow>THE GOVERNING PRINCIPLE</Eyebrow><h2>Evidence limits the claim. Authority limits the action.</h2></div><div><p>A written policy is not a safeguard by itself. Each system record must state which controls exist, which have been tested and which remain planned. When a control is absent, that limitation must be visible.</p></div></section>
 <section className="ah-section"><div className="ah-section-heading"><div><Eyebrow>THE STANDARD</Eyebrow><h2>Commitments that guide decisions.</h2></div><p>These principles apply to research design, implementation, evaluation, release and revision.</p></div><div className="ah-policy-list">{standards.map(([title,copy],i)=><article key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>
 <section className="ah-research-note"><div><Eyebrow>STATUS AND LIMITATIONS</Eyebrow><h2>A standard, not a promise of zero risk.</h2></div><p>No policy can eliminate uncertainty. For any particular system or experiment, consult its technical record for the implemented scope, evidence status and known limitations. Where those details are absent, the capability should be treated as unverified.</p></section>
</div>}