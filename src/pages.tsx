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
  return <div className="vidh-product-page">
    <section className="vidh-product-intro">
      <div className="vidh-product-heading">
        <p className="vidh-kicker">A VISHN SYSTEM</p>
        <h1>VIDH</h1>
        <p className="vidh-product-deck">Operational work, made inspectable.</p>
        <p>VIDH is a workspace for investigating business records, tracing exceptions to their sources and preparing clear next steps. It is designed around the work itself: context, evidence, decisions and review.</p>
      </div>
      <div className="vidh-intro-meta"><span>READ-ONLY EVALUATION</span><span>TRACEABLE FINDINGS</span><span>HUMAN REVIEW</span></div>
    </section>
    <section className="vidh-product-capabilities">
      <article><span>01 / UNDERSTAND</span><h2>Bring the records together.</h2><p>Start with a defined operational question and supplied records. Keep source fields visible and make the scope of the investigation clear.</p></article>
      <article><span>02 / INVESTIGATE</span><h2>Follow the evidence.</h2><p>Identify exceptions, compare related records and preserve the evidence behind each finding rather than returning an unsupported summary.</p></article>
      <article><span>03 / REVIEW</span><h2>Make the next step explicit.</h2><p>Produce reviewable findings and draft actions. A person remains responsible for decisions and any consequential external change.</p></article>
    </section>
    <section className="vidh-workspace-shell" aria-label="VIDH working application">
      <div className="vidh-workspace-bar"><span><i/> VIDH / WORKSPACE</span><span>PUBLIC EVALUATION · SYNTHETIC OR AUTHORISED DATA ONLY</span><a href="https://vidh.pages.dev/" target="_blank" rel="noreferrer">Open workspace <Arrow/></a></div>
      <iframe title="VIDH business operations workspace" src="https://vidh.pages.dev/" loading="eager" allow="clipboard-read; clipboard-write; downloads" referrerPolicy="strict-origin-when-cross-origin"/>
    </section>
    <section className="vidh-product-note"><span>CAPABILITY BOUNDARY</span><p>The current public system supports bounded, read-only investigations and draft outputs. It does not connect to live bank, accounting, CRM or ERP systems, and it does not make external changes. Use synthetic or appropriately authorised non-confidential records.</p></section>
  </div>;
}

export function ResearchPage() {
  return <>
    <section className="research-hero wrap">
      <div className="research-hero-copy">
        <Label>RESEARCH / PROGRAMMES &amp; EVALUATIONS</Label>
        <h1>How can an intelligent system remain coherent, capable and accountable as its environment changes?</h1>
        <p className="subhero-deck">Vishn investigates computational intelligence as a continuing process: representing a changing environment, deciding what information is missing, reasoning under uncertainty, coordinating specialised work, learning from outcomes and verifying what actually changed. The programme is implementation-led and empirical. It separates established mechanisms, active experiments and open questions; a research direction is not presented as a result.</p>
        <div className="research-hero-links"><a href="#directions">Research directions <Arrow /></a><a href="#evaluation">Evaluation standards <Arrow /></a></div>
      </div>
      <figure className="research-hero-image research-plate-figure">
        <svg viewBox="0 0 760 540" role="img" aria-labelledby="research-plate-title research-plate-desc">
          <title id="research-plate-title">Geometric study of evidence, authority and belief revision</title>
          <desc id="research-plate-desc">An original technical illustration: nested geometric forms connect observations, a time-indexed state, competing hypotheses and a verification boundary.</desc>
          <defs>
            <pattern id="rp-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#8d8170" strokeOpacity=".18"/></pattern>
            <linearGradient id="rp-paper" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f5f1e8"/><stop offset="1" stopColor="#e7dfd1"/></linearGradient>
          </defs>
          <rect width="760" height="540" fill="url(#rp-paper)"/><rect width="760" height="540" fill="url(#rp-grid)"/>
          <g fill="none" stroke="#65594c" strokeWidth="1.15" opacity=".8">
            <path d="M380 68 568 176 568 392 380 500 192 392 192 176Z"/>
            <path d="M380 68V500M192 176 568 392M568 176 192 392M192 176H568M192 392H568"/>
            <path d="M380 68 475 230 380 392 285 230Z" stroke="#9a6b50" strokeWidth="2"/>
            <path d="M285 230 475 230 568 392 192 392Z" strokeDasharray="5 6"/>
            <circle cx="380" cy="230" r="95" stroke="#9a6b50" strokeWidth="1.7"/>
            <circle cx="380" cy="230" r="48" strokeDasharray="3 5"/>
            <path d="M380 135V325M285 230H475"/>
            <path d="M108 270H285M475 230H652" stroke="#9a6b50" strokeWidth="1.6"/>
            <path d="m276 223 9 7-9 7M484 223l-9 7 9 7" stroke="#9a6b50"/>
          </g>
          <g fill="#39332c" fontFamily="Georgia,serif" textAnchor="middle">
            <text x="380" y="221" fontSize="17" fontStyle="italic">state</text><text x="380" y="244" fontSize="11" letterSpacing="2">t · t+1 · …</text>
            <text x="110" y="252" fontSize="12" letterSpacing="2">OBSERVATIONS</text><text x="650" y="212" fontSize="12" letterSpacing="2">AUTHORITY</text>
            <text x="380" y="44" fontSize="11" letterSpacing="2">REPRESENTATION</text><text x="380" y="526" fontSize="11" letterSpacing="2">REVISION · VERIFICATION · RECOVERY</text>
          </g>
          <g fill="#9a6b50"><circle cx="380" cy="135" r="4"/><circle cx="475" cy="230" r="4"/><circle cx="380" cy="325" r="4"/><circle cx="285" cy="230" r="4"/></g>
        </svg>
        <figcaption>Research illustration · an original conceptual plate, not an empirical result.</figcaption>
      </figure>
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
    <section className="wrap section study-section"><div className="section-heading"><div><Label>CURRENT RESEARCH STATUS</Label><h2>Early work. Explicit limits.</h2></div><p>The programme is active, early and deliberately bounded. The records below describe the work actually represented in the research repository. They do not establish broad real-world reliability, general intelligence or superiority over other systems.</p></div>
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
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>WORKING PRINCIPLES</Label><div className="principles">{[['Evidence before assertion','Every result retains its assumptions, source and limitations.'],['Evidence before claims','Research is judged by problem definition, baselines and experiments.'],['Verification after execution','A successful call is not completion until the postcondition is checked.'],['Negative findings remain visible','Failures and inconclusive results are part of the record.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
  </>;
}

export function ContactPage() {
  return <>
    <section className="subhero wrap contact-hero"><Label>CONTACT / VISHN</Label><h1>Start with the work.</h1><p className="subhero-deck">For research discussion, technical questions and evaluation feedback, use the public work below. Keep private information out of public repositories and issue trackers.</p></section>
    <section className="wrap contact-editorial">
      <article className="contact-feature">
        <Label>SEE THE SYSTEM</Label><h2>Explore VIDH in its current form.</h2><p>Try the public read-only workflow using synthetic or appropriately authorised non-confidential records. Review the product boundaries before using it.</p>
        <div className="hero-actions"><a className="button button-dark" href="https://vidh.pages.dev/order-exceptions.html" target="_blank" rel="noreferrer">Open the evaluation <Arrow/></a><a className="text-link" href="/product">Product overview <Arrow/></a></div>
      </article>
      <article className="contact-secondary">
        <Label>RESEARCH & ENGINEERING</Label><h2>Inspect the implementation.</h2><p>Research protocols, source code and implementation notes are published in the project repositories. Technical discussion should refer to a specific question, experiment or reproducible issue.</p>
        <a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research repository <Arrow/></a>
        <a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core systems repository <Arrow/></a>
        <a href="https://github.com/Vishn-AI/website/issues" target="_blank" rel="noreferrer">Website feedback <Arrow/></a>
      </article>
    </section>
    <section className="contact-boundary"><div className="wrap boundary-grid"><div><Label>PRIVATE INFORMATION</Label><h2>Use the right channel.</h2></div><div><p>Do not post personal phone numbers, private email addresses, credentials, customer records or confidential business information in public issues. No private customer-data intake or secure commercial enquiry channel is currently offered through this website.</p><p>Any agreement, customer-data handling or payment arrangement must be reviewed and managed by an authorised adult.</p></div></div></section>
  </>;
}
export function NotFoundPage() { return <section className="subhero wrap"><Label>404 / NOT FOUND</Label><h1>This page does not exist.</h1><a className="button button-dark" href="/">Return home <Arrow /></a></section>; }
