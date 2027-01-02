import { useMemo, useState } from 'react';

const papers = [
  {
    type: 'FORMAL MODEL',
    title: 'The validation-to-effect gap',
    summary: 'What must remain true between approving an operation and the moment it changes the world?',
    href: '/research/decision-validity',
    image: '/artwork/decision-boundary-study.svg',
    alt: 'A brass ring suspended across translucent architectural planes.'
  },
  {
    type: 'SYNTHETIC STUDY',
    title: 'Decisions under delayed correction',
    summary: 'How should a system respond when the record behind a decision changes?',
    href: '/research/evidence-bound-decisions',
    image: '/artwork/temporal-evidence-study.svg',
    alt: 'Layers of translucent paper and glass arranged along a fine temporal arc.'
  },
  {
    type: 'SYNTHETIC STUDY',
    title: 'When many reports are one source',
    summary: 'How can a system distinguish independent evidence from repeated information?',
    href: '/research/correlated-evidence',
    image: '/artwork/source-dependence-study.svg',
    alt: 'Several fine paths converging into a single illuminated source.'
  }
];

function Arrow() {
  return <svg className="vh-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function DecisionCheck() {
  const [evidenceCurrent, setEvidenceCurrent] = useState(true);
  const [authorityCurrent, setAuthorityCurrent] = useState(true);
  const [checked, setChecked] = useState(true);
  const canProceed = evidenceCurrent && authorityCurrent;
  const result = useMemo(() => {
    if (!evidenceCurrent) return { title: 'Review required', detail: 'The evidence has changed. The decision must be evaluated against the revised record.', code: 'EVIDENCE VERSION CHANGED' };
    if (!authorityCurrent) return { title: 'Approval is no longer valid', detail: 'The authority has been withdrawn. The operation must not rely on the earlier approval.', code: 'AUTHORITY WITHDRAWN' };
    return { title: 'Recorded conditions still hold', detail: 'The evidence version and approval match the decision record. A real system must still enforce these conditions at the point of commit.', code: 'LOCAL CHECK PASSED' };
  }, [evidenceCurrent, authorityCurrent]);
  const reset = () => { setEvidenceCurrent(true); setAuthorityCurrent(true); setChecked(true); };
  return <section className="vh-decision-demo" aria-labelledby="vh-demo-title">
    <div className="vh-demo-heading">
      <p className="vh-home-label">AN INTERACTIVE EXAMPLE</p>
      <h2 id="vh-demo-title">Approval is a condition, not a blank cheque.</h2>
      <p>Change the evidence or withdraw approval. Then recheck the decision against the state that exists now.</p>
    </div>
    <div className="vh-demo-console">
      <div className="vh-demo-record">
        <div className="vh-demo-record-head"><span>ILLUSTRATIVE DECISION · OP-014</span><span className="vh-demo-live"><i/> LOCAL CHECK</span></div>
        <div className="vh-demo-decision"><span>Requested operation</span><strong>Release an approved order</strong></div>
        <div className="vh-demo-condition">
          <div><span>Evidence record</span><strong>{evidenceCurrent ? 'Revision 08 · current' : 'Revision 09 · changed'}</strong></div>
          <button type="button" className={evidenceCurrent ? 'vh-demo-toggle is-current' : 'vh-demo-toggle is-changed'} onClick={() => { setEvidenceCurrent(v => !v); setChecked(false); }} aria-pressed={!evidenceCurrent}>{evidenceCurrent ? 'Change evidence' : 'Restore evidence'}</button>
        </div>
        <div className="vh-demo-condition">
          <div><span>Approval</span><strong>{authorityCurrent ? 'Active' : 'Withdrawn'}</strong></div>
          <button type="button" className={authorityCurrent ? 'vh-demo-toggle is-current' : 'vh-demo-toggle is-changed'} onClick={() => { setAuthorityCurrent(v => !v); setChecked(false); }} aria-pressed={!authorityCurrent}>{authorityCurrent ? 'Withdraw approval' : 'Restore approval'}</button>
        </div>
        <div className="vh-demo-actions"><button type="button" className="vh-demo-run" onClick={() => setChecked(true)}>Recheck decision <Arrow/></button><button type="button" className="vh-demo-reset" onClick={reset}>Reset example</button></div>
      </div>
      <div className={checked ? (canProceed ? 'vh-demo-result is-valid' : 'vh-demo-result is-blocked') : 'vh-demo-result is-pending'} aria-live="polite">
        <span className="vh-demo-result-label">{checked ? result.code : 'STATE CHANGED · CHECK REQUIRED'}</span>
        <div className="vh-demo-result-symbol" aria-hidden="true">{checked ? (canProceed ? '✓' : '×') : '…'}</div>
        <h3>{checked ? result.title : 'The decision has not been rechecked'}</h3>
        <p>{checked ? result.detail : 'The state changed after the original decision. Run the check again before relying on it.'}</p>
        <small>This is a local illustration of a decision rule. It does not connect to or change an external system.</small>
      </div>
    </div>
  </section>;
}

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-hero">
      <div className="vh-home-hero-copy">
        <p className="vh-home-eyebrow">VISHN <span>—</span> INDEPENDENT RESEARCH AND ENGINEERING</p>
        <h1 className="vh-home-truth">Intelligence must answer to the world it acts in.</h1>
        <p className="vh-home-introduction">Vishn is an independent research and engineering initiative developing the foundations of reliable intelligent systems. We study how systems build a picture of the world, preserve the evidence behind a decision, revise what they believe and establish whether an action had the intended effect.</p>
        <div className="vh-home-actions">
          <a className="vh-home-primary" href="/research">Explore the research <Arrow/></a>
          <a className="vh-home-secondary" href="/systems">See what exists today <Arrow/></a>
        </div>
        <div className="vh-home-proofline"><span>MATHEMATICAL MODELS</span><span>WORKING SYSTEMS</span><span>REPRODUCIBLE EVALUATION</span></div>
      </div>
      <figure className="vh-home-image">
        <img src="/artwork/vishn-hero-field.svg" alt="An abstract still life of a translucent glass form, a brass arc and layered stone planes in warm natural light." fetchPriority="high" decoding="async"/>
        <figcaption><span>VISHN / RESEARCH</span><span>Representation, evidence and state</span></figcaption>
      </figure>
    </header>

    <section className="vh-home-statement">
      <div><p className="vh-home-label">THE QUESTION</p><span className="vh-home-index">01 / 03</span></div>
      <div className="vh-home-statement-copy">
        <h2>A system can give a convincing answer and still misunderstand the situation.</h2>
        <p>It can rely on an outdated record, mistake repeated reports for independent evidence or carry an old approval into a changed situation. The problem is not only whether a system can reason. It is whether its reasoning remains connected to reality as information and circumstances change.</p>
      </div>
    </section>

    <DecisionCheck/>

    <section className="vh-home-research-engineering">
      <div className="vh-home-section-head">
        <div><p className="vh-home-label">SELECTED RESEARCH</p><h2>Specific questions. Public methods. Inspectable results.</h2></div>
        <p>Our current work examines evidence, decision validity and the conditions under which an operation can be trusted. Each publication separates its method, findings and limitations.</p>
      </div>
      <div className="vh-home-paper-grid">
        {papers.map((paper, index) => <article className="vh-home-paper" key={paper.href}>
          <a className="vh-home-paper-image" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/></a>
          <div className="vh-home-paper-meta"><span>0{index + 1} / {paper.type}</span><span>RESEARCH NOTE</span></div>
          <h3><a href={paper.href}>{paper.title}</a></h3>
          <p>{paper.summary}</p>
          <a className="vh-home-paper-link" href={paper.href}>Read the research <Arrow/></a>
        </article>)}
      </div>
      <a className="vh-home-all-research" href="/research">Browse the research programme <Arrow/></a>
    </section>

    <section className="vh-home-method">
      <div><p className="vh-home-label">HOW WE WORK</p><h2>Build carefully. Test honestly. Publish the record.</h2></div>
      <div className="vh-home-method-grid">
        <article><span>01</span><h3>Define</h3><p>State the question, assumptions and conditions that would count against the claim.</p></article>
        <article><span>02</span><h3>Build</h3><p>Implement a bounded mechanism with explicit inputs, observable state and recoverable behaviour.</p></article>
        <article><span>03</span><h3>Test</h3><p>Compare against relevant baselines, examine failure cases and preserve the evidence.</p></article>
      </div>
    </section>

    <section className="vh-home-closing">
      <p className="vh-home-label">THE STANDARD</p>
      <h2>Show what works. Say what does not.</h2>
      <p>A prototype is not a proven capability. A synthetic result is not evidence from a customer environment. A process that runs repeatedly is not, by itself, independent intelligence. We keep those distinctions visible because the work should be judged by what can be examined.</p>
      <a href="/systems">Read the systems record <Arrow/></a>
    </section>
  </div>;
}
