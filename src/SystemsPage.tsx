const Arrow = () => <span aria-hidden="true">↗</span>;
const components = [
  { number: '01', title: 'Core runtime', status: 'DEPLOYED FOUNDATION', text: 'A Cloudflare Worker provides the service boundary for the current intelligence runtime. Deployment confirms that the service is present; health, persistence and capability must be tested separately.' },
  { number: '02', title: 'Research coordination', status: 'BOUNDED IMPLEMENTATION', text: 'A persistent scheduler and registered experiment path support a limited set of declared research jobs. This is task coordination, not open-ended scientific discovery.' },
  { number: '03', title: 'Research records', status: 'PARTIALLY OPERATIONAL', text: 'Genesis represents objectives, hypotheses and experiment registrations. A registration does not prove that an experiment ran, and an execution does not by itself establish a result.' },
  { number: '04', title: 'Learning and memory', status: 'INTEGRITY RECOVERY REQUIRED', text: 'The last documented audit found a broken event suffix and disabled learning writes. The journal requires recovery from preserved evidence before new learning updates can be trusted.' },
  { number: '05', title: 'Verification', status: 'REQUIRED BEFORE CLAIMS', text: 'Research outputs still require independent checks and persistence tests. The last documented handoff did not contain independently verified execution records in the live research workspace.' },
];
export function SystemsPage() {
 return <div className="editorial-page systems-page">
  <section className="editorial-hero editorial-wrap"><div className="editorial-kicker"><span>VISHN / SYSTEMS</span><span>INTELLIGENCE FOUNDATION</span></div>
   <div className="editorial-hero-grid"><div><p className="editorial-eyebrow">ENGINEERING STATUS</p><h1>The foundations of an intelligence system, under development.</h1>
    <p className="editorial-deck">The engineering programme is building the persistent runtime, research machinery and verification paths needed to support increasingly capable systems.</p>
    <p className="editorial-body">The intended cycle is to observe, form a hypothesis, run a bounded test, verify the outcome and preserve the record. Some infrastructure exists. The complete cycle is not yet reliable, and autonomous self-improvement is not an established capability.</p>
    <a className="editorial-link" href="/research">Read the research record <Arrow /></a></div>
    <figure className="editorial-figure"><img src="/artwork/intelligence-field-plate.svg" alt="A diagram of a research cycle connecting a question, execution, verification and retained evidence."/><figcaption><span>VISHN / SYSTEMS DIAGRAM</span><span>INTENDED RESEARCH CYCLE</span></figcaption></figure></div>
  </section>
  <section className="editorial-band"><div className="editorial-wrap editorial-two-col"><div><p className="editorial-eyebrow">ARCHITECTURE</p><h2>Each stage needs its own record and its own test.</h2></div>
   <div className="editorial-prose"><p>The foundation combines runtime services, a persistent scheduler, experiment registrations, research records and a learning journal. These components have different responsibilities and failure modes. Their boundaries should make faults visible rather than allowing one subsystem to silently certify another.</p>
    <p>A scheduled job is evidence of scheduling. A stored event is evidence of persistence. A passing software test is evidence about that test. None, alone, demonstrates that the system has acquired a new capability.</p></div></div></section>
  <section className="editorial-wrap editorial-components"><div className="editorial-section-heading"><div><p className="editorial-eyebrow">FOUNDATION STATUS</p><h2>Implemented components and unresolved work.</h2></div><p>This status reflects the latest documented engineering handoff. It is not a live health check; items must be re-audited before being treated as current.</p></div>
   <div className="editorial-component-list">{components.map(item=><article key={item.number}><span className="editorial-component-number">{item.number}</span><div><div className="editorial-component-meta"><h3>{item.title}</h3><small>{item.status}</small></div><p>{item.text}</p></div></article>)}</div>
  </section>
  <section className="editorial-feature-band"><div className="editorial-wrap editorial-two-col"><div><p className="editorial-eyebrow">CURRENT BOUNDARY</p><h2>Infrastructure is not yet independent intelligence.</h2></div>
   <div className="editorial-prose"><p>The current foundation is not a general-purpose autonomous researcher. It is not a self-improving intelligence, and it does not independently build, manage or scale a commercial product. Those remain objectives for future engineering and evaluation.</p>
    <p>The next meaningful milestone is a bounded research cycle that executes a declared experiment, persists its outputs, survives restart and passes an independent verification step. Learning updates should remain disabled until that chain is demonstrated.</p>
    <div className="editorial-link-row"><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core engineering repository <Arrow /></a><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research records <Arrow /></a></div></div></div></section>
 </div>;
}
