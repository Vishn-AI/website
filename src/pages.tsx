import { useState } from 'react';

const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;
const SectionLabel = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;
const LinkArrow = ({ href, children }: { href: string; children: string }) => <a className="text-link" href={href}>{children} <Arrow /></a>;

export function HomePage() {
  return <>
    <section className="hero wrap">
      <div className="hero-copy">
        <SectionLabel>VISHN AI · SYSTEMS INTELLIGENCE</SectionLabel>
        <h1>Intelligence for business operations <em>that can be checked.</em></h1>
        <p className="hero-lead">Vishn researches and builds systems that hold operational state, coordinate specialised work and verify what actually changes.</p>
        <div className="hero-links"><a className="button button-dark" href="/product">Explore the product <Arrow /></a><a className="button button-outline" href="/research">Explore research <Arrow /></a></div>
      </div>
      <div className="hero-aside"><span className="aside-index">01 / THE WORK</span><p>Business operations are not a sequence of chat turns. They are changing systems of responsibilities, evidence, decisions and consequences.</p><p>Vishn is being built to work on that underlying reality.</p></div>
    </section>
    <section className="feature-band">
      <div className="wrap band-grid"><div><SectionLabel>ONE SYSTEM · TWO PILLARS</SectionLabel><h2>Research and product advance together.</h2></div><p>Research asks what reliable intelligence requires. The product tests those ideas against real operational constraints. Neither is treated as proof of the other.</p></div>
    </section>
    <section className="wrap pillar-grid section-pad">
      <article className="pillar"><SectionLabel>01 / PRODUCT</SectionLabel><h2>Systems that take responsibility for bounded work.</h2><p>Specialised workers handle defined operations. A coordinating system manages state, dependencies, permissions and verification. The present product remains bounded and explicitly labelled.</p><LinkArrow href="/product">Understand the system</LinkArrow></article>
      <article className="pillar"><SectionLabel>02 / RESEARCH</SectionLabel><h2>Questions before claims. Evidence before conclusions.</h2><p>We investigate memory, reasoning, coordination, operational control and learning. Studies expose methods, baselines, limitations and the evidence gate each result has reached.</p><LinkArrow href="/research">Read the research programme</LinkArrow></article>
    </section>
    <section className="wrap work-section section-pad">
      <div className="section-heading"><SectionLabel>THE OPERATIONAL LOOP</SectionLabel><h2>From an observed signal to a verified state.</h2></div>
      <div className="steps">{[['01','Observe','Read available records and events.'],['02','Establish context','Resolve provenance, time and authority.'],['03','Decide','Select bounded work or request review.'],['04','Coordinate','Assign specialised operations and dependencies.'],['05','Execute','Run only permitted operations.'],['06','Verify','Check the resulting state independently.']].map(([n,t,d])=><div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      <p className="fine-print">This is the intended operating model. The public Sesha deployment implements only a subset of these stages; current limits are described on the Product page.</p>
    </section>
    <section className="closing-band"><div className="wrap closing-inner"><div><SectionLabel>SEE THE WORK</SectionLabel><h2>Judge the system by what it can demonstrate.</h2></div><div className="closing-links"><a href="https://sesha.pages.dev" className="button button-light" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a><a href="/contact" className="button button-dark-outline">Discuss a bounded evaluation <Arrow /></a></div></div></section>
  </>;
}

export function ProductPage() {
  return <>
    <section className="page-hero wrap"><SectionLabel>PRODUCT / BUSINESS OPERATIONS</SectionLabel><h1>Operational work, <em>understood as a system.</em></h1><p className="hero-lead">Vishn coordinates specialised operations around persistent business responsibilities. Sesha is the current product surface through which bounded parts of this approach can be evaluated.</p><div className="hero-links"><a className="button button-dark" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha workbench <Arrow /></a><a className="button button-outline" href="/contact">Discuss a pilot</a></div></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>THE SYSTEM</SectionLabel><h2>Not a chat wrapper. A controlled operational cycle.</h2></div><div className="editorial-grid"><div><h3>Persistent responsibility</h3><p>The unit of work is an obligation or operational objective that persists across events, evidence, deadlines and handoffs—not an isolated prompt.</p></div><div><h3>Specialised execution</h3><p>Registered workers receive narrow inputs, outputs, budgets and permissions. A supervisor coordinates their results and preserves unresolved evidence.</p></div><div><h3>Verification as a separate step</h3><p>A successful function return is not proof that the intended business state changed. Completion requires an evidence-backed check of the postcondition.</p></div></div></section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>WHAT EXISTS TODAY</SectionLabel><h2>Sesha is an evaluation system, not a production promise.</h2></div><p>The public implementation includes a client-proposal workflow, a receivables review workbench and a bounded native dialogue endpoint backed by the Vishn core. The runtime does not silently substitute a hosted language model.</p></div></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>IMPLEMENTED SCOPE</SectionLabel><h2>Specific workflows. Explicit boundaries.</h2></div><div className="scope-list">
      <div><b>01</b><div><h3>Client proposal workflow</h3><p>Extract requirements from supplied requests, preserve source quotations, identify missing information, prepare a proposal and verify it against explicit checks.</p></div><span className="status">Implemented workflow</span></div>
      <div><b>02</b><div><h3>Receivables review</h3><p>Assess supplied invoice and payment records, allocate only when explicit identifiers and currency agree, and surface unmatched payments and exceptions.</p></div><span className="status">Bounded assessment</span></div>
      <div><b>03</b><div><h3>Native operational dialogue</h3><p>Answer a limited set of questions from persisted responsibility records and the latest receivables assessment, with evidence references and stated limits.</p></div><span className="status">Bounded capability</span></div>
      <div><b>04</b><div><h3>Core orchestration</h3><p>Coordinate deterministic specialists, evaluate operational controls and propose constrained adaptations. These mechanisms are not evidence of general intelligence or continuous self-evolution.</p></div><span className="status">Research implementation</span></div>
    </div></section>
    <section className="wrap section-pad limits"><SectionLabel>LIMITS THAT MATTER</SectionLabel><h2>What this deployment does not claim.</h2><ul><li>No production identity, tenant isolation or security review.</li><li>No live accounting, CRM, ERP or bank connectors.</li><li>No autonomous external actions; external communication requires approval and is not configured here.</li><li>No independently validated commercial performance or ROI benchmark.</li><li>No claim of general intelligence or superiority over existing systems.</li></ul><p className="fine-print">Do not submit confidential production data to the public evaluation deployment.</p></section>
    <section className="closing-band"><div className="wrap closing-inner"><div><SectionLabel>TRY THE CURRENT SYSTEM</SectionLabel><h2>Evaluate the bounded workflows that exist.</h2></div><div className="closing-links"><a className="button button-light" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open Sesha <Arrow /></a><a className="button button-dark-outline" href="https://github.com/Vishn-AI/sesha" target="_blank" rel="noreferrer">Inspect the code <Arrow /></a></div></div></section>
  </>;
}

export function ResearchPage() {
  const [active, setActive] = useState('all');
  const studies = [
    { id:'EXP-001', title:'Adaptive prioritisation', state:'Protocol / implementation', gate:'G1', note:'A bounded approach to prioritising operational work under constraints.' },
    { id:'EXP-002', title:'Evidence-bound decisions', state:'Executed synthetic study', gate:'G2', note:'Decision validity under known-authority simulator conditions.' },
    { id:'EXP-003', title:'Bitemporal authority', state:'Executed semantic study', gate:'G2', note:'Temporal histories, authority changes and correction semantics.' },
    { id:'EXP-004', title:'Correlated evidence', state:'Executed synthetic study', gate:'G2', note:'How correlated sources affect evidence aggregation.' },
    { id:'EXP-005', title:'Evidence-aware operational control', state:'Protocol draft', gate:'G0', note:'A proposed protocol; no results are claimed.' },
    { id:'EXP-006', title:'Temporal provenance', state:'Reference implementation and pilot', gate:'G1', note:'Exploratory synthetic pilot; not evidence of general superiority.' },
  ];
  const visible = studies.filter(s => active === 'all' || (active === 'executed' ? s.state.startsWith('Executed') : s.gate === active));
  return <>
    <section className="page-hero wrap"><SectionLabel>RESEARCH / PROGRAMMES AND EVIDENCE</SectionLabel><h1>Questions at the frontier. <em>Evidence in the open.</em></h1><p className="hero-lead">Vishn investigates general intelligence capabilities and the foundations of reliable operational systems. The objective is to contribute original research and ultimately compete with frontier organisations. Parity or superiority has not been established.</p></section>
    <section className="wrap section-pad"><div className="section-heading"><SectionLabel>TWO CONNECTED PROGRAMMES</SectionLabel><h2>General capability and operational intelligence.</h2></div><div className="editorial-grid"><div><h3>Frontier intelligence</h3><p>Representation, reasoning, memory, learning and transfer, planning, coordination, computational efficiency and research capability.</p></div><div><h3>Operational systems</h3><p>State and evidence, decision validity, specialist coordination, fallible execution, independent verification and evidence-governed adaptation.</p></div><div><h3>Research standard</h3><p>Falsifiable hypotheses, prior-art review, competent baselines, controlled protocols, negative findings, reproducible artifacts and independent scrutiny.</p></div></div></section>
    <section className="feature-band"><div className="wrap band-grid"><div><SectionLabel>EVIDENCE GATES</SectionLabel><h2>A result advances only when its evidence does.</h2></div><div className="gate-list">{[['G0','Specification'],['G1','Implementation'],['G2','Controlled evaluation'],['G3','Independent replication'],['G4','Operational validation'],['G5','Public claim']].map(([g,t])=><div key={g}><b>{g}</b><span>{t}</span></div>)}</div></div></section>
    <section className="wrap section-pad"><div className="section-heading"><div><SectionLabel>PUBLIC RESEARCH RECORD</SectionLabel><h2>Studies and their current status.</h2></div><a className="text-link" href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Open research repository <Arrow /></a></div>
      <div className="filters" aria-label="Filter research"><button className={active==='all'?'selected':''} onClick={()=>setActive('all')}>All</button><button className={active==='executed'?'selected':''} onClick={()=>setActive('executed')}>Executed studies</button><button className={active==='G0'?'selected':''} onClick={()=>setActive('G0')}>G0</button><button className={active==='G1'?'selected':''} onClick={()=>setActive('G1')}>G1</button><button className={active==='G2'?'selected':''} onClick={()=>setActive('G2')}>G2</button></div>
      <div className="study-list">{visible.map(s=><article key={s.id} className="study-row"><span className="study-id">{s.id}</span><div><h3>{s.title}</h3><p>{s.note}</p></div><div className="study-status"><span>{s.state}</span><b>{s.gate}</b></div></article>)}</div>
      <p className="fine-print">Synthetic and semantic studies are limited to their constructed environments. Unit tests establish tested software behaviour, not scientific validity. See each repository artifact for methods, raw outputs, limitations and reproducibility details.</p>
    </section>
    <section className="wrap section-pad limits"><SectionLabel>RESEARCH AMBITION</SectionLabel><h2>Compete by producing work that survives scrutiny.</h2><p>Our long-term objective is to challenge and ultimately surpass frontier AI research organisations. This is an objective, not an achieved result. We will not claim comparative superiority without fair, documented and independently inspectable evaluations.</p></section>
  </>;
}

export function CompanyPage() {
  return <>
    <section className="page-hero wrap"><SectionLabel>COMPANY / PURPOSE</SectionLabel><h1>Build systems that <em>earn trust through evidence.</em></h1><p className="hero-lead">Vishn exists to research and build intelligence systems for business operations: systems that understand operational state, coordinate bounded work and verify outcomes.</p></section>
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
