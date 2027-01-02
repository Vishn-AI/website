import React from 'react';

const papers = [
  {kind:'FORMAL ANALYSIS',date:'30 DECEMBER 2026',title:'The validation-to-effect gap in delegated action',summary:'A formal model of the conditions that must still hold when an operation takes effect—not only when it is approved.',href:'/research/decision-validity',image:'/editorial/research-decision-validity.svg',alt:'An original visual study of decision validity and changing state.'},
  {kind:'CONTROLLED SIMULATION',date:'24 DECEMBER 2026',title:'Evidence-bound decisions under delayed correction',summary:'A controlled study of how late-arriving corrections change the evidence behind an operational decision.',href:'/research/evidence-bound-decisions',image:'/editorial/research-evidence-revision.svg',alt:'An original visual study of evidence records and revision.'},
  {kind:'SYNTHETIC STUDY',date:'23 DECEMBER 2026',title:'When many reports are only one source',summary:'An investigation of how shared origins affect the weight that can be assigned to apparently independent reports.',href:'/research/correlated-evidence',image:'/editorial/research-source-dependence.svg',alt:'An original visual study of source dependence.'},
  {kind:'COMPOSITIONAL INDUCTION',date:'30 DECEMBER 2026',title:'Compositional program induction in a finite transformation language',summary:'A bounded experiment on identifying primitive transformations and composing them on held-out programs.',href:'/research/comp-001',image:'/editorial/research-program-induction.svg',alt:'An original visual study of compositional program induction.'}
];

export function ResearchIndexEditorial() {
  return <div className="v-editorial-page v-research-editorial">
    <header className="ve-research-hero">
      <div><p className="ve-kicker">VISHN / RESEARCH</p><h1>Questions about intelligence, studied at the level of their mechanisms.</h1><p className="ve-deck">A research programme across representation, reasoning, memory, learning and agency.</p></div>
      <figure><img src="/editorial/spiral.svg" alt="An original visual study of a continuous mathematical form."/></figure>
    </header>
    <section className="ve-research-intro"><p className="ve-kicker">THE PROGRAMME</p><div><h2>From mathematical foundations to working systems.</h2><p>Our work combines formal analysis, computational models and controlled experiments. Each publication states what was tested, what the evidence supports and what remains unresolved. A synthetic result is not a deployment result; a specification is not an implementation.</p></div></section>
    <section className="ve-publications">
      <div className="ve-publications-heading"><div><p className="ve-kicker">PUBLICATIONS AND TECHNICAL RECORDS</p><h2>Research you can inspect.</h2></div><p>Each record addresses a distinct question. Read the methods and limitations alongside the result.</p></div>
      <div className="ve-publication-list">{papers.map((paper,index)=><article className="ve-publication" key={paper.href}>
        <a className="ve-publication-art" href={paper.href}><img src={paper.image} alt={paper.alt} loading="lazy"/></a>
        <div className="ve-publication-copy"><div className="ve-publication-meta"><span>{paper.kind}</span><time>{paper.date}</time></div><h3><a href={paper.href}>{paper.title}</a></h3><p>{paper.summary}</p><a className="ve-card-link" href={paper.href}>Read the paper <span aria-hidden="true">↗</span></a></div>
        <span className="ve-publication-number">0{index+1}</span>
      </article>)}</div>
    </section>
    <section className="ve-research-method"><p className="ve-kicker">METHOD</p><div><h2>Evidence sets the limits of the claim.</h2><p>A formal argument establishes what follows from stated assumptions. A simulation describes behaviour inside a specified generator. An implementation record documents what has been built. We keep these forms of evidence distinct and publish the limits with the result.</p><a href="/policy">Read the research principles <span aria-hidden="true">↗</span></a></div></section>
  </div>;
}
