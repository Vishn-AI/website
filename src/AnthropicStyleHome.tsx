const Arrow=()=> <span aria-hidden="true">↗</span>;
export function AnthropicStyleHome(){
 return <div className="anth-home">
  <section className="anth-home-hero">
   <div className="anth-overline"><span>VISHN / PRIVATE RESEARCH INTELLIGENCE</span><span>MATHEMATICS · COMPUTATION · SYSTEMS</span></div>
   <p className="v2-eyebrow">INDEPENDENT RESEARCH</p>
   <h1>Research into the foundations of intelligence.</h1>
   <p className="anth-home-lede">Vishn investigates how intelligent systems represent information, learn from evidence, reason under uncertainty and act reliably.</p>
   <p className="anth-home-copy">The work is pursued through mathematical inquiry, computational methods and inspectable engineering. Public claims remain bounded by what has actually been specified, implemented and tested. This is a research direction, not a claim of achieved artificial general intelligence or superintelligence.</p>
   <div className="anth-home-links"><a href="/research">Research <Arrow/></a><a href="/policy">Policy <Arrow/></a><a href="/company">Company <Arrow/></a><a href="/systems">Systems <Arrow/></a></div>
  </section>
  <section className="anth-home-statement"><div><p className="v2-eyebrow">A STANDARD OF WORK</p><h2>Evidence before assertion.</h2></div><div><p>A technical claim must identify what is being claimed, the assumptions it depends on and the evidence that supports it. A working implementation is not yet a result. A result in a controlled environment is not yet a general capability.</p><a className="anth-text-link" href="/research">Read the research record <Arrow/></a></div></section>
 </div>;
}