import { useMemo, useState } from 'react';

const papers = [
  { kind: 'FORMAL MODEL', title: 'The validation-to-effect gap in delegated action', href: '/research/decision-validity', description: 'What must still be true at the moment an operation takes effect?', image: '/artwork/home-evidence-still-life.svg', alt: 'Decision validity conditions converging at a guarded effect boundary.' },
  { kind: 'SYNTHETIC STUDY', title: 'Evidence-bound decisions under delayed correction', href: '/research/evidence-bound-decisions', description: 'How should a decision change when its supporting record is corrected later?', image: '/artwork/evidence-revision-plate.svg', alt: 'A timeline showing an evidence record arriving, changing and being revalidated.' },
  { kind: 'SYNTHETIC STUDY', title: 'When many reports are only one source', href: '/research/correlated-evidence', description: 'When does apparent agreement conceal a shared origin?', image: '/artwork/correlated-evidence-plate.svg', alt: 'Multiple reports connected to a single upstream source.' }
];

function ArrowMark() {
  return <svg className="vh-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function DecisionCheck() {
  const [evidenceCurrent, setEvidenceCurrent] = useState(true);
  const [authorityCurrent, setAuthorityCurrent] = useState(true);
  const [checked, setChecked] = useState(true);
  const canProceed = evidenceCurrent && authorityCurrent;
  const result = useMemo(() => {
    if (!evidenceCurrent) return { title: 'Do not proceed', detail: 'The evidence changed after the decision. The original justification is no longer current.', code: 'EVIDENCE VERSION MISMATCH' };
    if (!authorityCurrent) return { title: 'Do not proceed', detail: 'The authority has been revoked or changed. The operation must be reviewed again.', code: 'AUTHORITY NO LONGER VALID' };
    return { title: 'Preconditions still hold', detail: 'The evidence version and authority match the decision record. A real target would still need to enforce the condition atomically at commit.', code: 'PRE-FLIGHT CHECK PASSED' };
  }, [evidenceCurrent, authorityCurrent]);
  const toggleEvidence = () => { setEvidenceCurrent(v => !v); setChecked(false); };
  const toggleAuthority = () => { setAuthorityCurrent(v => !v); setChecked(false); };
  const reset = () => { setEvidenceCurrent(true); setAuthorityCurrent(true); setChecked(true); };
  return <section className="vh-decision-demo" aria-labelledby="vh-demo-title">
    <div className="vh-demo-heading">
      <p className="vh-home-label">TRY THE MECHANISM</p>
      <h2 id="vh-demo-title">A decision is not a permanent permission.</h2>
      <p>Change the facts after a decision has been recorded. Then check whether its original basis still holds.</p>
    </div>
    <div className="vh-demo-console">
      <div className="vh-demo-record">
        <div className="vh-demo-record-head"><span>DECISION RECORD · OP-014</span><span className="vh-demo-live"><i/> LOCAL MODEL</span></div>
        <div className="vh-demo-decision"><span>Requested operation</span><strong>Release an approved order</strong></div>
        <div className="vh-demo-condition">
          <div><span>Evidence version</span><strong>{evidenceCurrent ? 'Revision 08 · current' : 'Revision 09 · changed'}</strong></div>
          <button type="button" className={evidenceCurrent ? 'vh-demo-toggle is-current' : 'vh-demo-toggle is-changed'} onClick={toggleEvidence} aria-pressed={!evidenceCurrent}>{evidenceCurrent ? 'Simulate correction' : 'Restore evidence'}</button>
        </div>
        <div className="vh-demo-condition">
          <div><span>Authority</span><strong>{authorityCurrent ? 'Approval active' : 'Approval revoked'}</strong></div>
          <button type="button" className={authorityCurrent ? 'vh-demo-toggle is-current' : 'vh-demo-toggle is-changed'} onClick={toggleAuthority} aria-pressed={!authorityCurrent}>{authorityCurrent ? 'Revoke approval' : 'Restore approval'}</button>
        </div>
        <div className="vh-demo-actions"><button type="button" className="vh-demo-run" onClick={() => setChecked(true)}>Recheck decision <ArrowMark/></button><button type="button" className="vh-demo-reset" onClick={reset}>Reset example</button></div>
      </div>
      <div className={checked ? (canProceed ? 'vh-demo-result is-valid' : 'vh-demo-result is-blocked') : 'vh-demo-result is-pending'} aria-live="polite">
        <span className="vh-demo-result-label">{checked ? result.code : 'STATE CHANGED · RECHECK REQUIRED'}</span>
        <div className="vh-demo-result-symbol" aria-hidden="true">{checked ? (canProceed ? '✓' : '×') : '…'}</div>
        <h3>{checked ? result.title : 'Decision not yet revalidated'}</h3>
        <p>{checked ? result.detail : 'A changed record is not silently accepted. Run the check again to evaluate the new state.'}</p>
        <small>Illustrative local model. No external operation is performed.</small>
      </div>
    </div>
  </section>;
}

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-hero">
      <p className="vh-home-eyebrow">VISHN / RESEARCH AND ENGINEERING</p>
      <h1 className="vh-home-truth">A decision should not outlive the evidence that supports it.</h1>
      <p className="vh-home-introduction">Vishn is an independent research and engineering initiative. We study how intelligent systems preserve the evidence behind a decision, detect when that basis changes, and verify what happened after an action.</p>
      <div className="vh-home-actions"><a className="vh-home-primary" href="/research">Explore the research <ArrowMark/></a><a className="vh-home-secondary" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the core <ArrowMark/></a></div>
      <div className="vh-home-proofline"><span>FORMAL MODELS</span><span>EXECUTABLE SYSTEMS</span><span>CONTROLLED EVALUATION</span></div>
    </header>

    <figure className="vh-home-image">
      <img src="/artwork/decision-validity-plate.svg" alt="An editorial still life of layered research folios, translucent evidence panels and a brass instrument, set against fine contour lines." loading="eager" decoding="async" />
      <figcaption><span>RESEARCH FIGURE 01</span><span>Conditions that must remain valid when an operation takes effect.</span></figcaption>
    </figure>

    <DecisionCheck/>

    <section className="vh-home-research-engineering">
      <div className="vh-home-section-head"><div><p className="vh-home-label">THE CURRENT RESEARCH</p><h2>Three questions. Three inspectable studies.</h2></div><p>The work is deliberately narrow. Each publication states what was tested, what the result supports and what remains unresolved.</p></div>
      <div className="vh-home-paper-grid">
        {papers.map((paper,index)=><article className="vh-home-paper" key={paper.href}>
          <a className="vh-home-paper-image" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/></a>
          <div className="vh-home-paper-meta"><span>0{index+1} / {paper.kind}</span><span>VISHN RESEARCH</span></div>
          <h3><a href={paper.href}>{paper.title}</a></h3>
          <p>{paper.description}</p>
          <a className="vh-home-paper-link" href={paper.href}>Read the paper <ArrowMark/></a>
        </article>)}
      </div>
      <a className="vh-home-all-research" href="/research">View the research archive <ArrowMark/></a>
    </section>

    <section className="vh-home-method">
      <div><p className="vh-home-label">HOW THE WORK PROCEEDS</p><h2>Make the claim precise. Build the mechanism. Try to break it.</h2></div>
      <div className="vh-home-method-grid">
        <article><span>01</span><h3>Formalise</h3><p>Define the state, assumptions, decision rule and conditions that would make it fail.</p></article>
        <article><span>02</span><h3>Implement</h3><p>Build a working mechanism with explicit inputs, bounded execution and inspectable outputs.</p></article>
        <article><span>03</span><h3>Evaluate</h3><p>Compare against baselines, test changed conditions and report the limits alongside the result.</p></article>
      </div>
    </section>

    <section className="vh-home-closing">
      <p className="vh-home-label">THE STANDARD</p>
      <h2>Show the work. Keep the limits visible.</h2>
      <p>We publish what has been specified, implemented and evaluated. We do not treat a prototype as a proven capability, a synthetic result as customer evidence, or a running process as independent intelligence.</p>
      <a href="/systems">See the systems and their current limits <ArrowMark/></a>
    </section>
  </div>;
}
