const Arrow = () => <span aria-hidden="true">↗</span>;
const Eyebrow = ({ children }: { children: string }) => <p className="editorial-eyebrow">{children}</p>;

export function IntelligencePage() {
  const systems = [
    ['01', 'Runtime and persistence', 'A service boundary and durable state are necessary for work that survives a single interaction.'],
    ['02', 'Research execution', 'Experiments need declared objectives, bounded execution, recorded inputs and inspectable outputs.'],
    ['03', 'Learning integrity', 'A candidate correction should not become retained knowledge until its evidence and integrity checks pass.'],
    ['04', 'Independent verification', 'Execution, persistence and claimed outcomes require checks that are separate from the process that produced them.'],
  ];
  return <div className="vsite-page">
    <section className="vsite-hero vsite-wrap">
      <div className="vsite-kicker"><span>VISHN / INTELLIGENCE</span><span>ENGINEERING STATUS · 01 JANUARY 2027</span></div>
      <div className="vsite-hero-grid">
        <div><Eyebrow>THE INTELLIGENCE FOUNDATION</Eyebrow><h1>Build a system that can continue its work.</h1>
          <p className="vsite-deck">Vishn is being developed as a persistent research intelligence: a system intended to observe, investigate, execute bounded work, verify outcomes and preserve what survives scrutiny.</p>
          <p className="vsite-copy">The foundation is under active construction. Its intended operating cycle is not yet complete. A scheduler is not independent research; a stored event is not proof of learning; a passing test is not proof of intelligence.</p>
          <a className="vsite-link" href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Core engineering repository <Arrow /></a>
        </div>
        <figure className="vsite-figure"><img src="/artwork/research-kernel-loop.svg" alt="A conceptual diagram of a research cycle linking observation, execution, verification and retained evidence."/><figcaption><span>OPERATING MODEL</span><span>CONCEPTUAL · NOT A LIVE SYSTEM TRACE</span></figcaption></figure>
      </div>
    </section>
    <section className="vsite-band"><div className="vsite-wrap vsite-two-col"><div><Eyebrow>OPERATING PRINCIPLE</Eyebrow><h2>Autonomy without evidence is only unattended activity.</h2></div><div className="vsite-prose"><p>The engineering objective is a bounded loop: observe a state, identify a question, form a testable hypothesis, run an authorised experiment, verify the outcome, preserve the evidence and decide whether the result justifies a change.</p><p>Each stage needs explicit state and failure handling. The system must be able to stop, report uncertainty and leave a change unapplied when its evidence is insufficient.</p></div></div></section>
    <section className="vsite-wrap vsite-section"><div className="vsite-section-head"><div><Eyebrow>FOUNDATION COMPONENTS</Eyebrow><h2>Separate responsibilities. Inspectable boundaries.</h2></div><p>These are engineering requirements and implementation areas, not a declaration that every component is complete.</p></div>
      <div className="vsite-list">{systems.map(([n,t,d])=><article key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div>
    </section>
    <section className="vsite-dark"><div className="vsite-wrap vsite-two-col"><div><Eyebrow>CAPABILITY BOUNDARY</Eyebrow><h2>Not yet a self-improving general intelligence.</h2></div><div className="vsite-prose"><p>Vishn does not claim achieved artificial general intelligence or superintelligence. The present work is an early engineering foundation with documented gaps in learning integrity, repeatable research execution and independent verification.</p><p>Progress will be reported through versioned implementations, testable methods and evidence records—not through capability labels.</p><a className="vsite-link vsite-link-light" href="/research">Examine the research record <Arrow /></a></div></div></section>
  </div>;
}

export function SafetyPage() {
  const principles = [
    ['01', 'Authority is explicit', 'Technical capability does not confer permission. External actions require scoped, current and revocable authority.'],
    ['02', 'Least privilege by default', 'Credentials, tools, data and execution permissions should be limited to the smallest scope needed for the declared task.'],
    ['03', 'Verification before effect', 'Consequential operations should validate relevant state and authority close to execution, then inspect the resulting state.'],
    ['04', 'Safe stopping is a capability', 'When evidence, authority or system state is uncertain, the system should pause, preserve context and request review.'],
    ['05', 'Changes remain accountable', 'Learning updates and policy changes need provenance, reviewable diffs, rollback paths and independent checks.'],
  ];
  return <div className="vsite-page">
    <section className="vsite-hero vsite-wrap vsite-single-hero"><div className="vsite-kicker"><span>VISHN / SAFETY</span><span>RESEARCH DIRECTION & ENGINEERING COMMITMENT</span></div><Eyebrow>INTRINSIC SAFETY</Eyebrow><h1>Safety belongs inside the system, not around the edges.</h1><p className="vsite-deck">Vishn treats safety as a foundational research direction: the study and engineering of systems that can recognise limits, preserve human authority and remain corrigible under changing conditions.</p><p className="vsite-copy">This is a commitment and a programme of work, not a claim that intrinsic safety has been solved or demonstrated in a general system.</p></section>
    <section className="vsite-band"><div className="vsite-wrap vsite-two-col"><div><Eyebrow>DESIGN POSITION</Eyebrow><h2>Capability must remain bounded by authority and evidence.</h2></div><div className="vsite-prose"><p>Safety cannot depend only on a final refusal layer or a policy document. It must shape system architecture: what state is visible, which actions are possible, how permissions are checked, how uncertainty is handled and how changes are evaluated.</p><p>Research into intrinsic safety remains open. The near-term engineering work is concrete: least privilege, explicit approval boundaries, reversible operations, safe stopping, independent verification and durable audit records.</p></div></div></section>
    <section className="vsite-wrap vsite-section"><div className="vsite-section-head"><div><Eyebrow>ENGINEERING PRINCIPLES</Eyebrow><h2>Controls that can be inspected.</h2></div><p>Each principle must become an implemented control with tests and failure analysis before it can be described as operational.</p></div><div className="vsite-list">{principles.map(([n,t,d])=><article key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></section>
    <section className="vsite-dark"><div className="vsite-wrap vsite-two-col"><div><Eyebrow>OPEN QUESTIONS</Eyebrow><h2>What would make these controls robust?</h2></div><div className="vsite-prose"><p>How should a system represent uncertainty about its own state? How can it detect that a delegated action has become invalid? Which forms of oversight remain effective as tasks become longer and more complex? How can learning improve capability without silently weakening constraints?</p><p>These questions require formal models, adversarial evaluation and evidence from systems operating within clearly defined limits.</p><a className="vsite-link vsite-link-light" href="/research">Related research <Arrow /></a></div></div></section>
  </div>;
}

export function ProductPage() {
  return <div className="vsite-page">
    <section className="vsite-hero vsite-wrap vsite-single-hero"><div className="vsite-kicker"><span>VISHN / PRODUCT</span><span>SEPARATE COMMERCIAL WORK</span></div><Eyebrow>PRODUCT SYSTEMS</Eyebrow><h1>Research and commercial products have different jobs.</h1><p className="vsite-deck">Vishn is the private research intelligence effort. Commercial products are separate systems, built for defined users, workflows and operating responsibilities.</p><p className="vsite-copy">A product may draw on research methods, but it is not the research organisation, and product capability should not be presented as evidence of general intelligence.</p></section>
    <section className="vsite-band"><div className="vsite-wrap vsite-two-col"><div><Eyebrow>SEPARATION OF CONCERNS</Eyebrow><h2>Independent research. Distinct product accountability.</h2></div><div className="vsite-prose"><p>Research asks what is possible, how it should be tested and what the evidence supports. A commercial product must answer different questions: who it serves, what work it is authorised to perform, how it handles customer data and how its outcomes are verified.</p><p>Product names, availability, integrations and performance claims will be published only when they are established and can be supported.</p><a className="vsite-link" href="mailto:dhairytopia@gmail.com?subject=Vishn%20product%20enquiry">Product enquiries <Arrow /></a></div></div></section>
  </div>;
}

export function CompanyPage() {
  return <div className="vsite-page">
    <section className="vsite-hero vsite-wrap vsite-single-hero"><div className="vsite-kicker"><span>VISHN / COMPANY</span><span>PRIVATE RESEARCH INTELLIGENCE</span></div><Eyebrow>ABOUT VISHN</Eyebrow><h1>A research effort built around difficult questions.</h1><p className="vsite-deck">Vishn is a private research intelligence focused on the foundations of intelligent systems: representation, learning, memory, reasoning, control and safety.</p><p className="vsite-copy">The work combines mathematical inquiry, computational methods, systems engineering and controlled evaluation. Its public record is intended to distinguish proposals from implementations, results and unresolved limitations.</p></section>
    <section className="vsite-band"><div className="vsite-wrap vsite-two-col"><div><Eyebrow>RESEARCH CULTURE</Eyebrow><h2>Precision before proclamation.</h2></div><div className="vsite-prose"><p>Vishn does not claim achieved AGI or SI. The long-term questions are ambitious; the evidence must remain specific. Research is described in terms of its actual methods, assumptions, scope and limitations.</p><p>Commercial products are separate from the research intelligence. For correspondence, use the contact address below.</p><a className="vsite-link" href="mailto:dhairytopia@gmail.com">Contact Vishn <Arrow /></a></div></div></section>
    <section className="vsite-wrap vsite-section"><div className="vsite-section-head"><div><Eyebrow>PUBLIC RECORD</Eyebrow><h2>Research, methods and limitations.</h2></div><p>Published work should make its evidence status clear and remain open to correction.</p></div><p className="vsite-company-research-link"><a className="vsite-link" href="/research">Explore publications and technical records <Arrow /></a></p></section>
  </div>;
}
