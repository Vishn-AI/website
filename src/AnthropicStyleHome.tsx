const Arrow=()=> <span aria-hidden="true">↗</span>;
export function AnthropicStyleHome(){
 return <div className="vhome rv-home">
  <title>Home / Vishn</title>
  <section className="rv-home-hero">
   <div className="rv-home-top"><span>VISHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
   <div className="rv-home-main">
    <div className="rv-home-copy">
     <p className="rv-home-kicker">A RESEARCH ORGANISATION</p>
     <h1>We study how intelligent systems learn, reason and act.</h1>
     <p>Vishn is an independent research and engineering organisation. We investigate how systems represent information, learn from experience, reason under uncertainty and act in changing environments. The work moves from precise questions to executable methods and controlled experiments—with results and limitations made public.</p>
     <div className="rv-home-actions"><a href="/research">Explore the research <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div>
    </div>
    <figure className="rv-home-art"><img src="/artwork/vishn-geometric-field.svg" alt="An original animated geometric study of intersecting circles, proportional divisions and orbital paths."/><figcaption><span>GEOMETRY / RELATION / CHANGE</span><span>PLATE I · VISHN</span></figcaption></figure>
   </div>
   <div className="rv-home-foot"><span>MATHEMATICAL INQUIRY</span><span>COMPUTATIONAL METHODS</span><span>EXPERIMENTAL EVIDENCE</span></div>
  </section>
  <section className="rv-home-thesis">
   <div><p className="rv-home-label">THE QUESTION</p></div>
   <div><h2>What makes intelligent behaviour generalise?</h2><p>A system can perform well on a task and still fail when its assumptions change. It may rely on a narrow representation, lose the context behind a fact, repeat a procedure that no longer applies or act on evidence that has become stale. Understanding intelligence means studying these mechanisms—and the conditions under which they work together.</p></div>
  </section>
  <section className="rv-home-questions">
   <div className="rv-home-section-head"><div><p className="rv-home-label">THE RESEARCH</p><h2>From internal representation to action in the world.</h2></div><p>Our work spans the mechanisms of intelligent systems and the methods needed to evaluate them.</p></div>
   <div className="rv-home-question-grid">
    <article><span>01 / REPRESENT</span><h3>How is information organised?</h3><p>Representations, memory, temporal context and the ability to distinguish what matters.</p></article>
    <article><span>02 / REASON &amp; LEARN</span><h3>How are new capabilities acquired?</h3><p>Inference, search, abstraction, feedback, transfer and retention beyond familiar examples.</p></article>
    <article><span>03 / PLAN &amp; ACT</span><h3>How does a system act reliably?</h3><p>Planning, control, authority, verification and recovery when the world changes.</p></article>
   </div>
   <a className="rv-home-text-link" href="/research">See the research areas and publications <Arrow/></a>
  </section>
  <section className="rv-home-method">
   <div className="rv-home-method-art"><img src="/artwork/euclidean-construction.svg" alt="A geometric construction of intersecting lines, circles and measured relationships."/></div>
   <div className="rv-home-method-copy"><p className="rv-home-label">METHOD</p><h2>Make the question precise. Build a test. Publish what happened.</h2><ol><li><span>01</span><div><h3>Define</h3><p>State the problem, assumptions and conditions that would count against the hypothesis.</p></div></li><li><span>02</span><div><h3>Implement</h3><p>Build an executable method with inspectable inputs, explicit limits and reproducible runs.</p></div></li><li><span>03</span><div><h3>Evaluate</h3><p>Compare with relevant baselines. Retain failures. Separate observed results from interpretation.</p></div></li></ol></div>
  </section>
  <section className="rv-home-evidence">
   <div><p className="rv-home-label">A PUBLIC STANDARD</p><h2>Claims should not run ahead of evidence.</h2></div>
   <div><p>A formal model can establish a conditional result. An implementation can show that a method runs. An experiment can measure performance under specified conditions. None of these, on its own, proves broad capability. Vishn labels the status of its work and states what remains untested.</p><div className="rv-home-links"><a href="/research">Read the research record <Arrow/></a><a href="/policy">Read the research policy <Arrow/></a><a href="/conjectures">Read our open conjectures <Arrow/></a></div></div>
  </section>
  <section className="rv-home-close"><p className="rv-home-label">VISHN / RESEARCH &amp; ENGINEERING</p><h2>The work is open to examination.</h2><p>Explore the questions, inspect the methods and decide what the evidence supports.</p><a href="/research">Go to research <Arrow/></a></section>
 </div>;
}
