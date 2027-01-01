import { ReferenceArtwork } from './ReferenceArtwork';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

const areas = [
  { n:'01', title:'Representation and reasoning', text:'How systems form models of the world, reason across them and recognise the limits of what they know.', href:'/research/general-intelligence', art:'cosmos' as const },
  { n:'02', title:'Evidence and memory', text:'How information retains its origin, validity and history as the world changes.', href:'/research/exp-003', art:'evidence' as const },
  { n:'03', title:'Learning and generalisation', text:'How a system acquires reusable procedures and transfers them to unfamiliar problems.', href:'/research/comp-001', art:'study' as const },
  { n:'04', title:'Agency and verification', text:'How decisions remain valid through execution, and how their effects can be independently checked.', href:'/research/exp-005', art:'instrument' as const },
];

export function AnthropicStyleHome() {
  return <div className="vh-reference-home editorial-home">
    <section className="vh-reference-hero editorial-home-hero">
      <div className="vh-reference-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH IN INTELLIGENCE</span></div>
      <div className="vh-reference-hero-grid">
        <div className="vh-reference-hero-copy">
          <Label>RESEARCH · MATHEMATICS · COMPUTATION</Label>
          <h1><strong>Intelligence is a problem to understand.</strong><em>It is not a label to claim.</em></h1>
          <p className="vh-reference-deck">We investigate how intelligent systems represent the world, learn, reason and act—and what it takes to make those abilities reliable.</p>
          <div className="vh-reference-actions"><a className="vh-reference-primary-link" href="/research">Explore our research <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div>
        </div>
        <ReferenceArtwork variant="observatory" className="vh-home-artwork"/>
      </div>
    </section>

    <section className="home-introduction-band">
      <div className="home-introduction-label"><Label>THE QUESTION</Label></div>
      <div><h2>What makes an intelligent system capable, adaptable and dependable?</h2><p>Answering that question requires more than a model or a benchmark. It requires an account of representation, memory, learning, reasoning, planning and control—and experiments that show where each mechanism succeeds or fails.</p></div>
    </section>

    <section className="home-research-areas">
      <div className="home-section-heading"><div><Label>RESEARCH AREAS</Label><h2>One field. Interdependent questions.</h2></div><a href="/research">All research <Arrow/></a></div>
      <div className="home-area-grid">
        {areas.map(area => <a className="home-area-card" key={area.n} href={area.href}>
          <ReferenceArtwork variant={area.art} showSources={false} className="home-area-art"/>
          <div className="home-area-meta"><span>{area.n}</span><span>RESEARCH AREA</span></div>
          <h3>{area.title}</h3><p>{area.text}</p><span className="home-area-link">Explore <Arrow/></span>
        </a>)}
      </div>
    </section>

    <section className="home-featured-research">
      <div className="home-featured-visual"><ReferenceArtwork variant="instrument" showSources={false}/><span>WORKING PAPER / EXP-005</span></div>
      <div className="home-featured-copy"><Label>EXP-005 · FEATURED RESEARCH · 30 DECEMBER 2026</Label><h2>Decision validity at the boundary of action.</h2><p>A formal analysis of the gap between checking an operation and the moment an external system applies it. The paper defines a validity envelope and derives conditional guarantees under explicit assumptions.</p><p className="home-evidence-caveat">Formal model and propositions. Confirmatory interleaving experiments remain pending.</p><a href="/research/exp-005">Read the working paper <Arrow/></a></div>
    </section>

    <section className="home-method-section">
      <div><Label>HOW WE WORK</Label><h2>Precision before persuasion.</h2></div>
      <div><p>We begin with a precise question. We make assumptions explicit, compare against relevant baselines and preserve the evidence needed to inspect a result.</p><p>We distinguish what is proposed, what is implemented, what has been tested and what has been independently reproduced. When the evidence is incomplete, the conclusion remains incomplete.</p><a href="/policy">Our research standards <Arrow/></a></div>
    </section>

    <section className="home-closing-section">
      <div><Label>THE LONG VIEW</Label><h2>Build understanding that can survive experiment.</h2></div>
      <div><p>Vishn is an independent research and engineering effort. The ambition is broad; the public claims remain tied to the work that can be examined today.</p><a href="/research">Read the research record <Arrow/></a></div>
    </section>
  </div>;
}
