import { useState } from 'react';
import { OperationalMap } from './components/OperationalMap';
import { ResearchEvidenceFigure } from './components/ResearchEvidenceFigure';

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;

function ResearchPlate() {
  return <div className="research-plate" role="img" aria-label="Original systems diagram showing observation, representation, inference and verification connected in a recurrent loop">
    <div className="plate-top"><span>VISHN / SYSTEMS NOTE 001</span><span>STATE · EVIDENCE · CHANGE</span></div>
    <svg viewBox="0 0 720 440" aria-hidden="true">
      <defs><pattern id="plate-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#c9c1b3" strokeWidth=".7"/></pattern><marker id="plate-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#282721" strokeWidth="1"/></marker></defs>
      <rect width="720" height="440" fill="url(#plate-grid)"/>
      <g fill="none" stroke="#282721" strokeWidth="1.4" markerEnd="url(#plate-arrow)"><path d="M180 120H278"/><path d="M442 120H540"/><path d="M620 164V276H442"/><path d="M278 320H180V164"/><path d="M360 164V276"/></g>
      <g fill="#f8f6f0" stroke="#282721" strokeWidth="1.3"><rect x="44" y="76" width="136" height="88"/><rect x="278" y="76" width="164" height="88"/><rect x="540" y="76" width="136" height="88"/><rect x="278" y="276" width="164" height="88"/></g>
      <g fill="#282721" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" textAnchor="middle" letterSpacing="1.2"><text x="112" y="113">OBSERVATION</text><text x="360" y="113">REPRESENTATION</text><text x="608" y="113">INFERENCE</text><text x="360" y="313">VERIFICATION</text></g>
      <g fill="#746e62" fontFamily="monospace" fontSize="10" textAnchor="middle"><text x="112" y="136">signals + records</text><text x="360" y="136">time + provenance</text><text x="608" y="136">rules + hypotheses</text><text x="360" y="336">tests + outcomes</text></g>
      <circle cx="360" cy="220" r="28" fill="#8d3529"/><text x="360" y="225" fill="#fffaf0" textAnchor="middle" fontFamily="Georgia" fontSize="20">V</text>
      <path d="M360 164V192M360 248V276" stroke="#8d3529" strokeWidth="2"/>
      <g fill="#8d3529" fontFamily="monospace" fontSize="9" letterSpacing="1"><text x="30" y="405">FIG. 01</text><text x="690" y="405" textAnchor="end">CONCEPTUAL MODEL · NOT A MEASURED RESULT</text></g>
    </svg>
    <div className="plate-bottom"><span>AN ITERATIVE RESEARCH FRAME</span><span>01 — 01</span></div>
  </div>;
}

export function HomePage() {
  return <>
    <section className="hero wrap">
      <div className="hero-meta"><Label>INDEPENDENT RESEARCH & ENGINEERING</Label><span>INDIA · 2026</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <h1>Intelligence is a scientific problem.</h1>
          <p className="hero-deck"><strong>Vishn is an independent research and engineering effort.</strong> We investigate the mechanisms behind intelligent systems: how they represent the world, reason, learn, remember and act.</p>
          <p className="hero-detail">The work moves from formal questions to executable systems and controlled experiments. Claims remain bounded by the evidence available.</p>
          <div className="hero-actions"><a className="button button-dark" href="/research">Explore research <Arrow /></a><a className="text-link" href="/company">About Vishn <Arrow /></a></div>
        </div>
        <ResearchPlate />
      </div>
      <div className="hero-foot"><span>FOUNDATIONS / METHODS / EVIDENCE</span><span>RESEARCH NOTE 001</span></div>
    </section>
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>THE CENTRAL QUESTION</Label><div><h2>What remains when the prompt is gone?</h2><p>A capable system must preserve useful state, form and revise models, handle uncertainty, learn from outcomes and verify its work. A fluent response alone is not evidence of those abilities.</p></div></div></section>
    <section className="wrap section"><div className="section-heading"><div><Label>RESEARCH DIRECTIONS</Label><h2>Mechanisms, not labels.</h2></div><p>Each direction is a set of questions to test, not a claim that the problem has been solved.</p></div><div className="direction-grid">
      <article><span>01 / REPRESENTATION</span><h3>What does a system know?</h3><p>Explicit state, provenance, time, uncertainty and contradiction. Knowledge should remain inspectable as it changes.</p></article>
      <article><span>02 / REASONING</span><h3>How does it reach a conclusion?</h3><p>Formal constraints, competing hypotheses, counterexamples and evaluation against competent baselines.</p></article>
      <article><span>03 / ADAPTATION</span><h3>How does it improve?</h3><p>Controlled updates, attribution, regression tests and delayed evaluation. Improvement must be measured, not assumed.</p></article>
    </div></section>
    <section className="dark-band"><div className="wrap dark-grid"><div><Label>ENGINEERING PRINCIPLE</Label><h2>A theory earns its place in code.</h2></div><div><p>Ideas become executable mechanisms. Implementations face explicit contracts, adversarial cases and resource limits. Negative results stay in the record.</p><a className="light-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect the core repository <Arrow /></a></div></div></section>
    <section className="wrap application-section"><div className="application-visual"><div className="app-label">APPLICATION / CONRAD</div><div className="app-flow"><span>RECORDS</span><i>→</i><span>CONTEXT</span><i>→</i><span>ANALYSIS</span><i>→</i><span>CHECK</span></div><div className="app-caption">A bounded operational workflow · conceptual architecture</div></div><div className="application-copy"><Label>APPLIED SYSTEMS</Label><h2>Research applied to business operations.</h2><p>Conrad is Vishn’s applied system for business operations. Its current scope is bounded: public information and supplied records, registered specialist roles, read-only analysis and draft outputs for human review.</p><a className="button button-dark" href="/product">Explore Conrad <Arrow /></a></div></section>
    <section className="closing-band"><div className="wrap closing-grid"><div><Label>OPEN WORK</Label><h2>Examine the method. Question the result.</h2><p>Research code and the current implementation are available for external scrutiny. The public record distinguishes implemented work from untested proposals.</p></div><div className="closing-links"><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core implementation <Arrow /></a><a href="https://github.com/Vishn-AI/website" target="_blank" rel="noreferrer">Website source <Arrow /></a><a href="/contact">Research and evaluation enquiries <Arrow /></a></div></div></section>
  </>;
}

export function ProductPage() {
  return <>
    <section className="subhero wrap"><Label>CONRAD / APPLIED SYSTEM</Label><h1>Business operations, grounded in evidence.</h1><p className="subhero-deck">Conrad is being developed to investigate operational questions across business information and supplied records, coordinate bounded specialist analysis, and return findings that can be checked.</p></section>
    <OperationalMap />
    <section className="wrap section"><div className="section-heading"><div><Label>OPERATING SEQUENCE</Label><h2>From records to a checked result.</h2></div><p>A narrow operating envelope is deliberate. It makes the system’s current behaviour testable.</p></div><div className="steps-grid">{[['01','Observe','Read public pages and supplied records.'],['02','Establish context','Retain source references, time and uncertainty.'],['03','Coordinate','Assign bounded tasks to registered specialist roles.'],['04','Analyse','Use deterministic calculations where exactness matters.'],['05','Verify','Recheck source references and calculated results.'],['06','Deliver','Prepare findings and drafts for human review.']].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>CURRENT LIMITS</Label><h2>What exists. What does not.</h2></div><div><p>The current public evaluation deployment accepts public website pages and user-supplied CSV or JSON records. It coordinates registered specialist roles, performs deterministic financial calculations and produces read-only findings or draft outputs.</p><ul><li>No production identity, tenant isolation or completed security review.</li><li>No live bank, accounting, CRM or ERP connector.</li><li>No external business-system writes.</li><li>No independently validated commercial performance or ROI benchmark.</li><li>Not a general-purpose assistant or unrestricted autonomous operator.</li></ul><p className="caution">Use synthetic or appropriately authorised test records only. Do not submit confidential production data.</p><div className="hero-actions"><a className="button button-dark" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open operations workbench <Arrow /></a><a className="button button-outline" href="https://sesha.pages.dev/freight-dispute.html" target="_blank" rel="noreferrer">Evaluate freight disputes <Arrow /></a><a className="text-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect core implementation <Arrow /></a></div></div></div></section>
  </>;
}

const studies = [
  { id:'EXP-002', title:'Evidence-bound operational decisions', status:'Executed synthetic evaluation', result:'50,000 synthetic cases. Correct decisions: 81.428%; false authorisation: 0%; false blocking: 18.572%.', limit:'The zero false-authorisation result follows from simulator assumptions. It is not a real-world safety guarantee.' },
  { id:'EXP-003', title:'Bitemporal authority selection', status:'Six-case semantic evaluation', result:'The bitemporal authority method selected the expected state in 6 of 6 constructed histories.', limit:'Six semantic counterexamples, not a statistical performance estimate. Bitemporal databases are established prior art; this is not a novelty claim.' },
  { id:'EXP-004', title:'Correlated evidence and false independence', status:'Executed synthetic evaluation', result:'Provenance grouping improved accuracy under strong copying, but reduced it when reports were independent.', limit:'The result is limited to the synthetic evidence generator and its assumptions.' },
  { id:'EXP-006', title:'Temporal provenance under operational faults', status:'Incomplete pilot', result:'The provenance-aware method matched the baseline on two error rates but abstained more often.', limit:'It underperformed when abstention is counted. Six planned fault types remain unimplemented.' },
];

export function ResearchPage() {
  const [filter, setFilter] = useState('all');
  const visible = studies.filter(s => filter === 'all' || (filter === 'executed' ? s.status.startsWith('Executed') : s.id === filter));
  return <>
    <section className="subhero wrap"><Label>RESEARCH / PROGRAMMES & EVALUATIONS</Label><h1>Questions first. Evidence always.</h1><p className="subhero-deck">Vishn investigates representation, reasoning, memory, learning and reliable action. Our aim is to make original contributions to AI research. That is an objective, not a result already achieved.</p></section>
    <section className="wrap research-intro"><div className="research-principles"><div><span>01</span><h3>Define the question</h3><p>State a falsifiable hypothesis and the closest relevant prior work.</p></div><div><span>02</span><h3>Build a test</h3><p>Specify datasets, baselines, metrics and failure conditions before evaluation.</p></div><div><span>03</span><h3>Publish the boundary</h3><p>Report negative results, assumptions, uncertainty and what remains untested.</p></div></div></section>
    <ResearchEvidenceFigure />
    <section className="wrap section study-section"><div className="section-heading"><div><Label>SELECTED EVALUATION RECORD</Label><h2>Results with their limits attached.</h2></div><p>These records are narrow evaluations. They do not establish general intelligence or broad real-world capability.</p></div>
      <div className="filter-row">{[['all','All records'],['executed','Executed'],['EXP-003','Semantic study'],['EXP-006','Incomplete pilot']].map(([v,t])=><button key={v} className={filter===v?'active':''} onClick={()=>setFilter(v)}>{t}</button>)}</div>
      <div className="study-records">{visible.map(s=><article key={s.id}><div className="record-id">{s.id}</div><div className="record-body"><h3>{s.title}</h3><span className="record-status">{s.status}</span><p>{s.result}</p><p className="record-limit">Limit: {s.limit}</p></div></article>)}</div>
      <p className="record-source">Source record: <a href="https://github.com/Vishn-AI/website/blob/main/src/components/ResearchEvidenceFigure.tsx" target="_blank" rel="noreferrer">evaluation data and caveats in the public website source <Arrow /></a>. Full protocols and raw artefacts are not linked here because their availability has not yet been independently verified.</p>
    </section>
    <section className="boundary-band"><div className="wrap boundary-grid"><div><Label>RESEARCH STANDARD</Label><h2>No claim outruns its evidence.</h2></div><div><p>Strong claims require reproducible implementations, competent baselines, held-out evaluation, failure analysis and independent replication. A passing unit test shows only that specified behaviour passed on tested inputs.</p><p>Current work is early-stage. There is no demonstrated parity with leading AI systems, no validated general intelligence result and no claim of scientific priority.</p></div></div></section>
  </>;
}

export function CompanyPage() {
  return <>
    <section className="subhero wrap"><Label>VISHN / COMPANY</Label><h1>Independent by method. Open to scrutiny.</h1><p className="subhero-deck">Vishn is a research and engineering company focused on intelligent systems. Its work combines formal investigation, implementation and empirical evaluation.</p></section>
    <section className="wrap section company-grid"><div><Label>POSITION</Label><h2>Build what can be examined.</h2></div><div><p>We do not treat scale, fluency or a product demonstration as proof of intelligence. We ask what mechanisms are present, what they can do, where they fail and whether the result survives independent testing.</p><p>The ambition is substantial. The public claims remain deliberately modest until the evidence changes.</p></div></section>
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>WORKING PRINCIPLES</Label><div className="principles">{[['Evidence before assertion','Every result retains its assumptions, source and limitations.'],['Methods before claims','Research is judged by problem definition, baselines and experiments.'],['Verification after execution','A successful call is not completion until the postcondition is checked.'],['Negative findings remain visible','Failures and inconclusive results are part of the record.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
  </>;
}

export function ContactPage() {
  return <>
    <section className="subhero wrap"><Label>CONTACT / COLLABORATION</Label><h1>Bring a question worth testing.</h1><p className="subhero-deck">Technical scrutiny, research discussion and bounded product evaluations are welcome. Use the public repositories to open a specific issue or propose an evaluation.</p></section>
    <section className="wrap contact-section"><article><Label>RESEARCH</Label><h2>Challenge a method or result.</h2><p>Open a focused issue with the question, protocol and evidence needed for review.</p><a className="button button-dark" href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noreferrer">Research discussions <Arrow /></a></article><article><Label>PRODUCT EVALUATION</Label><h2>Start with a real workflow.</h2><p>Run the public workbench and inspect the evidence-linked output. The current deployment is read-only and is intended for synthetic or explicitly approved non-confidential examples. It is not ready for confidential production records or automated actions.</p><div className="hero-actions"><a className="button button-dark" href="https://sesha.pages.dev" target="_blank" rel="noreferrer">Open operations workbench <Arrow /></a><a className="button button-outline" href="https://sesha.pages.dev/freight-dispute.html" target="_blank" rel="noreferrer">Run freight dispute evaluation <Arrow /></a></div><p>For a pilot discussion, use a public, non-confidential issue. Do not post personal details, customer records, credentials or commercially sensitive information.</p><a className="text-link" href="https://github.com/Vishn-AI/sesha/issues" target="_blank" rel="noreferrer">Non-confidential pilot discussion <Arrow /></a></article></section>
  </>;
}
export function NotFoundPage() { return <section className="subhero wrap"><Label>404 / NOT FOUND</Label><h1>This page does not exist.</h1><a className="button button-dark" href="/">Return home <Arrow /></a></section>; }
