import { useState } from 'react';
import { cloudReference } from './assets/cloudReference';

const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;
const SectionLabel = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;
const LinkArrow = ({ href, children }: { href: string; children: string }) => <a className="text-link" href={href}>{children} <Arrow /></a>;

export function HomePage() {
  return <>
    <section className="hero hero-centered wrap">
      <div className="hero-copy">
        <SectionLabel>VISHN / RESEARCH AND ENGINEERING</SectionLabel>
        <h1>We study intelligence.<br /><em>We build systems that can be examined.</em></h1>
        <p className="hero-lead">Vishn is an independent AI research and engineering effort. We investigate how systems represent information, reason, learn, plan and act—and test those ideas in working software.</p>
        <div className="hero-links hero-links-centered"><a className="button button-dark" href="/research">Read the research record <Arrow /></a><a className="button button-outline" href="/product">Explore Sesha <Arrow /></a></div>
      </div>
      <p className="hero-note">A question is not a result. A prototype is not a capability. Each claim must be supported by a method, an observable outcome and a stated limit.</p>
    </section>

    <section className="artwork-section wrap">
      <figure className="artwork-figure">
        <img src={cloudReference} alt="Warm, painterly cloudscape in ochre, umber and muted gold, supplied as a visual reference for Vishn." />
        <figcaption>Visual reference 01 · Founder-supplied cloud study.</figcaption>
      </figure>
      <div className="artwork-copy">
        <SectionLabel>VISUAL LANGUAGE / ATMOSPHERE</SectionLabel>
        <h2>Imagery chosen for its character, not its category.</h2>
        <p>This painting sets a precise visual reference: layered brushwork, atmospheric depth, warm mineral colour and an almost classical sense of scale. It is not a mandate to fill the site with clouds or unrelated paintings.</p>
        <p>Each image elsewhere on the site is selected for its own subject, historical context and compositional fit.</p>
      </div>
    </section>

    <section className="feature-band">
      <div className="wrap band-grid"><div><SectionLabel>THE RESEARCH PROGRAMME</SectionLabel><h2>From a question to an independently checkable result.</h2></div><p>Our work spans general intelligence and operational systems. We publish protocols, code, baselines, findings and limitations. A result advances only as far as its evidence allows.</p></div>
    </section>

    <section className="motion-study wrap">
      <div className="motion-copy">
        <SectionLabel>MOTION STUDY / 01</SectionLabel>
        <h2>Movement should add atmosphere, not noise.</h2>
        <p>A single, restrained moving study sits alongside the still artwork. It is treated as editorial material: quiet, slow and subordinate to the page.</p>
      </div>
      <figure className="motion-frame">
        <video autoPlay muted loop playsInline preload="none" poster={cloudReference} aria-label="Time-lapse footage of clouds moving across the sky">
          <source src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Clouds_timelapse.ogv" type="video/ogg" />
        </video>
        <img className="motion-fallback" src={cloudReference} alt="" aria-hidden="true" />
        <figcaption>Clouds timelapse · John Fowler · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>.</figcaption>
      </figure>
    </section>

    <section className="wrap section-pad">
      <div className="section-heading"><SectionLabel>HOW RESEARCH IS TESTED</SectionLabel><h2>A visible chain of evidence.</h2></div>
      <div className="research-sequence" aria-label="Research sequence">
        {[
          ['01','Question','Define a narrow, falsifiable question.'],
          ['02','Prior work','Identify the closest existing methods.'],
          ['03','Protocol','Predeclare baselines, metrics and failure cases.'],
          ['04','Experiment','Run the implementation and preserve raw outputs.'],
          ['05','Analysis','Report uncertainty, errors and limitations.'],
          ['06','Replication','Invite independent review and reruns.']
        ].map(([n,t,d])=><article className="sequence-step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
      </div>
    </section>

    <section className="wrap section-pad pillar-grid">
      <article className="pillar"><SectionLabel>01 / GENERAL INTELLIGENCE</SectionLabel><h2>Research into how intelligence is built.</h2><p>Representation, reasoning, memory, learning and transfer, planning, coordination, computational efficiency and research capability. The programme is an active research agenda; broad capability has not been established.</p><LinkArrow href="/research">Examine the research</LinkArrow></article>
      <article className="pillar"><SectionLabel>02 / APPLIED SYSTEMS</SectionLabel><h2>Sesha applies the work to business operations.</h2><p>Sesha is the current product: an operational intelligence system focused on financial workflows. It investigates supplied business records and public web sources, produces evidence-linked findings and prepares work for human review.</p><LinkArrow href="/product">Examine the product</LinkArrow></article>
    </section>

    <section className="closing-band"><div className="wrap closing-inner"><div><SectionLabel>PUBLIC RECORD</SectionLabel><h2>Read the methods. Run the code. Check the limits.</h2></div><div className="closing-links"><a href="https://github.com/Vishn-AI/research" className="button button-light" target="_blank" rel="noreferrer">Research repository <Arrow /></a><a href="https://sesha.pages.dev" className="button button-dark-outline" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a></div></div></section>
  </>;
}

export function ProductPage() {
  return <>
    <section className="page-hero page-hero-centered wrap"><SectionLabel>PRODUCT / SESHA</SectionLabel><h1>Sesha.<br /><em>Intelligence for business operations.</em></h1><p className="hero-lead">Sesha investigates business operations through supplied records and public information. Its current focus is financial operations: receivables, expenses, reconciliation signals, risk and reviewable action plans.</p><div className="hero-links hero-links-centered"><a className="button button-dark" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open the working system <Arrow /></a><a className="button button-outline" href="/contact">Discuss an evaluation</a></div></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>THE SYSTEM</SectionLabel><h2>A sequence of operations with explicit inputs and checks.</h2></div><div className="editorial-grid"><div><h3>Persistent responsibility</h3><p>The unit of work is an obligation or operational objective that persists across events, evidence, deadlines and handoffs—not an isolated prompt.</p></div><div><h3>Specialised execution</h3><p>Registered workers receive narrow inputs, outputs, budgets and permissions. A supervisor coordinates their results and preserves unresolved evidence.</p></div><div><h3>Verification as a separate step</h3><p>A successful function return is not proof that the intended business state changed. Completion requires an evidence-backed check of the postcondition.</p></div></div></section>
    <section className="wrap section-pad operation-visual">
      <div className="section-heading"><div><SectionLabel>INSIDE THE CURRENT IMPLEMENTATION</SectionLabel><h2>Ten bounded workers. One reviewable result.</h2></div><p className="fine-print">The workers are deterministic, contract-bound computational components—not ten separate language models.</p></div>
      <div className="operation-flow" aria-label="Sesha investigation workflow">
        <div className="flow-stage"><span>01 / INPUT</span><strong>Website and records</strong><small>Public pages · CSV · JSON</small></div>
        <div className="flow-stage"><span>02 / NORMALISE</span><strong>Source register</strong><small>Rows · dates · currency · provenance</small></div>
        <div className="flow-stage flow-stage-wide"><span>03 / SPECIALISTS</span><strong>Ten worker contracts</strong><small>Context · research · finance · revenue · commitments · risk · planning · execution · verification · reporting</small></div>
        <div className="flow-stage"><span>04 / CHECK</span><strong>Independent verification</strong><small>Recomputed totals · evidence links · draft-only guard</small></div>
        <div className="flow-stage"><span>05 / OUTPUT</span><strong>Reviewable report</strong><small>Findings · next steps · exports</small></div>
      </div>
      <p className="fine-print">Current deployment boundary: read-only investigation and draft preparation. No external accounting writes, payments, messages or autonomous business actions are enabled.</p>
    </section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>WHAT EXISTS TODAY</SectionLabel><h2>What the current deployment can do.</h2></div><p>The current deployment accepts a public business website, supplied CSV or structured financial records. It normalises records, runs specialist analysis, checks findings against source data and prepares a report. It does not use a hosted language model at runtime; its conclusions are limited to implemented rules and supplied evidence.</p></div></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>IMPLEMENTED SCOPE</SectionLabel><h2>Specific workflows. Explicit boundaries.</h2></div><div className="scope-list">
      <div><b>01</b><div><h3>Public website investigation</h3><p>Inspect a supplied public business website, follow a limited number of same-site pages, preserve source URLs and report facts, unknowns and fetch failures separately.</p></div><span className="status">Available in public workbench</span></div>
      <div><b>02</b><div><h3>Financial record analysis</h3><p>Accept invoice, payment and expense records; normalise currencies and dates; calculate receivables and expense metrics; identify unmatched or incomplete records.</p></div><span className="status">Available in public workbench</span></div>
      <div><b>03</b><div><h3>Specialist investigation</h3><p>Run ten deterministic workers for context, research, finance, revenue, commitments, risk, planning, draft preparation, verification and reporting.</p></div><span className="status">Implemented in runtime</span></div>
      <div><b>04</b><div><h3>Evidence-linked reporting</h3><p>Recheck reported totals and source references, preserve uncertainty and prepare editable next-step drafts. External side effects remain disabled.</p></div><span className="status">Implemented in runtime</span></div>
    </div></section>
    <section className="wrap section-pad limits"><SectionLabel>LIMITS THAT MATTER</SectionLabel><h2>What this deployment does not claim.</h2><ul><li>No production identity, tenant isolation or security review.</li><li>No live accounting, CRM, ERP or bank connectors.</li><li>No autonomous external actions; external communication requires approval and is not configured here.</li><li>No independently validated commercial performance or ROI benchmark.</li><li>No claim of general intelligence or superiority over existing systems.</li></ul><p className="fine-print">Do not submit confidential production data to the public evaluation deployment.</p></section>
    <section className="closing-band"><div className="wrap closing-inner"><div><SectionLabel>TRY THE CURRENT SYSTEM</SectionLabel><h2>Evaluate the bounded workflows that exist.</h2></div><div className="closing-links"><a className="button button-light" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a><a className="button button-dark-outline" href="https://github.com/Vishn-AI/sesha" target="_blank" rel="noreferrer">Inspect the code <Arrow /></a></div></div></section>
  </>;
}

export function ResearchPage() {
  const [active, setActive] = useState('all');
  const studies = [
    { id:'EXP-001', title:'Adaptive prioritisation under changing conditions', state:'Executable protocol scaffold', gate:'G1', question:'Can feedback-adaptive prioritisation improve held-out ranking after a distribution shift without becoming unstable under noisy feedback?', method:'Synthetic cases vary lateness, value exposure, ownership gap and evidence quality. Fixed weighted scoring is compared with online logistic adaptation and a bounded-update variant. Planned measures include NDCG@10, precision@10, Brier score and weight drift.', finding:'No result is claimed. Feedback is simulated and the target function is known by construction.', href:'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-001-adaptive-prioritisation' },
    { id:'EXP-002', title:'Evidence-bound operational decisions', state:'Executed synthetic mechanism study', gate:'G2', question:'Does selecting evidence by declared authority and revalidating the evidence snapshot at execution reduce false authorisations under delayed corrections?', method:'Three policies—latest arrival, authority-only at decision time, and evidence-bound revalidation—were run over 50 deterministic seeds × 1,000 synthetic cases. The simulator defines ground truth through a known authoritative register.', finding:'Evidence-bound policy: correctness 0.81428; false authorisation 0.00000; false blocking 0.18572; execution rate 0.31588. The zero false-authorisation rate follows from the simulator assumptions. Conservative blocking reduces throughput; this is not a real-world safety guarantee.', href:'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-002-evidence-bound-decisions' },
    { id:'EXP-003', title:'Bitemporal authority selection', state:'Executed semantic counterexample study', gate:'G2', question:'Can authority-ranked evidence select a wrong operational state when an authoritative assertion is no longer valid at the business time being queried?', method:'Three projections—latest-arrival, authority-only and bitemporal authority—were evaluated over six constructed histories involving expired assertions, retroactive corrections, future-effective changes and retractions.', finding:'Correct cases: latest-arrival 5/6; authority-only 4/6; bitemporal authority 6/6. These are semantic test cases, not statistical performance estimates. Bitemporal databases are established prior art; this is not a novelty claim.', href:'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-003-bitemporal-authority' },
    { id:'EXP-004', title:'Correlated evidence and false independence', state:'Executed synthetic mechanism study', gate:'G2', question:'When records descend from the same upstream source, does counting each as independent evidence distort an operational decision?', method:'A controlled generator emits unequal numbers of downstream records from three upstream groups. Flat majority, group-balanced aggregation and highest-authority selection are compared across 100 seeds × 1,000 cases at within-group copying probabilities ρ = 0.0, 0.5 and 1.0.', finding:'At ρ=0.0, flat majority 0.97168 vs group-balanced 0.92273. At ρ=1.0, flat majority 0.77912 vs group-balanced 0.87602. Provenance grouping helps under strong copying but discards useful information when reports are independent. Synthetic generator only.', href:'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-004-correlated-evidence' },
    { id:'EXP-005', title:'Evidence-aware operational control', state:'Protocol draft · not executed', gate:'G0', question:'Under partial observability and operational disturbances, which architectures can complete bounded tasks while keeping unsafe actions, false completion and human intervention acceptably low?', method:'The protocol proposes an operational autonomy envelope: a vector of task utility, unsafe-action risk, false-completion risk, evidence coverage, recovery, intervention burden, latency and resource cost. It studies observation, reconciliation, decision, authorisation, execution, verification and recovery.', finding:'G0 protocol only. No empirical result, novelty claim, model ranking or production capability is asserted.', href:'https://github.com/Vishn-AI/research/blob/main/experiments/EXP-005-evidence-aware-operational-control/PROTOCOL.md' },
    { id:'EXP-006', title:'Temporal provenance under operational faults', state:'G1 reference implementation and pilot', gate:'G1', question:'How do temporal validity, provenance and conservative abstention affect operational state projections under a narrow synthetic fault model?', method:'Four projections—latest-write-wins, event-sourced replay, bitemporal selection and provenance-aware projection—were evaluated in a binary payment-state generator. The pilot used 2,000 synthetic cases; the confirmatory held-out protocol is not complete.', finding:'At decision time 4, the provenance-aware projection matched bitemporal replay on invalid action (0.046) and false completion (0.0245), but abstained on 14.95% of cases versus 0% for the bitemporal baseline. It underperformed once abstention is counted. Six planned fault types are not implemented; this remains G1.', href:'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-006-temporal-provenance' },
  ];
  const visible = studies.filter(s => active === 'all' || (active === 'executed' ? s.state.startsWith('Executed') : s.gate === active));
  return <>
    <section className="page-hero page-hero-centered wrap"><SectionLabel>RESEARCH / QUESTIONS AND EVIDENCE</SectionLabel><h1>Questions.<br /><em>Methods. Results.</em></h1><p className="hero-lead">Vishn investigates general intelligence and the foundations of reliable operational systems. The public record distinguishes research questions, implemented methods, executed studies and results that remain unverified. Parity or superiority has not been established.</p></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>TWO CONNECTED PROGRAMMES</SectionLabel><h2>General capability and operational intelligence.</h2></div><div className="editorial-grid"><div><h3>General intelligence research</h3><p>Representation, reasoning, memory, learning and transfer, planning, coordination, computational efficiency and research capability. Evaluation requires held-out tasks, competent baselines, delayed retesting and independent review.</p><a className="text-link" href="https://github.com/Vishn-AI/research/blob/main/GENERAL-INTELLIGENCE-PROGRAMME.md" target="_blank" rel="noreferrer">Programme specification <Arrow /></a></div><div><h3>Operational systems</h3><p>State and evidence, decision validity, specialist coordination, fallible execution, independent verification and evidence-governed adaptation. The central question is whether an operational system can maintain justified state and complete bounded work reliably.</p><a className="text-link" href="https://github.com/Vishn-AI/research/blob/main/RESEARCH-PROGRAMME.md" target="_blank" rel="noreferrer">Applied programme <Arrow /></a></div><div><h3>Research standard</h3><p>Falsifiable hypotheses, prior-art review, competent baselines, controlled protocols, negative findings, reproducible artifacts and independent scrutiny. A passing test is not scientific validation.</p><a className="text-link" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research repository <Arrow /></a></div></div></section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>EVIDENCE GATES</SectionLabel><h2>A result advances only when its evidence does.</h2></div><div className="gate-list">{[['G0','Specification'],['G1','Implementation'],['G2','Controlled evaluation'],['G3','Independent replication'],['G4','Operational validation'],['G5','Public claim']].map(([g,t])=><div key={g}><b>{g}</b><span>{t}</span></div>)}</div></div></section>
    <section className="archive-section wrap section-pad">
      <div className="section-heading"><div><SectionLabel>HISTORICAL VISUAL REFERENCES</SectionLabel><h2>Records of how people have represented the world.</h2></div></div>
      <div className="archive-grid">
        <figure>
          <img src="https://upload.wikimedia.org/wikipedia/commons/d/da/Manuscript_Folio.jpg" alt="Folio from a Bhagavata Purana manuscript, circa 1540." loading="lazy" />
          <figcaption><strong>Bhagavata Purana manuscript</strong><span>North India, c. 1540 · Public domain in India. A manuscript painting used as a historical reference for the site's material and editorial language.</span><a href="https://commons.wikimedia.org/wiki/File:Manuscript_Folio.jpg" target="_blank" rel="noreferrer">Object and rights record ↗</a></figcaption>
        </figure>
        <figure>
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/1c/Sankhitta_Sangheyani_Cosmography.jpg" alt="A 17th-century Jain cosmography manuscript with diagrams and text." loading="lazy" />
          <figcaption><strong>Sankhitta Sangheyani cosmography</strong><span>Western India, 17th century · Public Domain Mark. A historical cosmographic diagram; presented as intellectual history, not as a modern scientific model.</span><a href="https://commons.wikimedia.org/wiki/File:Sankhitta_Sangheyani_Cosmography.jpg" target="_blank" rel="noreferrer">Object and rights record ↗</a></figcaption>
        </figure>
      </div>
    </section>
    <section className="wrap section-pad"><div className="section-heading"><div><SectionLabel>PUBLIC RESEARCH RECORD</SectionLabel><h2>Methods, results and limitations.</h2></div><a className="text-link" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Open full evidence record <Arrow /></a></div>
      <div className="filters" aria-label="Filter research"><button className={active==='all'?'selected':''} onClick={()=>setActive('all')}>All</button><button className={active==='executed'?'selected':''} onClick={()=>setActive('executed')}>Executed studies</button><button className={active==='G0'?'selected':''} onClick={()=>setActive('G0')}>G0</button><button className={active==='G1'?'selected':''} onClick={()=>setActive('G1')}>G1</button><button className={active==='G2'?'selected':''} onClick={()=>setActive('G2')}>G2</button></div>
      <div className="study-list">{visible.map(s=><article key={s.id} className="study-row"><span className="study-id">{s.id}</span><div><h3>{s.title}</h3><p>{s.question}</p><details className="study-evidence"><summary>Methods, evidence and limitations</summary><p><strong>Method.</strong> {s.method}</p><p><strong>Finding and boundary.</strong> {s.finding}</p><a className="text-link" href={s.href} target="_blank" rel="noreferrer">Open protocol and artifacts <Arrow /></a></details></div><div className="study-status"><span>{s.state}</span><b>{s.gate}</b></div></article>)}</div>
      <p className="fine-print">Results above are limited to their published synthetic or semantic setups. They are not customer outcomes, production benchmarks or comparisons with Anthropic or another AI system. Independent replication and operational validation remain open.</p>
    </section>
    <section className="wrap section-pad limits"><SectionLabel>RESEARCH AMBITION</SectionLabel><h2>Compete by producing work that survives scrutiny.</h2><p>Our long-term objective is to challenge and ultimately surpass advanced AI research organisations. This is an objective, not an achieved result. We will not claim comparative superiority without fair, documented and independently inspectable evaluations.</p></section>
  </>;
}

export function CompanyPage() {
  return <>
    <section className="page-hero page-hero-centered wrap"><SectionLabel>VISHN / PURPOSE</SectionLabel><h1>Research and engineering.<br /><em>One accountable record.</em></h1><p className="hero-lead">Vishn is an independent AI research and engineering effort. Its work spans general intelligence research and applied systems. Sesha is the current application for business operations; it is not the definition of Vishn.</p></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>OPERATING PRINCIPLES</SectionLabel><h2>Standards that govern the work.</h2></div><div className="principles">{[['01','Evidence before assertion','A result must retain its source, assumptions, time and uncertainty.'],['02','Authority before action','A plan does not grant permission. External actions require explicit, scoped approval.'],['03','Verification after execution','A successful call is not a completed operation until its postcondition is independently checked.'],['04','Negative results stay visible','Failed runs, limitations and inconclusive findings are part of the public record.'],['05','Research and product inform each other','Research produces testable mechanisms; product work exposes the constraints those mechanisms must survive.']].map(([n,t,d])=><article key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>PUBLIC RECORD</SectionLabel><h2>Inspect the work, not just the claims.</h2></div><p>Core intelligence, research and product repositories are public. Their code and documentation define the current implementation boundary. Public materials do not replace independent security, scientific or operational review.</p></div></section>
    <section className="wrap section-pad repo-links"><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer"><span>Core intelligence</span><Arrow /></a><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer"><span>Research programme</span><Arrow /></a><a href="https://github.com/Vishn-AI/sesha" target="_blank" rel="noreferrer"><span>Sesha product</span><Arrow /></a></section>
  </>;
}

export function ContactPage() {
  return <>
    <section className="page-hero page-hero-centered wrap"><SectionLabel>CONTACT / EVALUATION</SectionLabel><h1>Start with a <em>specific question.</em></h1><p className="hero-lead">The current public contact routes are GitHub issue forms and the Sesha evaluation workbench. No verified public email address is listed, so none is invented here.</p></section>
    <section className="wrap section-pad contact-grid"><article><SectionLabel>01 / PILOT DISCUSSION</SectionLabel><h2>Propose one bounded workflow.</h2><p>Describe the operational task, available evidence, expected output and how a result could be independently checked. Do not include confidential records or credentials.</p><a className="button button-dark" href="https://github.com/Vishn-AI/website/issues/new?template=sesha-pilot-enquiry.yml" target="_blank" rel="noreferrer">Open pilot enquiry <Arrow /></a></article><article><SectionLabel>02 / PRODUCT EVALUATION</SectionLabel><h2>Inspect the current workbench.</h2><p>Sesha is a public evaluation environment. Use synthetic or appropriately authorised test records only. It is not a production multi-tenant financial service.</p><a className="button button-outline" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a></article><article><SectionLabel>03 / RESEARCH</SectionLabel><h2>Discuss methods and evidence.</h2><p>Research questions, protocols, code and issue discussions are available in the public research repository.</p><a className="button button-outline" href="https://github.com/Vishn-AI/research/issues" target="_blank" rel="noreferrer">Research discussions <Arrow /></a></article></section>
  </>;
}

export function NotFoundPage() {
  return <section className="page-hero wrap"><SectionLabel>404 / NOT FOUND</SectionLabel><h1>This page is <em>not part of the public site.</em></h1><p className="hero-lead">Vishn's website is focused on product, research, company information and contact.</p><a className="button button-dark" href="/">Return home</a></section>;
}
