import { useState } from 'react';
import { OperationalMap } from './components/OperationalMap';
import { ResearchEvidenceFigure } from './components/ResearchEvidenceFigure';

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;

function ResearchPlate() {
  return <div className="research-plate" role="img" aria-label="A clear, curved glass membrane catching a narrow line of light">
    <svg viewBox="0 0 760 500" aria-hidden="true">
      <defs>
        <linearGradient id="membrane-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".42" />
          <stop offset=".42" stopColor="#ffffff" stopOpacity=".08" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id="membrane-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
          <stop offset=".5" stopColor="#9c9285" stopOpacity=".28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".72" />
        </linearGradient>
        <filter id="membrane-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>
      <ellipse cx="390" cy="390" rx="250" ry="34" fill="#655b50" opacity=".12" filter="url(#membrane-shadow)" />
      <path className="membrane-sheet" d="M82 296 C148 94 293 40 427 112 C548 176 596 82 681 113 C635 199 655 285 573 335 C468 399 315 340 213 388 C139 423 80 379 82 296Z" fill="url(#membrane-fill)" stroke="url(#membrane-edge)" strokeWidth="2"/>
      <path d="M94 291 C160 118 291 70 419 133 C538 192 596 112 661 130" fill="none" stroke="#fff" strokeOpacity=".82" strokeWidth="2.2"/>
      <path d="M112 321 C205 250 296 226 393 256 C497 288 576 248 632 194" fill="none" stroke="#fff" strokeOpacity=".48" strokeWidth="1.4"/>
      <path d="M144 355 C242 302 327 300 421 322 C504 341 564 316 603 281" fill="none" stroke="#766b5e" strokeOpacity=".2" strokeWidth="1"/>
      <path d="M172 152 C245 87 328 91 392 126" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5"/>
      <path d="M500 350 C553 338 596 309 623 267" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1.5"/>
    </svg>
  </div>;
}

export function HomePage() {
  return <>
    <section className="hero wrap">
      <div className="hero-meta"><Label>INDEPENDENT RESEARCH & ENGINEERING</Label><span>INDIA · 2026</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <h1>Researching intelligence. Building systems that work.</h1>
          <p className="hero-deck"><strong>Vishn is an independent research and engineering company.</strong> We study how intelligent systems represent information, reason, coordinate and act — then test those capabilities in working systems.</p>
          <p className="hero-detail">Our research is grounded in implementation and evaluation. We publish what works, what fails and what remains unknown.</p>
          <div className="hero-actions"><a className="button button-dark" href="/research">Explore research <Arrow /></a><a className="text-link" href="/company">About Vishn <Arrow /></a></div>
        </div>
        <ResearchPlate />
      </div>
      <div className="hero-foot"><span>FOUNDATIONS / METHODS / EVIDENCE</span><span>RESEARCH NOTE 001</span></div>
    </section>
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>THE CENTRAL QUESTION</Label><div><h2>What makes an intelligent system reliable?</h2><p>It must retain useful context, reason from evidence, adapt to new information and check the result. These capabilities must be demonstrated, not assumed.</p></div></div></section>
    <section className="wrap section"><div className="section-heading"><div><Label>RESEARCH DIRECTIONS</Label><h2>Three areas of investigation.</h2></div><p>Our work focuses on the mechanisms behind dependable intelligent systems.</p></div><div className="direction-grid">
      <article><span>01 / REPRESENTATION</span><h3>State and memory</h3><p>Represent information with its source, timing and uncertainty. Keep changes traceable.</p></article>
      <article><span>02 / REASONING</span><h3>Reasoning and verification</h3><p>Compare explanations, apply constraints and verify conclusions against evidence.</p></article>
      <article><span>03 / ADAPTATION</span><h3>Learning and adaptation</h3><p>Measure changes against baselines. Track regressions and retain the evidence behind each update.</p></article>
    </div></section>
    <section className="dark-band"><div className="wrap dark-grid"><div><Label>ENGINEERING PRINCIPLE</Label><h2>Research must work in practice.</h2></div><div><p>We turn research questions into executable systems, test them against defined conditions and document their limits.</p><a className="light-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the core repository <Arrow /></a></div></div></section>
    <section className="wrap application-section"><div className="application-visual"><div className="app-label">EXAMPLE / FINANCIAL EXCEPTION REVIEW</div><div className="case-screen"><div className="case-screen-head"><span>CASE / FRT-0248</span><span className="case-status">REVIEW REQUIRED</span></div><div className="case-amount"><small>UNRECONCILED BALANCE</small><strong>₹18,420</strong><span>Illustrative interface · synthetic figures</span></div><div className="case-rows"><div><span>Invoice</span><strong>₹84,600</strong><em>Source record</em></div><div><span>Remittance</span><strong>₹66,180</strong><em>Matched amount</em></div><div><span>Deduction</span><strong>₹18,420</strong><em>Evidence unresolved</em></div></div><div className="case-trace"><span>01&nbsp; RECORDS</span><i></i><span>02&nbsp; RECONCILE</span><i></i><span>03&nbsp; VERIFY</span></div></div><div className="app-caption">Synthetic example · no external action taken</div></div><div className="application-copy"><Label>APPLIED SYSTEMS</Label><h2>Business operations, built on research.</h2><p>Vishn Operations applies this work to business processes. The current evaluation covers supplied records, financial reconciliation, evidence checks and draft findings for human review.</p><a className="button button-dark" href="/product">View product <Arrow /></a></div></section>
    <section className="closing-band"><div className="wrap closing-grid"><div><Label>OPEN WORK</Label><h2>See the work. Inspect the evidence.</h2><p>Our research and engineering work is open to inspection. Results are reported with their assumptions and limitations.</p></div><div className="closing-links"><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core implementation <Arrow /></a><a href="https://github.com/Vishn-AI/website" target="_blank" rel="noreferrer">Website source <Arrow /></a><a href="/contact">Research and evaluation enquiries <Arrow /></a></div></div></section>
  </>;
}

export function ProductPage() {
  return <>
    <section className="subhero wrap"><Label>PRODUCT / <span className="product-ket">|v⟩</span></Label><h1>Financial operations, checked against evidence.</h1><p className="subhero-deck">Vishn Operations investigates financial records, reconciles transactions, identifies exceptions and prepares evidence-linked work for human review. It is designed to make operational work inspectable before it is automated.</p></section>
    <OperationalMap />
    <section className="workcase-band"><div className="wrap"><div className="workcase-heading"><Label>FIRST OPERATIONAL WORKFLOW</Label><h2>Freight invoice short-pay review.</h2><p>One specific financial process. One inspectable result. No claims of recovered cash or autonomous collections.</p></div><div className="workcase-grid"><article><span>INPUT</span><h3>Records that disagree.</h3><p>Invoice, remittance, posted payments, reversals, credit notes, deduction codes and supporting evidence references.</p></article><article><span>ANALYSIS</span><h3>Reconcile the case.</h3><p>Match amounts, calculate the remaining balance, organise deductions and identify missing, contradictory or unverified evidence.</p></article><article><span>OUTPUT</span><h3>A reviewable decision file.</h3><p>Case assessment, exception register, source references and a reproducible export. A person decides what happens next.</p></article></div><p className="workcase-boundary">Read-only by design. No payer contact, claim submission, ledger updates or case closure. The public deployment is for synthetic or explicitly approved non-confidential examples.</p></div></section>
    <section className="workcase-band"><div className="wrap"><div className="workcase-heading"><Label>MERCHANT OPERATIONS / EARLY WORKFLOW</Label><h2>Order exceptions, kept in view.</h2><p>Review a supplied order export for overdue fulfilment, stalled tracking, missed delivery estimates and duplicate records.</p></div><div className="workcase-grid"><article><span>INPUT</span><h3>Authorised order records.</h3><p>Provide a JSON export with order state, fulfilment state, ship commitments and tracking timestamps.</p></article><article><span>INVESTIGATION</span><h3>Evidence-linked exceptions.</h3><p>Apply explicit time and status rules. Preserve the fields that support each finding and surface missing commitments.</p></article><article><span>OUTPUT</span><h3>A reviewable exception register.</h3><p>Prioritised findings and a recommended next step for an operator to confirm in the merchant's source system.</p></article></div><p className="workcase-boundary">Read-only review of supplied records. A session-scoped case register is available for follow-up. The public evaluation does not provide authenticated tenant isolation, a live commerce connector or independent source verification. No customer contact or order changes are enabled.</p><a className="button button-dark" href="https://sesha.pages.dev/order-exceptions.html" target="_blank" rel="noreferrer">Open order exception review <Arrow /></a></div></section>
    <section className="wrap section"><div className="section-heading"><div><Label>OPERATING SEQUENCE</Label><h2>From records to a checked result.</h2></div><p>A narrow operating envelope is deliberate. It makes the system’s current behaviour testable.</p></div><div className="steps-grid">{[['01','Observe','Read public pages and supplied records.'],['02','Establish context','Retain source references, time and uncertainty.'],['03','Coordinate','Assign bounded tasks to registered specialist roles.'],['04','Analyse','Use deterministic calculations where exactness matters.'],['05','Verify','Recheck source references and calculated results.'],['06','Deliver','Prepare findings and drafts for human review.']].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>CURRENT LIMITS</Label><h2>What exists. What does not.</h2></div><div><p>The current public evaluation accepts public website pages and user-supplied CSV or JSON records. It coordinates registered specialist roles, performs deterministic financial calculations, checks evidence references and produces read-only findings and draft actions.</p><ul><li>No production identity, tenant isolation or completed independent security review.</li><li>No live bank, accounting, CRM or ERP connector.</li><li>No external business-system writes.</li><li>No independently validated commercial performance, recovered-cash result or ROI benchmark.</li><li>Not a general-purpose assistant or unrestricted autonomous operator.</li></ul><p className="caution">Use synthetic or appropriately authorised test records only. Do not submit confidential production data.</p><div className="hero-actions"><a className="button button-dark" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open the workbench <Arrow /></a><a className="button button-outline" href="https://sesha.pages.dev/freight-dispute.html" target="_blank" rel="noreferrer">Evaluate freight disputes <Arrow /></a><a className="text-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect core implementation <Arrow /></a></div></div></div></section>
  </>;
}

const studies = [
  { id:'EXP-002', title:'Evidence-bound operational decisions', status:'Executed synthetic evaluation', result:'50,000 synthetic cases. Correct decisions: 81.428%; false authorisation: 0%; false blocking: 18.572%.', limit:'The zero false-authorisation result follows from simulator assumptions. It is not a real-world safety guarantee.' },
  { id:'EXP-003', title:'Bitemporal authority selection', status:'Six-case semantic evaluation', result:'The bitemporal authority method selected the expected state in 6 of 6 constructed histories.', limit:'Six semantic counterexamples, not a statistical performance estimate. Bitemporal databases are established prior art; this is not a novelty claim.' },
  { id:'EXP-004', title:'Correlated evidence and false independence', status:'Executed synthetic evaluation', result:'Provenance grouping improved accuracy under strong copying, but reduced it when reports were independent.', limit:'The result is limited to the synthetic evidence generator and its assumptions.' },
  { id:'EXP-006', title:'Temporal provenance under operational faults', status:'Incomplete pilot', result:'The provenance-aware method matched the baseline on two error rates but abstained more often.', limit:'It underperformed when abstention is counted. Six planned fault types remain unimplemented.' },
  { id:'VISHN-R001', title:'Verified intervention-based self-correction', status:'Registered synthetic evaluation · hourly runtime integration', result:'A bounded three-symptom/three-intervention simulator tests whether postcondition-verified feedback can improve recovery and reduce later intervention cost. The implementation, tests and deterministic multi-seed runner are published.', limit:'Stationary, noiseless synthetic environment. No held-out generalisation, open-world causal discovery or real-world operational performance is established.', link:'https://github.com/Vishn-AI/research/tree/main/VISHN-R001' },
];

export function ResearchPage() {
  return <>
    <section className="subhero wrap"><Label>RESEARCH / PROGRAMMES & EVALUATIONS</Label><h1>Intelligence as a system of evidence, decisions and action.</h1><p className="subhero-deck">The research programme asks whether an intelligent system can maintain a revisable, evidence-grounded model of a changing environment and use it to complete bounded work with measurable reliability, safety, recovery and economic value. This is an open research question, not a claim of demonstrated general capability.</p></section>
    <section className="wrap section">
      <div className="section-heading"><div><Label>THE CENTRAL QUESTION</Label><h2>Can intelligence remain reliable when the world changes?</h2></div><p>Organisational state is distributed across records, people, software, commitments and external events. A system must reason from incomplete observations without confusing an assertion with a verified fact.</p></div>
      <div className="direction-grid">
        <article><span>01 / REPRESENTATION</span><h3>State, memory and provenance</h3><p>Represent observations, source lineage, valid time, authority, uncertainty, commitments, decisions and outcomes. Preserve corrections and contradictions rather than flattening them into a single current value.</p></article>
        <article><span>02 / DECISION & CONTROL</span><h3>Evidence and information acquisition</h3><p>Determine when available evidence is sufficient to act, when more information is needed, when authorisation is required and when the correct decision is to defer.</p></article>
        <article><span>03 / COORDINATION</span><h3>Decomposition and specialist work</h3><p>Test whether specialist decomposition improves quality, reliability or cost against a competent single-worker and deterministic baseline. Measure coordination overhead and failure modes.</p></article>
        <article><span>04 / EXECUTION</span><h3>Partial effects and recovery</h3><p>Specify behaviour under retries, duplicate delivery, timeouts, process restarts and ambiguous receipts. A completion message is not evidence that an external state changed.</p></article>
        <article><span>05 / VERIFICATION</span><h3>Postconditions and accountability</h3><p>Identify what independent evidence establishes that an action achieved its intended result. Preserve unknown outcomes and prevent false completion claims.</p></article>
        <article><span>06 / ADAPTATION</span><h3>Learning under constraints</h3><p>Measure improvement under changed conditions while preserving safety limits, calibration, rollback and a stable incumbent policy.</p></article>
      </div>
    </section>
    <section className="dark-band"><div className="wrap dark-grid"><div><Label>WORKING MODEL</Label><h2>Observe. Reconcile. Decide. Verify.</h2></div><div><p>The programme treats operational intelligence as a closed-loop control problem over partially observed state. Each transition must be durable, typed and auditable. The system must be able to act, gather information, request authorisation or defer.</p><a className="light-link" href="https://github.com/Vishn-AI/research/blob/main/RESEARCH-PROGRAMME.md" target="_blank" rel="noreferrer">Read the full research programme <Arrow /></a></div></div></section>
    <section className="wrap section" id="methods"><div className="section-heading"><div><Label>METHODS & EVALUATION</Label><h2>Evidence gates, not demonstrations.</h2></div><p>Every claim is tied to an implementation, protocol, baseline, measured result and stated boundary.</p></div>
      <div className="steps-grid">
        {[
          ['G0','Specification','Define the question, prior art, assumptions, hypotheses and a frozen protocol.'],
          ['G1','Implementation','Publish executable code, tests, schemas and a reproducible environment.'],
          ['G2','Controlled evaluation','Use competent baselines, repeated trials, uncertainty estimates and error analysis.'],
          ['G3','Independent replication','Invite an independent rerun or implementation of the method.'],
          ['G4','Operational validation','Test under governed use and verify outcomes in the relevant environment.'],
          ['G5','Public claim','State only what the accumulated evidence supports.']
        ].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
      </div>
      <p className="workcase-boundary">A passing unit test is not scientific validation. A synthetic experiment is not customer evidence. A successful demonstration is not proof of autonomy. Safety, correctness, evidence quality, recovery, latency, human burden and cost remain separately visible; no single weighted score is allowed to conceal a critical failure.</p>
    </section>
    <section className="wrap section study-section"><div className="section-heading"><div><Label>CURRENT RESEARCH STATUS</Label><h2>Early work. Explicit limits.</h2></div><p>The programme is active. Its current results are narrow and do not establish broad real-world reliability or general intelligence.</p></div>
      <div className="study-records">
        <article><div className="record-id">EXP-001</div><div className="record-body"><h3>Adaptive prioritisation</h3><span className="record-status">Initial protocol and implementation</span><p>Investigates bounded adaptation of prioritisation policies from operational outcomes.</p><p className="record-limit">Limit: requires stronger evaluation under distribution shift and feedback bias.</p></div></article>
        <article><div className="record-id">EXP-002</div><div className="record-body"><h3>Evidence-bound operational decisions</h3><span className="record-status">Executed synthetic mechanism study</span><p>Tests decision controls under a known-authority synthetic generator.</p><p className="record-limit">Limit: simulator assumptions do not establish production reliability or a real-world safety guarantee.</p></div></article>
        <article><div className="record-id">EXP-003</div><div className="record-body"><h3>Bitemporal authority selection</h3><span className="record-status">Six-case semantic evaluation</span><p>Tests whether temporal authority selection resolves constructed histories as specified.</p><p className="record-limit">Limit: six semantic counterexamples are not a statistical performance estimate or a novelty claim.</p></div></article>
        <article><div className="record-id">EXP-004</div><div className="record-body"><h3>Correlated evidence and false independence</h3><span className="record-status">Executed synthetic mechanism study</span><p>Examines how known source-copying structure changes the value of apparent agreement.</p><p className="record-limit">Limit: the generator is binary and synthetic; unknown real-world source lineage remains open.</p></div></article>
        <article><div className="record-id">EXP-005</div><div className="record-body"><h3>Evidence-aware operational control</h3><span className="record-status">G0 protocol draft · not executed</span><p>Proposes an end-to-end study of evidence, selective inspection, coordination, execution, verification and recovery.</p><p className="record-limit">Limit: no simulator, confirmatory result, independent replication or superiority claim is asserted.</p></div></article>
      </div>
      <a className="button button-dark" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Inspect research repository <Arrow /></a>
    </section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>RESEARCH INTEGRITY</Label><h2>No claim outruns its evidence.</h2></div><div><p>Novelty requires comparison with the closest prior work, not a new name for a known combination. Comparative claims require competent baselines, comparable tools and budgets, held-out tasks, repeated trials and uncertainty estimates.</p><p>Vishn does not claim parity with leading AI systems, general intelligence or scientific priority. Negative findings and protocol deviations remain part of the record.</p><a className="text-link" href="https://github.com/Vishn-AI/research/blob/main/RESEARCH-PROGRAMME.md" target="_blank" rel="noreferrer">Read programme, baselines and publication standards <Arrow /></a></div></div></section>
  </>;
}

export function CompanyPage() {
  return <>
    <section className="subhero wrap"><Label>VISHN / COMPANY</Label><h1>Independent research and engineering.</h1><p className="subhero-deck">Vishn is a research and engineering company focused on intelligent systems. Its work combines formal investigation, implementation and empirical evaluation.</p></section>
    <section className="wrap section company-grid"><div><Label>POSITION</Label><h2>Build what can be examined.</h2></div><div><p>We do not treat scale, fluency or a product demonstration as proof of intelligence. We ask what mechanisms are present, what they can do, where they fail and whether the result survives independent testing.</p><p>The ambition is substantial. The public claims remain deliberately modest until the evidence changes.</p></div></section>
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>WORKING PRINCIPLES</Label><div className="principles">{[['Evidence before assertion','Every result retains its assumptions, source and limitations.'],['Methods before claims','Research is judged by problem definition, baselines and experiments.'],['Verification after execution','A successful call is not completion until the postcondition is checked.'],['Negative findings remain visible','Failures and inconclusive results are part of the record.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
  </>;
}

export function ContactPage() {
  return <>
    <section className="subhero wrap"><Label>CONTACT / COLLABORATION</Label><h1>Discuss research or product evaluation.</h1><p className="subhero-deck">Technical scrutiny, research discussion and bounded product evaluations are welcome. Use the public repositories to open a specific issue or propose an evaluation.</p></section>
    <section className="wrap contact-section"><article><Label>RESEARCH</Label><h2>Challenge a method or result.</h2><p>Open a focused issue with the question, protocol and evidence needed for review.</p><a className="button button-dark" href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noreferrer">Research discussions <Arrow /></a></article><article><Label>PRODUCT EVALUATION</Label><h2>Start with a bounded workflow.</h2><p>Run a synthetic or authorised non-confidential example and inspect the evidence-linked output. The current deployment is read-only and is intended for synthetic or explicitly approved non-confidential examples. It is not ready for confidential production records or automated actions.</p><div className="hero-actions"><a className="button button-dark" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open operations workbench <Arrow /></a><a className="button button-outline" href="https://sesha.pages.dev/freight-dispute.html" target="_blank" rel="noreferrer">Run freight dispute evaluation <Arrow /></a></div><p>For a pilot discussion, use a public, non-confidential issue. Do not post personal details, customer records, credentials or commercially sensitive information.</p><a className="text-link" href="https://github.com/Vishn-AI/sesha/issues" target="_blank" rel="noreferrer">Non-confidential pilot discussion <Arrow /></a></article></section>
  </>;
}
export function NotFoundPage() { return <section className="subhero wrap"><Label>404 / NOT FOUND</Label><h1>This page does not exist.</h1><a className="button button-dark" href="/">Return home <Arrow /></a></section>; }
