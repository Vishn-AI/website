const Arrow = () => <span aria-hidden="true">↗</span>;
const components = [
  { number: '01', title: 'Core runtime', status: 'DEPLOYED FOUNDATION', text: 'A Cloudflare Worker provides the service boundary for the current intelligence runtime. Its deployment and health must be checked independently of the learning and research services.' },
  { number: '02', title: 'Research coordination', status: 'BOUNDED IMPLEMENTATION', text: 'A persistent scheduler and registered experiment path support bounded research jobs. The current scope is a small set of declared experiments, not open-ended scientific discovery.' },
  { number: '03', title: 'Research records', status: 'PARTIALLY OPERATIONAL', text: 'Genesis represents objectives, hypotheses and experiment registrations. A registration is not an execution; an execution is not a verified result. Those states remain separate.' },
  { number: '04', title: 'Learning and memory', status: 'INTEGRITY RECOVERY REQUIRED', text: 'The learning journal has an integrity guard. The last documented audit found a broken event suffix and disabled learning writes. The journal must be repaired from preserved evidence before updates resume.' },
  { number: '05', title: 'Verification', status: 'REQUIRED BEFORE CLAIMS', text: 'Research outputs need independent checks and persistence tests. The live research workspace had no independently verified execution records in the last documented handoff.' },
];
export function SystemsPage() {
 return <div className="editorial-page systems-page">
  <section className="editorial-hero editorial-wrap"><div className="editorial-kicker"><span>VISHN / SYSTEMS</span><span>INTELLIGENCE FOUNDATION</span></div>
   <div className="editorial-hero-grid"><div><p className="editorial-eyebrow">THE SYSTEM UNDER CONSTRUCTION</p><h1>Build the intelligence before building around it.</h1>
    <p className="editorial-deck">Vishn is being developed as a persistent research and engineering system—not as a chat interface wrapped around an external model.</p>
    <p className="editorial-body">The intended loop is to observe, form and test hypotheses, execute bounded work, verify outcomes, preserve what was learned and use evidence to guide the next attempt. The current foundation implements parts of that loop. It does not yet complete it reliably or improve itself without limits.</p>
    <a className="editorial-link" href="/research">Read the research record <Arrow /></a></div>
    <figure className="editorial-figure"><img src="/artwork/research-kernel-loop.svg" alt="A schematic of a research process connecting a question, execution, verification and retained evidence."/><figcaption><span>VISHN / SYSTEMS DIAGRAM</span><span>PROPOSED OPERATING LOOP</span></figcaption></figure></div>
  </section>
  <section className="editorial-band"><div className="editorial-wrap editorial-two-col"><div><p className="editorial-eyebrow">OPERATING MODEL</p><h2>Persistence is necessary. Verification makes it useful.</h2></div>
   <div className="editorial-prose"><p>The foundation combines deployed runtime services, a persistent scheduler, bounded experiment registrations, research records and a learning journal. These are separate subsystems because a fault in one should not silently corrupt the others.</p>
    <p>Scheduled execution is not the same as independent research. A stored event is not proof of learning. A passing software test is not proof of a capability gain. Each claim requires its own evidence.</p></div></div></section>
  <section className="editorial-wrap editorial-components"><div className="editorial-section-heading"><div><p className="editorial-eyebrow">FOUNDATION STATUS</p><h2>What exists. What remains blocked.</h2></div><p>Status reflects the last documented engineering handoff. It is not a live health check or a claim that the listed recovery work has since completed.</p></div>
   <div className="editorial-component-list">{components.map(item=><article key={item.number}><span className="editorial-component-number">{item.number}</span><div><div className="editorial-component-meta"><h3>{item.title}</h3><small>{item.status}</small></div><p>{item.text}</p></div></article>)}</div>
  </section>
  <section className="editorial-feature-band"><div className="editorial-wrap editorial-two-col"><div><p className="editorial-eyebrow">CAPABILITY BOUNDARY</p><h2>Not yet an autonomous researcher.</h2></div>
   <div className="editorial-prose"><p>The current foundation is not a general-purpose autonomous researcher. It is not yet a self-improving neural intelligence or an autonomous company operator. It does not independently build, manage, sell or scale a commercial product. Those are longer-term objectives, not current capabilities.</p>
    <p>The next meaningful milestone is a bounded research cycle that executes, persists its result, survives restart and passes an independent verification step. Only then should the system be allowed to update its learning state.</p>
    <div className="editorial-link-row"><a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core engineering repository <Arrow /></a><a href="https://github.com/Vishn-AI/research" target="_blank" rel="noreferrer">Research records <Arrow /></a></div></div></div></section>
 </div>;
}
