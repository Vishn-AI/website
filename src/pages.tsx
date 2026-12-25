import { useEffect, useState } from 'react';
import { OperationalMap } from './components/OperationalMap';
import { ResearchEvidenceFigure } from './components/ResearchEvidenceFigure';

const Arrow = () => <span aria-hidden="true" className="arrow"></span>;
const SectionLabel = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;
const LinkArrow = ({ href, children }: { href: string; children: string }) => <a className="text-link" href={href}>{children} <Arrow /></a>;

export function HomePage() {
  return <>
    <section className="hero wrap">
      <div className="hero-copy">
        <SectionLabel>VISHN / RESEARCH & ENGINEERING</SectionLabel>
        <h1>Researching intelligence. <em>Building systems from it.</em></h1>
        <p className="hero-lead">Vishn is a research and engineering company. We investigate how intelligent systems represent the world, reason from evidence, adapt and act. Sesha is our current system for business operations.</p>
        <div className="hero-links"><a className="button button-dark" href="/product">Explore the product <Arrow /></a><a className="button button-outline" href="/research">Explore research <Arrow /></a></div>
      </div>
      <div className="hero-aside"><span className="aside-index">01 / THE WORK</span><p>Intelligence is not established by fluent output alone. It must be examined through capability, method, repeatability and behaviour under changing conditions.</p><p>Our work connects foundational research with systems that can be tested in real operational settings.</p></div>
    </section>
    <OperationalMap />
    <section className="feature-band">
      <div className="wrap band-grid"><div><SectionLabel>RESEARCH AND ENGINEERING</SectionLabel><h2>Research must meet implementation.</h2></div><p>Research studies representation, reasoning, memory, learning and coordination. Engineering tests what survives contact with real tasks, evidence, permissions and failure.</p></div>
    </section>
    <section className="wrap pillar-grid section-pad">
      <article className="pillar"><SectionLabel>01 / PRODUCT</SectionLabel><h2>Sesha — business operations.</h2><p>Sesha applies Vishn's work to business operations. Its current deployment investigates public business information and supplied financial records, coordinates specialist workers and verifies its findings.</p><LinkArrow href="/product">Understand the system</LinkArrow></article>
      <article className="pillar"><SectionLabel>02 / RESEARCH</SectionLabel><h2>Research with methods and results.</h2><p>We publish research questions, experimental protocols, results and negative findings. Each claim is bounded by the evidence that supports it.</p><LinkArrow href="/research">Read the research programme</LinkArrow></article>
    </section>
    <section className="wrap work-section section-pad">
      <div className="section-heading"><SectionLabel>SESHA / CURRENT OPERATIONAL PATH</SectionLabel><h2>From source records to checked findings.</h2></div>
      <div className="steps">{[['01','Observe','Read available records and events.'],['02','Establish context','Resolve provenance, time and authority.'],['03','Decide','Select bounded work or request review.'],['04','Coordinate','Assign specialised operations and dependencies.'],['05','Execute','Run only permitted operations.'],['06','Verify','Check the resulting state independently.']].map(([n,t,d])=><div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      <p className="fine-print">Current deployment: public website research and supplied CSV/JSON financial records. Outputs are read-only findings and human-review drafts. No external business-system writes are enabled.</p>
    </section>
    <section className="closing-band"><div className="wrap closing-inner"><div><SectionLabel>SEE THE WORK</SectionLabel><h2>Judge the system by what it can demonstrate.</h2></div><div className="closing-links"><a href="https://sesha.pages.dev" className="button button-light" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a><a href="/contact" className="button button-dark-outline">Discuss a bounded evaluation <Arrow /></a></div></div></section>
  </>;
}

export function ProductPage() {
  return <>
    <section className="page-hero wrap"><SectionLabel>PRODUCT / BUSINESS OPERATIONS</SectionLabel><h1>Business operations, <em>handled as a system.</em></h1><p className="hero-lead">Sesha is Vishn's business-operations system. It examines public business information and supplied records, coordinates specialist analysis, verifies results and prepares work for human review.</p><div className="hero-links"><a className="button button-dark" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha workbench <Arrow /></a><a className="button button-outline" href="/contact">Discuss a pilot</a></div></section>
    <OperationalMap />
    <section className="wrap product-live section-pad" aria-labelledby="product-live-title">
      <div className="section-heading"><div><SectionLabel>LIVE PRODUCT</SectionLabel><h2 id="product-live-title">Inspect the working system.</h2></div><a className="text-link" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha separately </a></div>
      <div className="product-live-frame">
        <div className="product-live-bar"><span>SESHA / PUBLIC EVALUATION WORKBENCH</span><span>LIVE INTERFACE</span></div>
        <iframe src="https://sesha.pages.dev" title="Live Sesha business-operations workbench" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups" />
      </div>
      <p className="fine-print">Use synthetic or appropriately authorised test records only. The current deployment is read-only and draft-only; it is not a production multi-tenant financial service.</p>
    </section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>THE SYSTEM</SectionLabel><h2>Persistent work. Explicit authority. Checked results.</h2></div><div className="editorial-grid"><div><h3>Persistent responsibility</h3><p>The unit of work is an obligation or operational objective that persists across events, evidence, deadlines and handoffs—not an isolated prompt.</p></div><div><h3>Specialised execution</h3><p>Registered workers receive narrow inputs, outputs, budgets and permissions. A supervisor coordinates their results and preserves unresolved evidence.</p></div><div><h3>Verification as a separate step</h3><p>A successful function return is not proof that the intended business state changed. Completion requires an evidence-backed check of the postcondition.</p></div></div></section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>WHAT EXISTS TODAY</SectionLabel><h2>A deployed system with a defined operating envelope.</h2></div><p>The live deployment uses Durable Object SQLite persistence and event-driven execution. It accepts public website pages and user-supplied CSV or JSON records, then coordinates ten registered specialist roles. Financial calculations are deterministic. The runtime makes no external model calls and is configured for read-only analysis and draft outputs.</p></div></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>IMPLEMENTED SCOPE</SectionLabel><h2>Specific workflows. Explicit boundaries.</h2></div><div className="scope-list">
      <div><b>01</b><div><h3>Public website research</h3><p>Fetches public pages, records observations with source URLs and HTTP status, and preserves fetch errors or unexamined items. The current limit is two additional pages per investigation.</p></div><span className="status">Deployed</span></div>
      <div><b>02</b><div><h3>Financial analysis</h3><p>Processes supplied invoice, payment and expense records. It calculates receivables ageing, cash-flow visibility, expense totals, payment mismatches and revenue-assurance candidates. Currency is never inferred.</p></div><span className="status">Deployed</span></div>
      <div><b>03</b><div><h3>Operational investigation</h3><p>Investigate a public website and supplied financial records; produce source-linked findings, risk signals, summaries and draft-only next steps. After a run, ask bounded questions about the report's summary, overdue balances, unmatched payments, expenses or a finding ID. Answers cite the report; they are not open-ended reasoning.</p></div><span className="status">Bounded capability</span></div>
      <div><b>04</b><div><h3>Coordination and verification</h3><p>Coordinate specialist roles, check source references and recompute financial totals. The current system does not autonomously rewrite or promote its own runtime policy.</p></div><span className="status">Research implementation</span></div>
    </div></section>
    <section className="wrap section-pad limits"><SectionLabel>LIMITS THAT MATTER</SectionLabel><h2>What this deployment does not claim.</h2><ul><li>No production identity, tenant isolation or security review.</li><li>No live bank, accounting, CRM or ERP connector is configured.</li><li>No external writes are enabled. Drafts require human review; email delivery is not configured.</li><li>No independently validated commercial performance or ROI benchmark.</li><li>The system is not a general-purpose assistant. It does not yet discover and execute arbitrary business workflows.</li></ul><p className="fine-print">Do not submit confidential production data to the public evaluation deployment.</p></section>
    <section className="closing-band"><div className="wrap closing-inner"><div><SectionLabel>TRY THE CURRENT SYSTEM</SectionLabel><h2>Evaluate the bounded workflows that exist.</h2></div><div className="closing-links"><a className="button button-light" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a><a className="button button-dark-outline" href="https://github.com/Vishn-AI/sesha" target="_blank" rel="noreferrer">Inspect the code <Arrow /></a></div></div></section>
  </>;
}


type ResearchRuntime = {
  cycles_completed?: number;
  experiments_executed?: number;
  verified_experiments?: number;
  last_cycle_at?: string | null;
  latest_cycle?: { cycle_number?: number; experiments?: Array<{ experiment: string; verified: boolean; evidence?: Record<string, number> }> } | null;
  research_gaps?: { domains?: Array<{ id: string; status: string; verified_runs: number; blocker?: string | null }> };
  capability_boundary?: string;
};

function ResearchRuntimePanel() {
  const [runtime, setRuntime] = useState<ResearchRuntime | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const response = await fetch('https://vishn-core-runtime.dhairytopia.workers.dev/status', { cache: 'no-store' });
        if (!response.ok) throw new Error('Research runtime returned HTTP ' + response.status);
        const data = await response.json() as ResearchRuntime;
        if (mounted) { setRuntime(data); setError(''); }
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : 'Research runtime status is unavailable.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    const timer = window.setInterval(load, 60_000);
    return () => { mounted = false; window.clearInterval(timer); };
  }, []);
  const latest = runtime?.latest_cycle?.experiments || [];
  const gaps = runtime?.research_gaps?.domains || [];
  return <section className="wrap research-runtime section-pad" aria-labelledby="research-runtime-title">
    <div className="section-heading">
      <div><SectionLabel>VISHN / LIVE RESEARCH RUNTIME</SectionLabel><h2 id="research-runtime-title">A running research process.</h2></div>
      <span className="runtime-live-state"><i aria-hidden="true"></i>{loading ? 'Connecting' : error ? 'Status unavailable' : 'Live status'}</span>
    </div>
    {error ? <p className="runtime-error">{error}. The research programme and archived protocols remain available below.</p> : <div className="runtime-metrics">
      <div><span>Recorded cycles</span><strong>{runtime ? runtime.cycles_completed?.toLocaleString() : '—'}</strong></div>
      <div><span>Experiments executed</span><strong>{runtime ? runtime.experiments_executed?.toLocaleString() : '—'}</strong></div>
      <div><span>Verified in registered tests</span><strong>{runtime ? runtime.verified_experiments?.toLocaleString() : '—'}</strong></div>
      <div><span>Last completed cycle</span><strong className="runtime-time">{runtime?.last_cycle_at ? new Date(runtime.last_cycle_at).toLocaleString() : 'Awaiting first cycle'}</strong></div>
    </div>}
    {runtime && <div className="runtime-detail-grid">
      <div><h3>Latest experiment record</h3>{latest.length ? latest.map(item => <div className="runtime-experiment" key={item.experiment}><span>{item.experiment.replaceAll('-', ' ')}</span><b>{item.verified ? 'Verified in test' : 'Not verified'}</b></div>) : <p className="fine-print">No latest-cycle experiment record is available.</p>}</div>
      <div><h3>Open research gaps</h3>{gaps.filter(item => item.status !== 'evidence_recorded').slice(0, 5).map(item => <div className="runtime-experiment" key={item.id}><span>{item.id.replaceAll('-', ' ')}</span><b>{item.status.replaceAll('_', ' ')}</b></div>)}</div>
    </div>}
    <p className="fine-print">The runtime executes registered, bounded synthetic experiments on an hourly schedule and records results. It does not rewrite source code, change production policy or establish general intelligence. Synthetic verification applies only to each stated test setup.</p>
    <a className="text-link" href="https://vishn-core-runtime.dhairytopia.workers.dev/status" target="_blank" rel="noreferrer">Inspect raw runtime status <Arrow /></a>
  </section>;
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
    { id:'EXP-007', title:'Provenance- and time-constrained memory retrieval', state:'Registered synthetic benchmark · awaiting scheduled run', gate:'G1', question:'Do validity intervals, access scope, verification state and source provenance reduce stale or unauthorised retrieval compared with recency-only selection?', method:'A deterministic generator creates superseded, currently valid, future-effective and restricted records. A recency-only baseline is compared with a guarded selector that filters by validity, visibility, verification and source reference before ranking. The hourly runtime uses 128 queries per cycle.', finding:'The implementation and unit tests are committed. The live runtime has not yet recorded its first EXP-007 cycle. The benchmark is a constructed contract test, not a semantic retrieval or production memory result.', href:'https://github.com/Vishn-AI/VishnAI/blob/main/docs/EXP-007-provenance-temporal-memory-retrieval.md' },
  ];
  const visible = studies.filter(s => active === 'all' || (active === 'executed' ? s.state.startsWith('Executed') : s.gate === active));
  return <>
    <section className="page-hero wrap"><SectionLabel>RESEARCH / PROGRAMMES AND EVIDENCE</SectionLabel><h1>Research into intelligence. <em>Evidence in the open.</em></h1><p className="hero-lead">Vishn investigates representation, reasoning, memory, learning, planning, coordination and reliable action. We publish the questions, methods, results and limitations so that others can examine the work.</p></section>
    <ResearchRuntimePanel />
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>TWO CONNECTED PROGRAMMES</SectionLabel><h2>General capability and operational intelligence.</h2></div><div className="editorial-grid"><div><h3>General intelligence</h3><p>Representation, reasoning, memory, learning and transfer, planning, coordination, computational efficiency and research capability. Evaluation requires held-out tasks, competent baselines, delayed retesting and independent review.</p><a className="text-link" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Programme specification <Arrow /></a></div><div><h3>Operational systems</h3><p>State and evidence, decision validity, specialist coordination, fallible execution, independent verification and evidence-governed adaptation. The central question is whether an operational system can maintain justified state and complete bounded work reliably.</p><a className="text-link" href="https://github.com/Vishn-AI/research/blob/main/RESEARCH-PROGRAMME.md" target="_blank" rel="noreferrer">Applied programme <Arrow /></a></div><div><h3>Research standard</h3><p>Falsifiable hypotheses, prior-art review, competent baselines, controlled protocols, negative findings, reproducible artifacts and independent scrutiny. A passing test is not scientific validation.</p><a className="text-link" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research repository <Arrow /></a></div></div></section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>EVIDENCE GATES</SectionLabel><h2>A result advances only when its evidence does.</h2></div><div className="gate-list">{[['G0','Specification'],['G1','Implementation'],['G2','Controlled evaluation'],['G3','Independent replication'],['G4','Operational validation'],['G5','Public claim']].map(([g,t])=><div key={g}><b>{g}</b><span>{t}</span></div>)}</div></div></section>
    <ResearchEvidenceFigure />
    <section className="wrap section-pad"><div className="section-heading"><div><SectionLabel>PUBLIC RESEARCH RECORD</SectionLabel><h2>Methods, results and limitations.</h2></div><a className="text-link" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Open full evidence record <Arrow /></a></div>
      <div className="filters" aria-label="Filter research"><button className={active==='all'?'selected':''} onClick={()=>setActive('all')}>All</button><button className={active==='executed'?'selected':''} onClick={()=>setActive('executed')}>Executed studies</button><button className={active==='G0'?'selected':''} onClick={()=>setActive('G0')}>G0</button><button className={active==='G1'?'selected':''} onClick={()=>setActive('G1')}>G1</button><button className={active==='G2'?'selected':''} onClick={()=>setActive('G2')}>G2</button></div>
      <div className="study-list">{visible.map(s=><article key={s.id} className="study-row"><span className="study-id">{s.id}</span><div><h3>{s.title}</h3><p>{s.question}</p><details className="study-evidence"><summary>Methods, evidence and limitations</summary><p><strong>Method.</strong> {s.method}</p><p><strong>Finding and boundary.</strong> {s.finding}</p><a className="text-link" href={s.href} target="_blank" rel="noreferrer">Open protocol and artifacts <Arrow /></a></details></div><div className="study-status"><span>{s.state}</span><b>{s.gate}</b></div></article>)}</div>
      <p className="fine-print">Results above are limited to their published synthetic or semantic setups. They are not customer outcomes, production benchmarks or comparative system evaluations. Independent replication and operational validation remain open.</p>
    </section>
    <section className="wrap section-pad limits"><SectionLabel>RESEARCH STANDARD</SectionLabel><h2>Every result must survive scrutiny.</h2><p>Our aim is to make original contributions to AI research. The value of each contribution must be established through sound methods, reproducible results and independent scrutiny.</p></section>
  </>;
}

export function CompanyPage() {
  return <>
    <section className="page-hero wrap"><SectionLabel>COMPANY / PURPOSE</SectionLabel><h1>Research intelligence. <em>Test what it can do.</em></h1><p className="hero-lead">Vishn is a research and engineering company. It develops and evaluates methods for intelligent systems; Sesha is its current business-operations system.</p></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>OPERATING PRINCIPLES</SectionLabel><h2>Standards that govern the work.</h2></div><div className="principles">{[['01','Evidence before assertion','A result must retain its source, assumptions, time and uncertainty.'],['02','Authority before action','A plan does not grant permission. External actions require explicit, scoped approval.'],['03','Verification after execution','A successful call is not a completed operation until its postcondition is independently checked.'],['04','Negative results stay visible','Failed runs, limitations and inconclusive findings are part of the public record.'],['05','Research and product inform each other','Research produces testable mechanisms; product work exposes the constraints those mechanisms must survive.']].map(([n,t,d])=><article key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>PUBLIC RECORD</SectionLabel><h2>Inspect the work, not just the claims.</h2></div><p>Core intelligence, research and product repositories are public. Their code and documentation define the current implementation boundary. Public materials do not replace independent security, scientific or operational review.</p></div></section>
    <section className="wrap section-pad repo-links"><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer"><span>Core intelligence</span><Arrow /></a><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer"><span>Research programme</span><Arrow /></a><a href="https://github.com/Vishn-AI/sesha" target="_blank" rel="noreferrer"><span>Sesha product</span><Arrow /></a></section>
  </>;
}

export function ContactPage() {
  return <>
    <section className="page-hero wrap"><SectionLabel>CONTACT / EVALUATION</SectionLabel><h1>Start with a <em>specific operational problem.</em></h1><p className="hero-lead">The current public contact routes are GitHub issue forms and the Sesha evaluation workbench. No verified public email address is listed, so none is invented here.</p></section>
    <section className="wrap section-pad contact-grid"><article><SectionLabel>01 / PILOT DISCUSSION</SectionLabel><h2>Propose one bounded workflow.</h2><p>Describe the operational task, available evidence, expected output and how a result could be independently checked. Do not include confidential records or credentials.</p><a className="button button-dark" href="https://github.com/Vishn-AI/website/issues/new?template=sesha-pilot-enquiry.yml" target="_blank" rel="noreferrer">Open pilot enquiry <Arrow /></a></article><article><SectionLabel>02 / PRODUCT EVALUATION</SectionLabel><h2>Inspect the current workbench.</h2><p>Sesha is a public evaluation environment. Use synthetic or appropriately authorised test records only. It is not a production multi-tenant financial service.</p><a className="button button-outline" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a></article><article><SectionLabel>03 / RESEARCH</SectionLabel><h2>Discuss methods and evidence.</h2><p>Research questions, protocols, code and issue discussions are available in the public research repository.</p><a className="button button-outline" href="https://github.com/Vishn-AI/research/issues" target="_blank" rel="noreferrer">Research discussions <Arrow /></a></article></section>
  </>;
}

export function NotFoundPage() {
  return <section className="page-hero wrap"><SectionLabel>404 / NOT FOUND</SectionLabel><h1>This page is <em>not part of the public site.</em></h1><p className="hero-lead">Vishn's website is focused on product, research, company information and contact.</p><a className="button button-dark" href="/">Return home</a></section>;
}
