import { useMemo, useState } from 'react';

const papers = [
  { kind: 'FORMAL MODEL', number: '01', title: 'The validation-to-effect gap', href: '/research/decision-validity', description: 'What must remain true between approving an operation and the moment it changes an external system?', image: '/artwork/study-boundary.svg', alt: 'A sculptural arrangement of intersecting brass rings and stone forms.' },
  { kind: 'SYNTHETIC STUDY', number: '02', title: 'Evidence under delayed correction', href: '/research/evidence-bound-decisions', description: 'How should a decision change when its supporting record is revised after the fact?', image: '/artwork/study-evidence.svg', alt: 'Layered translucent sheets and a sequence of small ceramic forms.' },
  { kind: 'SYNTHETIC STUDY', number: '03', title: 'When many reports share one source', href: '/research/correlated-evidence', description: 'When does apparent agreement conceal a common origin?', image: '/artwork/study-sources.svg', alt: 'A branching arrangement of fine metal rods and connected stone spheres.' }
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
    if (!evidenceCurrent) return { title: 'Review required', detail: 'The evidence changed after the decision. Its original justification is no longer current.', code: 'EVIDENCE VERSION MISMATCH' };
    if (!authorityCurrent) return { title: 'Review required', detail: 'The approval is no longer active. The operation must be assessed again.', code: 'AUTHORITY NO LONGER VALID' };
    return { title: 'Preconditions still hold', detail: 'The evidence version and approval match the decision record. A real system would still need to enforce this condition atomically at commit.', code: 'PRE-FLIGHT CHECK PASSED' };
  }, [evidenceCurrent, authorityCurrent]);
  const reset = () => { setEvidenceCurrent(true); setAuthorityCurrent(true); setChecked(true); };
  return <section className="vh-decision-demo" aria-labelledby="vh-demo-title">
    <div className="vh-demo-heading">
      <p className="vh-home-label">AN INTERACTIVE EXAMPLE</p>
      <h2 id="vh-demo-title">Approval is not permanent permission.</h2>
      <p>Change the evidence or revoke the approval. Then recheck the original decision.</p>
    </div>
    <div className="vh-demo-console">
      <div className="vh-demo-record">
        <div className="vh-demo-record-head"><span>ILLUSTRATIVE DECISION · OP-014</span><span className="vh-demo-live"><i/> LOCAL EXAMPLE</span></div>
        <div className="vh-demo-decision"><span>Requested operation</span><strong>Release an approved order</strong></div>
        <div className="vh-demo-condition">
          <div><span>Evidence</span><strong>{evidenceCurrent ? 'Revision 08 · current' : 'Revision 09 · changed'}</strong></div>
          <button type="button" className="vh-demo-toggle" onClick={() => { setEvidenceCurrent(v => !v); setChecked(false); }}>{evidenceCurrent ? 'Simulate correction' : 'Restore evidence'}</button>
        </div>
        <div className="vh-demo-condition">
          <div><span>Approval</span><strong>{authorityCurrent ? 'Active' : 'Revoked'}</strong></div>
          <button type="button" className="vh-demo-toggle" onClick={() => { setAuthorityCurrent(v => !v); setChecked(false); }}>{authorityCurrent ? 'Revoke approval' : 'Restore approval'}</button>
        </div>
        <div className="vh-demo-actions"><button type="button" className="vh-demo-run" onClick={() => setChecked(true)}>Recheck decision <ArrowMark/></button><button type="button" className="vh-demo-reset" onClick={reset}>Reset example</button></div>
      </div>
      <div className={checked ? (canProceed ? 'vh-demo-result is-valid' : 'vh-demo-result is-blocked') : 'vh-demo-result is-pending'} aria-live="polite">
        <span className="vh-demo-result-label">{checked ? result.code : 'STATE CHANGED · RECHECK REQUIRED'}</span>
        <div className="vh-demo-result-symbol" aria-hidden="true">{checked ? (canProceed ? '✓' : '—') : '…'}</div>
        <h3>{checked ? result.title : 'Decision not yet revalidated'}</h3>
        <p>{checked ? result.detail : 'The changed record is not silently accepted. Run the check again to evaluate the new state.'}</p>
        <small>Illustrative local model. No external operation is performed.</small>
      </div>
    </div>
  </section>;
}

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-hero">
      <p className="vh-home-eyebrow">VISHN <span>RESEARCH & ENGINEERING</span></p>
      <h1 className="vh-home-truth">Intelligence must do more than produce an answer.</h1>
      <p className="vh-home-introduction">We research and build systems that can maintain a useful model of the world, revise decisions when evidence changes, and verify the effects of their actions.</p>
      <div className="vh-home-actions"><a className="vh-home-primary" href="/research">Explore the research <ArrowMark/></a><a className="vh-home-secondary" href="/systems">See what we are building <ArrowMark/></a></div>
      <div className="vh-home-proofline"><span>MATHEMATICAL MODELS</span><span>WORKING IMPLEMENTATIONS</span><span>CONTROLLED EVALUATION</span></div>
    </header>

    <figure className="vh-home-image">
      <img src="/artwork/vishn-editorial-still-life.svg" alt="A quiet editorial still life of sculptural stone forms, translucent vellum and a brass astronomical instrument." loading="eager" decoding="async" />
      <figcaption><span>VISHN / RESEARCH AND ENGINEERING</span><span>Models, evidence and the changing world.</span></figcaption>
    </figure>

    <section className="vh-home-statement">
      <p className="vh-home-label">THE PROBLEM</p>
      <div className="vh-home-statement-copy"><h2>A plausible answer is not the same as a dependable system.</h2><p>Useful intelligence must do more than respond. It must preserve where information came from, distinguish observation from inference, recognise when its assumptions no longer hold, and check whether an action produced the intended result. These are engineering problems as much as research questions.</p></div>
    </section>

    <DecisionCheck/>

    <section className="vh-home-research-engineering">
      <div className="vh-home-section-head"><div><p className="vh-home-label">SELECTED RESEARCH</p><h2>Specific questions. Open methods. Bounded claims.</h2></div><p>Our published work examines decision validity, changing evidence and source dependence. Each study states what was tested, what its findings support and what remains unresolved.</p></div>
      <div className="vh-home-paper-grid">{papers.map(paper=><article className="vh-home-paper" key={paper.href}>
        <a className="vh-home-paper-image" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/></a>
        <div className="vh-home-paper-meta"><span>{paper.number} / {paper.kind}</span><span>VISHN RESEARCH</span></div>
        <h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.description}</p>
        <a className="vh-home-paper-link" href={paper.href}>Read the study <ArrowMark/></a>
      </article>)}</div>
      <a className="vh-home-all-research" href="/research">Explore all research <ArrowMark/></a>
    </section>

    <section className="vh-home-method">
      <div><p className="vh-home-label">OUR METHOD</p><h2>Make the claim precise. Build the mechanism. Try to break it.</h2></div>
      <div className="vh-home-method-grid">
        <article><span>01</span><h3>Formalise</h3><p>Define the state, assumptions, decision rule and conditions that would make the claim fail.</p></article>
        <article><span>02</span><h3>Build</h3><p>Implement a bounded mechanism with explicit inputs, inspectable state and reproducible outputs.</p></article>
        <article><span>03</span><h3>Evaluate</h3><p>Compare against baselines, test changed conditions and publish limitations alongside results.</p></article>
      </div>
    </section>

    <section className="vh-home-closing">
      <p className="vh-home-label">A STANDARD OF EVIDENCE</p><h2>Show the work. Keep the limits visible.</h2>
      <p>A formal model, a synthetic experiment and a deployed system establish different things. We keep those distinctions clear. We do not present a prototype as a proven capability or a research direction as a finished product.</p>
      <a href="/systems">Read the current systems record <ArrowMark/></a>
    </section>
  </div>;
}
