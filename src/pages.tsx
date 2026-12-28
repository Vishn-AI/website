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
      <div className="hero-foot"><span>FOUNDATIONS / REASONING / EVIDENCE</span><span>RESEARCH NOTE 001</span></div>
    </section>
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>THE CENTRAL QUESTION</Label><div><h2>What makes an intelligent system reliable?</h2><p>It must retain useful context, reason from evidence, adapt to new information and check the result. These capabilities must be demonstrated, not assumed.</p></div></div></section>
    <section className="wrap section"><div className="section-heading"><div><Label>RESEARCH DIRECTIONS</Label><h2>Three areas of investigation.</h2></div><p>Our work focuses on the mechanisms behind dependable intelligent systems.</p></div><div className="direction-grid">
      <article><span>01 / REPRESENTATION</span><h3>State and memory</h3><p>Represent information with its source, timing and uncertainty. Keep changes traceable.</p></article>
      <article><span>02 / REASONING</span><h3>Reasoning and verification</h3><p>Compare explanations, apply constraints and verify conclusions against evidence.</p></article>
      <article><span>03 / ADAPTATION</span><h3>Learning and adaptation</h3><p>Measure changes against baselines. Track regressions and retain the evidence behind each update.</p></article>
    </div></section>
    <section className="dark-band"><div className="wrap dark-grid"><div><Label>ENGINEERING PRINCIPLE</Label><h2>Research must work in practice.</h2></div><div><p>We turn research questions into executable systems, test them against defined conditions and document their limits.</p><a className="light-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the core repository <Arrow /></a></div></div></section>
    <section className="wrap application-section"><div className="application-visual"><div className="app-label">EXAMPLE / FINANCIAL EXCEPTION REVIEW</div><div className="case-screen"><div className="case-screen-head"><span>CASE / FRT-0248</span><span className="case-status">REVIEW REQUIRED</span></div><div className="case-amount"><small>UNRECONCILED BALANCE</small><strong>₹18,420</strong><span>Illustrative interface · synthetic figures</span></div><div className="case-rows"><div><span>Invoice</span><strong>₹84,600</strong><em>Source record</em></div><div><span>Remittance</span><strong>₹66,180</strong><em>Matched amount</em></div><div><span>Deduction</span><strong>₹18,420</strong><em>Evidence unresolved</em></div></div><div className="case-trace"><span>01&nbsp; RECORDS</span><i></i><span>02&nbsp; RECONCILE</span><i></i><span>03&nbsp; VERIFY</span></div></div><div className="app-caption">Synthetic example · no external action taken</div></div><div className="application-copy"><Label>APPLIED SYSTEMS</Label><h2>Business operations, built on research.</h2><p>VIDH applies this research to bounded business operations. The current evaluation covers supplied records, financial reconciliation, evidence checks and draft findings for human review.</p><a className="button button-dark" href="/product">View product <Arrow /></a></div></section>
    <section className="closing-band"><div className="wrap closing-grid"><div><Label>OPEN WORK</Label><h2>See the work. Inspect the evidence.</h2><p>Our research and engineering work is open to inspection. Results are reported with their assumptions and limitations.</p></div><div className="closing-links"><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core implementation <Arrow /></a><a href="https://github.com/Vishn-AI/website" target="_blank" rel="noreferrer">Website source <Arrow /></a><a href="/contact">Research and evaluation enquiries <Arrow /></a></div></div></section>
  </>;
}

export function ProductPage() {
  return <div className="vidh-product-page"><title>Systems / Vishn</title>
    <section className="vidh-product-intro">
      <div className="vidh-product-heading">
        <p className="vidh-kicker">A SYSTEM BY VISHN</p>
        <h1 className="vidh-wordmark">VIDH</h1>
        <p className="vidh-product-deck">A workspace for investigating and managing business operations.</p>
        <p>VIDH brings operational questions, supplied records and structured work into one review. It can investigate defined business questions, assess supported financial CSVs, prepare proposal drafts and track operational responsibilities. The current public release is a bounded evaluation. It does not connect to private company systems, access external company accounts or perform external business actions.</p>
      </div>
      <div className="vidh-intro-meta"><span>RECORDS IN CONTEXT</span><span>SOURCE-LINKED FINDINGS</span><span>HUMAN REVIEW</span></div>
    </section>
    <section className="vidh-product-capabilities">
      <article><span>01 / UNDERSTAND</span><h2>Bring the records together.</h2><p>Start with a defined operational question and supplied records. Keep source fields visible and make the scope of the investigation clear.</p></article>
      <article><span>02 / INVESTIGATE</span><h2>Follow the evidence.</h2><p>Identify exceptions, compare related records and preserve the evidence behind each finding rather than returning an unsupported summary.</p></article>
      <article><span>03 / CREATE</span><h2>Turn findings into working documents.</h2><p>Prepare structured reports, CSV exports and draft proposals. Outputs retain their assumptions, source references and unresolved questions.</p></article>
    </section>
    <section className="vidh-modes-section">
      <div className="vidh-modes-heading"><div><p className="vidh-kicker">ONE WORKSPACE / FOUR MODES</p><h2>From a question to an accountable work record.</h2></div><p>Chat, creation, financial uploads and work tracking share one operational record. The public evaluation supports a defined set of workflows; it is not a general-purpose assistant or an unattended company operator.</p></div>
      <div className="vidh-modes-grid">
        <article><span>01 / CHAT</span><h3>Ask about the work.</h3><p>Query recorded responsibilities, activity and saved financial assessments. Answers expose their evidence and limitations.</p></article>
        <article><span>02 / CREATE</span><h3>Prepare a working draft.</h3><p>Start a client proposal responsibility. Missing business inputs become explicit blockers; the runtime verifies the prepared document.</p></article>
        <article><span>03 / UPLOAD</span><h3>Examine financial records.</h3><p>Upload synthetic invoice and payment CSV files. Reconcile balances, identify exceptions and produce a saved assessment.</p></article>
        <article><span>04 / WORK</span><h3>Inspect operational progress.</h3><p>Review responsibilities, status, blockers, execution history and recorded activity in one place.</p></article>
      </div>
    </section>
    <section className="vidh-workspace-shell" aria-label="VIDH working application">
      <div className="vidh-workspace-bar"><span><i/> VIDH / WORKSPACE</span><span>LIVE PUBLIC EVALUATION</span><a href="https://vidh.pages.dev/" target="_blank" rel="noreferrer">Open separately <Arrow/></a></div>
      <iframe title="VIDH business operations workspace" src="https://vidh.pages.dev/" loading="eager" allow="clipboard-read; clipboard-write; downloads" referrerPolicy="strict-origin-when-cross-origin"/>
    </section>
    <section className="vidh-product-note"><span>SAFETY / PUBLIC EVALUATION</span><p>The public workspace is for evaluation with synthetic records only. It does not provide production tenant isolation, verified company identity controls or an independently completed security review. Do not upload customer or employee records, bank statements, credentials or confidential financial information. Findings are decision support, not accounting, legal or compliance advice. No external business action is taken by this release.</p></section>
  </div>;
}

export function ResearchPage() {
  return <><title>Research / Vishn</title>
    <section className="research-hero wrap">
      <div className="research-hero-copy">
        <Label>RESEARCH / PROGRAMMES &amp; EVALUATIONS</Label>
        <h1>When does a decision stop being safe to execute?</h1>
        <p className="subhero-deck">Our current research asks how an intelligent system should preserve the validity of a decision while evidence changes, authority is revoked and execution is delayed. We are developing a testable model of decision validity, then comparing it with established transaction, security and verification mechanisms. The work is early. The question, protocol and failure criteria come before any claim of novelty.</p>
        <div className="research-hero-links"><a href="#directions">Research directions <Arrow /></a><a href="#evaluation">Evaluation standards <Arrow /></a></div>
      </div>
      <figure className="research-hero-image research-plate-figure">
        <img src="/artwork/field-memory.svg" alt="Original diagram of observations, temporal paths and changing state"/>
        <figcaption>VISHN RESEARCH / TEMPORAL STATE AND PROVENANCE</figcaption>
      </figure>
    </section>
    <section className="wrap section focal-study" id="focal-study">
      <div className="focal-study-heading">
        <div><Label>CURRENT FOCAL STUDY / EXP-005</Label><h2>Decision validity under changing conditions.</h2></div>
        <div className="focal-status"><span className="status-dot"></span><span>G0 · Formalisation and simulator development</span></div>
      </div>
      <p className="focal-study-lead">A decision may be correct when it is made and unsafe by the time it is executed. Evidence may be corrected; authority may be revoked; a resource may change; a retry may repeat an effect. The research question is what a system can actually guarantee when those changes occur between validation and an external action.</p>
      <figure className="focal-gap-figure"><img src="/artwork/validation-to-effect-gap.svg" alt="Timeline showing a decision, a successful validation, an intervening authority change, an external effect and a later verification."/><figcaption><span>FIGURE 01 / THE VALIDATION-TO-EFFECT GAP</span><span>CONCEPTUAL MODEL · NOT EXPERIMENTAL DATA</span></figcaption></figure>
      <div className="focal-mechanism">
        <article><span>01 / BIND</span><h3>Preserve the decision basis</h3><p>Bind an operation to its evidence snapshot, source lineage, temporal validity, policy version, authority scope, revocation epoch and expected postcondition.</p></article>
        <article><span>02 / REVALIDATE</span><h3>Check at the execution boundary</h3><p>Recheck preconditions, expiry, authority and dependency versions immediately before an effect. Reject stale decisions or request renewed authorisation.</p></article>
        <article><span>03 / VERIFY</span><h3>Establish what changed</h3><p>Use an independent postcondition check. Distinguish confirmed success, confirmed failure and unknown outcome; never infer completion from an acknowledgement alone.</p></article>
      </div>
      <div className="focal-study-detail">
        <div><Label>COMPARATIVE DESIGN</Label><h3>Test the mechanism against competent alternatives.</h3><p>The planned comparison includes check-once execution, evidence-only revalidation, authority-only revalidation, ordinary version checks, and the combined envelope with independent postcondition verification.</p></div>
        <div><Label>PRIMARY MEASURES</Label><ul><li>Stale side effects and false authorisation</li><li>False blocking and unnecessary re-authorisation</li><li>Recovery after retries, timeouts and partial effects</li><li>Latency and human intervention burden</li></ul></div>
      </div>
      <div className="focal-boundary"><strong>Research boundary.</strong> The proposed Decision Validity Envelope is not yet a novelty claim. It intersects with optimistic concurrency control, leases, fencing tokens, capability security, policy enforcement and time-of-check/time-of-use mitigation. The closest prior work must be compared directly. A deterministic synthetic development simulator and unit tests exist for an earlier mechanism comparison. The harness does not yet schedule changes between final validation and effect, model target-side atomic commits or test the race described here. It is not a confirmatory experiment and is not calibrated to production traces.</div>
      <div className="focal-links"><a href="https://github.com/Vishn-AI/research/blob/main/research-notes/2026-12-28-validation-to-effect-gap.md" target="_blank" rel="noreferrer">Read the working paper <Arrow/></a><a href="https://github.com/Vishn-AI/research/tree/main/exp-005-dve" target="_blank" rel="noreferrer">Inspect the simulator and tests <Arrow/></a><a href="https://github.com/Vishn-AI/research/blob/main/research-notes/2026-12-23-decision-validity-prior-art.md" target="_blank" rel="noreferrer">Read the prior-art review <Arrow/></a><a href="https://github.com/Vishn-AI/research/blob/main/RESEARCH-PROGRAMME.md#12-current-focal-question-decision-validity-across-time" target="_blank" rel="noreferrer">Read the formal research question <Arrow/></a></div>
    </section>
    <section className="wrap section research-programmes">
      <div className="section-heading"><div><Label>RESEARCH PROGRAMMES</Label><h2>From formal models to working intelligence.</h2></div><p>The programme spans general capabilities and the systems needed to make them reliable. Each line of work has a defined scope, an implementation record and an explicit evidence threshold.</p></div>
      <div className="research-programme-grid">
        <article><span>PROGRAMME / VAI-GIR · AGENDA 0.1</span><h3>General intelligence</h3><p>Investigate representation, reasoning, memory, learning, planning, coordination, tool use and scientific research across task families. Progress requires held-out evaluation, competent baselines, comparable budgets and independent review.</p><a href="https://github.com/Vishn-AI/research/blob/main/GENERAL-INTELLIGENCE-PROGRAMME.md" target="_blank" rel="noreferrer">Read the programme <Arrow/></a></article>
        <article><span>FORMAL SYSTEMS / CED-001 · V0.1</span><h3>Computational existence and dynamics</h3><p>A bounded declarative formalism for typed entities, relations, state, guarded transitions and invariants, with a deterministic reference interpreter and conformance tests. Its current scope is finite and executable; no new physical dimension or scientific priority is claimed.</p><a href="https://github.com/Vishn-AI/research/tree/main/CED-001" target="_blank" rel="noreferrer">Inspect specification and runtime <Arrow/></a></article>
        <article><span>RESEARCH INFRASTRUCTURE / VSK-001</span><h3>A verifiable research kernel</h3><p>An executable prototype for objective-bearing task graphs, bounded planner proposals, allowlisted capabilities, independent verification and a hash-linked evidence ledger. It does not yet write arbitrary code, deploy itself or improve without external research components.</p><a href="https://github.com/Vishn-AI/research/tree/main/VSK-001" target="_blank" rel="noreferrer">Inspect the seed kernel <Arrow/></a></article>
        <article><span>CONTROL STUDY / VISHN-R001 · G1</span><h3>Verified intervention-based correction</h3><p>In a stationary, noiseless synthetic environment, a controller retained symptom-to-intervention associations only after an independently checked postcondition. The registered run covered 30 seeds and 9,000 episodes; its narrow result does not establish general causal reasoning.</p><a href="https://github.com/Vishn-AI/research/tree/main/VISHN-R001" target="_blank" rel="noreferrer">Read protocol, results and limits <Arrow/></a></article>
      </div>
    </section>
    <section className="wrap section research-library">
      <div className="section-heading"><div><Label>WORKING PAPERS &amp; RESEARCH NOTES</Label><h2>Questions, methods and the evidence record.</h2></div><p>Research is published at the stage it has reached. Proposals, executable studies, targeted literature reviews and confirmatory results are identified separately.</p></div>
      <div className="research-library-list">
        <article><div className="research-library-meta"><span>28 DEC 2026</span><span>WORKING PAPER / EXP-005</span></div><div><h3><a href="https://github.com/Vishn-AI/research/blob/main/research-notes/2026-12-28-validation-to-effect-gap.md" target="_blank" rel="noreferrer">The validation-to-effect gap in agentic operations</a></h3><p>Formalises the interval between final validation and an external effect. Distinguishes observation, conditional commit, fencing, idempotency and postcondition verification.</p><span className="research-library-status">G0 · Formalisation; no confirmatory result</span></div></article>
        <article><div className="research-library-meta"><span>23 DEC 2026</span><span>RESEARCH PROPOSAL</span></div><div><h3><a href="https://github.com/Vishn-AI/research/blob/main/research-notes/2026-12-23-operational-state-integrity-programme.md" target="_blank" rel="noreferrer">Operational state integrity: a research programme proposal</a></h3><p>Studies divergence between what a system believes, what it is authorised to do and what has changed in the external environment.</p><span className="research-library-status">G0 · Hypotheses and protocol not yet preregistered</span></div></article>
        <article><div className="research-library-meta"><span>21 DEC 2026</span><span>EXP-003 / SEMANTIC STUDY</span></div><div><h3><a href="https://github.com/Vishn-AI/research/blob/main/research-notes/2026-12-21-bitemporal-evidence-projection.md" target="_blank" rel="noreferrer">Bitemporal evidence projection: a counterexample study</a></h3><p>Examines whether authority-ranked evidence can select a fact that is no longer valid at the business time being queried.</p><span className="research-library-status">Executable semantic test · no novelty claim</span></div></article>
        <article><div className="research-library-meta"><span>23 DEC 2026</span><span>PRIOR-ART REVIEW</span></div><div><h3><a href="https://github.com/Vishn-AI/research/blob/main/research-notes/2026-12-23-decision-validity-prior-art.md" target="_blank" rel="noreferrer">Decision validity across time: a targeted prior-art map</a></h3><p>Maps adjacent work in distributed systems, transaction validation, capability security, agent monitoring and runtime assurance.</p><span className="research-library-status">Initial targeted review · not systematic</span></div></article>
      </div>
    </section>
    <section className="wrap section" id="directions">
      <div className="section-heading"><div><Label>THE CENTRAL QUESTION</Label><h2>What does a system need to know before it can act?</h2></div><p>An intelligent system does not operate on a complete, static description of reality. Its information is partial, delayed, contradictory and unevenly authoritative. The central problem is to maintain a useful model despite those conditions—and to know when that model is not strong enough to support a decision.</p></div>
      <div className="direction-grid">
        <article><span>01 / REPRESENTATION</span><h3>State, memory and provenance</h3><p>Represent observations, source lineage, valid time, authority, uncertainty, commitments, decisions and outcomes. Preserve corrections and contradictions rather than flattening them into a single current value.</p></article>
        <article><span>02 / DECISION & CONTROL</span><h3>Evidence and information acquisition</h3><p>Determine when available evidence is sufficient to act, when more information is needed, when authorisation is required and when the correct decision is to defer.</p></article>
        <article><span>03 / COORDINATION</span><h3>Decomposition and specialist work</h3><p>Test whether specialist decomposition improves quality, reliability or cost against a competent single-worker and deterministic baseline. Measure coordination overhead and failure modes.</p></article>
        <article><span>04 / EXECUTION</span><h3>Partial effects and recovery</h3><p>Specify behaviour under retries, duplicate delivery, timeouts, process restarts and ambiguous receipts. A completion message is not evidence that an external state changed.</p></article>
        <article><span>05 / VERIFICATION</span><h3>Postconditions and accountability</h3><p>Identify what independent evidence establishes that an action achieved its intended result. Preserve unknown outcomes and prevent false completion claims.</p></article>
        <article><span>06 / ADAPTATION</span><h3>Learning under constraints</h3><p>Measure improvement under changed conditions while preserving safety limits, calibration, rollback and a stable incumbent policy.</p></article>
      </div>
    </section>
    <section className="dark-band"><div className="wrap dark-grid"><div><Label>WORKING MODEL</Label><h2>Observe. Reconcile. Decide. Verify.</h2></div><div><p>We study intelligence as a closed loop over partially observed state. The system observes, updates its representation, chooses whether to reason, gather more information, request authority, act or defer, and then checks the resulting state. Each transition must preserve its evidence and remain open to inspection. A fluent explanation is not a substitute for a correct state transition.</p><a className="light-link" href="https://github.com/Vishn-AI/research/blob/main/RESEARCH-PROGRAMME.md" target="_blank" rel="noreferrer">Read the full research programme <Arrow /></a></div></div></section>
    <section className="wrap section" id="evaluation"><div className="section-heading"><div><Label>EVALUATION STANDARDS</Label><h2>Evaluation that can withstand scrutiny.</h2></div><p>Every claim must identify the system version, research question, protocol, comparison baseline, measured outcome and known boundary. The evaluation protocol is designed to expose failure—not to decorate a successful demonstration.</p></div>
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
    <section className="wrap section research-questions">
      <div className="section-heading"><div><Label>OPEN RESEARCH QUESTIONS</Label><h2>Problems worth making precise.</h2></div><p>These are research hypotheses, not established findings. Each is stated so that an experiment can disconfirm it. The programme will publish protocols, implementation details and negative results as they become available.</p></div>
      <div className="research-question-list">
        <article><span>QUESTION 01 / EVIDENCE DEPENDENCE</span><h3>When does agreement stop being independent evidence?</h3><p><strong>Hypothesis.</strong> A system that models provenance and shared ancestry can avoid over-counting copied or causally dependent observations compared with a source-agnostic aggregation baseline.</p><p><strong>Falsification test.</strong> Generate controlled evidence graphs with known copying, partial lineage and hidden common causes. Compare calibration and decision quality against majority-vote, independence-assuming and provenance-aware baselines.</p><p className="research-question-status">Status: proposed extension of EXP-004 · not yet independently validated.</p></article>
        <article><span>QUESTION 02 / TEMPORAL BELIEF REVISION</span><h3>Can a system revise its view without erasing how it got there?</h3><p><strong>Hypothesis.</strong> A bitemporal record of claims, authority and corrections can preserve historical decision context while producing a current view that respects valid time and source authority.</p><p><strong>Falsification test.</strong> Evaluate adversarial event histories containing late arrivals, retroactive corrections, conflicting authorities and clock ambiguity. Measure resolution accuracy, provenance retention and reproducibility against simpler last-write-wins and timestamp-only baselines.</p><p className="research-question-status">Status: proposed extension of EXP-003 · six semantic cases are not a general performance result.</p></article>
        <article><span>QUESTION 03 / VERIFIABLE EXECUTION</span><h3>What evidence is sufficient to declare work complete?</h3><p><strong>Hypothesis.</strong> Planning around explicit postconditions and independent receipts can reduce false completion reports under retries, partial effects and ambiguous timeouts.</p><p><strong>Falsification test.</strong> Compare completion decisions under injected failures using message acknowledgements alone, state inspection and independent postcondition checks. Report false positives, unresolved outcomes, recovery cost and human intervention.</p><p className="research-question-status">Status: protocol under development · no end-to-end result claimed.</p></article>
      </div>
    </section>
    <section className="wrap section study-section"><div className="section-heading"><div><Label>CURRENT RESEARCH STATUS</Label><h2>Early work. Explicit limits.</h2></div><p>The programme is active and early. Each record is classified by what exists: a specification, implementation, synthetic evaluation or independently checked result. These stages are not interchangeable. The work does not establish broad real-world reliability, general intelligence or superiority over other systems.</p></div>
      <div className="study-records">
        <article><div className="record-id">EXP-001</div><div className="record-body"><h3>Adaptive prioritisation</h3><span className="record-status">Initial protocol and implementation</span><p>Investigates bounded adaptation of prioritisation policies from operational outcomes.</p><p className="record-limit">Limit: requires stronger evaluation under distribution shift and feedback bias.</p></div></article>
        <article><div className="record-id">EXP-002</div><div className="record-body"><h3>Evidence-bound operational decisions</h3><span className="record-status">Executed synthetic mechanism study</span><p>Tests decision controls under a known-authority synthetic generator.</p><p className="record-limit">Limit: simulator assumptions do not establish production reliability or a real-world safety guarantee.</p></div></article>
        <article><div className="record-id">EXP-003</div><div className="record-body"><h3>Bitemporal authority selection</h3><span className="record-status">Six-case semantic evaluation</span><p>Tests whether temporal authority selection resolves constructed histories as specified.</p><p className="record-limit">Limit: six semantic counterexamples are not a statistical performance estimate or a novelty claim.</p></div></article>
        <article><div className="record-id">EXP-004</div><div className="record-body"><h3>Correlated evidence and false independence</h3><span className="record-status">Executed synthetic mechanism study</span><p>Examines how known source-copying structure changes the value of apparent agreement.</p><p className="record-limit">Limit: the generator is binary and synthetic; unknown real-world source lineage remains open.</p></div></article>
        <article><div className="record-id">EXP-005</div><div className="record-body"><h3>Evidence-aware operational control</h3><span className="record-status">G0 protocol draft · not executed</span><p>Studies whether a runtime can preserve the validity of an operation across the interval between its final check and an external effect.</p><p className="record-limit">Limit: an earlier synthetic mechanism harness exists, but it does not yet model the validation-to-effect timing gap. No confirmatory result, production calibration, independent replication or superiority claim is asserted.</p></div></article>
        <article><div className="record-id">EXP-006</div><div className="record-body"><h3>Temporal provenance</h3><span className="record-status">G1 reference implementation · synthetic pilot</span><p>Tests how temporal provenance changes the reconstruction of operational state from event histories.</p><p className="record-limit">Limit: exploratory synthetic results; not a statistical estimate of real-world performance.</p></div></article>
        <article><div className="record-id">EXP-007</div><div className="record-body"><h3>Provenance- and time-constrained memory retrieval</h3><span className="record-status">G1 registered synthetic benchmark</span><p>Compares a guarded retrieval procedure with a recency-only baseline under temporal validity, verification, provenance and visibility constraints.</p><p className="record-limit">Limit: constructed records only; semantic retrieval, adversarial access control and production memory isolation remain untested.</p><a href="https://github.com/Vishn-AI/research/tree/main/experiments/EXP-007-provenance-temporal-memory-retrieval" target="_blank" rel="noreferrer">Read the protocol <Arrow/></a></div></article>
      </div>
      <a className="button button-dark" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Inspect research repository <Arrow /></a>
    </section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>RESEARCH INTEGRITY</Label><h2>No claim outruns its evidence.</h2></div><div><p>Novelty requires comparison with the closest prior work, not a new name for a known combination. Comparative claims require competent baselines, comparable tools and budgets, held-out tasks, repeated trials and uncertainty estimates.</p><p>Vishn does not claim parity with leading AI systems, general intelligence or scientific priority. Negative findings and protocol deviations remain part of the record.</p><a className="text-link" href="https://github.com/Vishn-AI/research/blob/main/RESEARCH-PROGRAMME.md" target="_blank" rel="noreferrer">Read programme, baselines and publication standards <Arrow /></a></div></div></section>
  </>;
}

export function CompanyPage() {
  return <><title>Company / Vishn</title>
    <section className="subhero wrap"><Label>VISHN / COMPANY</Label><h1>Independent research and engineering.</h1><p className="subhero-deck">Vishn is a research and engineering company focused on intelligent systems. Its work combines formal investigation, implementation and empirical evaluation.</p></section>
    <section className="wrap section company-grid"><div><Label>POSITION</Label><h2>Build what can be examined.</h2></div><div><p>We study how intelligent systems represent information, form decisions, coordinate work and act under changing conditions. We publish the specifications, implementations and evaluations needed to examine those claims.</p><p>The work is judged by the quality of its questions, the precision of its methods and the strength of independently inspectable evidence.</p></div></section>
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>WORKING PRINCIPLES</Label><div className="principles">{[['Traceable evidence','Every result retains its assumptions, source and limitations.'],['Comparative evaluation','Claims are tested against explicit, competent baselines.'],['Verified execution','A successful call is not completion until the postcondition is checked.'],['Visible uncertainty','Failures, unknown outcomes and inconclusive results remain in the record.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
  </>;
}

export function ContactPage() {
  return <><title>Contact / Vishn</title>
    <section className="subhero wrap contact-hero">
      <Label>CONTACT / VISHN</Label>
      <h1>Good work begins with a precise question.</h1>
      <p className="subhero-deck">We welcome technical scrutiny, reproducibility reports and thoughtful collaboration. Start with the relevant research question, system or public record. Please do not send confidential material through public channels.</p>
    </section>
    <section className="wrap contact-editorial">
      <article className="contact-feature">
        <Label>RESEARCH / COLLABORATION</Label>
        <h2>Examine a claim. Reproduce a result. Challenge an assumption.</h2>
        <p>For a research discussion, identify the programme or experiment, cite the relevant version and describe the result or assumption you want to examine. Reproducibility reports, technical criticism and well-defined extensions are welcome.</p>
        <a className="contact-primary-link" href="https://github.com/Vishn-AI/research/issues" target="_blank" rel="noreferrer">Discuss the research in public <Arrow/></a>
        <p className="contact-channel-note">Research issues are public. Do not include private contact details, credentials, customer records or unpublished material.</p>
      </article>
      <div className="contact-pathways">
        <article>
          <Label>01 / ENGINEERING</Label>
          <h2>Report a reproducible issue.</h2>
          <p>For implementation defects, include the affected component, version, expected behaviour and a minimal reproducible example.</p>
          <a href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noreferrer">Vishn engineering issues <Arrow/></a>
        </article>
        <article>
          <Label>02 / VIDH</Label>
          <h2>Evaluate an operational workflow.</h2>
          <p>Explore the public evaluation with synthetic records only. It is not approved for confidential company data and does not provide live business integrations or external execution.</p>
          <a href="https://vidh.pages.dev/" target="_blank" rel="noreferrer">Open the VIDH workspace <Arrow/></a>
          <a href="https://github.com/Vishn-AI/Vidh/issues" target="_blank" rel="noreferrer">Report a product issue <Arrow/></a>
        </article>
        <article>
          <Label>03 / PUBLIC WORK</Label>
          <h2>Inspect the research record.</h2>
          <p>Read the research programme, inspect the implementation and compare the published claims with the available evidence.</p>
          <a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research repository <Arrow/></a>
        </article>
      </div>
    </section>
    <section className="contact-boundary"><div className="wrap boundary-grid"><div><Label>SAFE COMMUNICATION</Label><h2>Keep sensitive information out of public channels.</h2></div><div><p>GitHub issues and discussions are public. Do not submit customer records, financial data, credentials, access tokens, private correspondence or confidential commercial information. A public repository is not a secure support channel.</p><p>Commercial enquiries, agreements and customer-data arrangements must be handled by an authorised adult through an appropriate private channel. No private customer-data intake is provided here.</p></div></div></section>
  </>;
}

export function NotFoundPage() { return <><title>Not found / Vishn</title><section className="subhero wrap"><Label>404 / NOT FOUND</Label><h1>This page does not exist.</h1><a className="button button-dark" href="/">Return home <Arrow /></a></section></>; }
