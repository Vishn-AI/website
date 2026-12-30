const Arrow=()=> <span aria-hidden="true">↗</span>;
export function AnthropicStyleHome(){
 return <div className="vhome">
  <title>Home / Vishn</title>
  <section className="vh-front">
   <div className="vh-front-top"><span>VISHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
   <div className="vh-front-main">
    <div className="vh-front-copy">
     <p className="vh-front-index">AN INDEPENDENT INSTITUTION</p>
     <h1>We investigate how intelligent systems work—and build systems whose claims can be examined.</h1>
     <p className="vh-front-lede">Vishn connects mathematical inquiry, software engineering and controlled evaluation. We make models executable, expose assumptions, preserve the evidence and distinguish what has been demonstrated from what remains an open question.</p>
     <div className="vh-front-actions"><a href="/research">Explore the research <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div>
    </div>
    <figure className="vh-front-visual"><img src="/artwork/vishn-institution-field.svg" alt="An animated scientific field diagram showing a system state, interacting variables, feedback paths and a bounded region of observation."/><figcaption><span>STATE / INTERACTION / OBSERVATION</span><span>VISHN · 2026</span></figcaption></figure>
   </div>
   <div className="vh-front-foot"><span>MATHEMATICAL INQUIRY</span><span>EXECUTABLE SYSTEMS</span><span>INSPECTABLE EVIDENCE</span></div>
  </section>
  <section className="vh-principle">
   <div className="vh-section-label">A STANDARD OF WORK</div>
   <div className="vh-principle-main"><h2>Precision is not a style. It is a condition of making progress.</h2><p>A useful technical claim must say what is being claimed, under which assumptions, against which alternatives and on what evidence. A working implementation is not yet a result. A result in a controlled environment is not yet a general capability. We keep those distinctions visible.</p></div>
  </section>
  <section className="vh-work">
   <div className="vh-work-head"><p className="vh-section-label">HOW WE WORK</p><p>Three disciplines shape the work, from the first definition to the public record.</p></div>
   <div className="vh-work-grid">
    <article><span>01 / FORMALISE</span><div className="vh-work-mark vh-mark-a"><i/><i/><i/></div><h3>Make the question precise.</h3><p>Define the objects, variables, assumptions and failure conditions. Where possible, express the question in a form that can be checked or executed.</p></article>
    <article><span>02 / IMPLEMENT</span><div className="vh-work-mark vh-mark-b"><i/><i/><i/><i/></div><h3>Build what the question requires.</h3><p>Turn the model into a working method. Keep the implementation small enough to inspect, with explicit interfaces, limits and reproducible inputs.</p></article>
    <article><span>03 / EVALUATE</span><div className="vh-work-mark vh-mark-c"><i/><i/><i/></div><h3>Let evidence set the boundary.</h3><p>Compare against relevant alternatives, retain negative findings and state what the experiment cannot establish. Independent scrutiny is part of the method.</p></article>
   </div>
  </section>
  <section className="vh-longview">
   <div className="vh-longview-art"><img src="/artwork/research-state-dynamics.svg" alt="A diagram of a changing system state and feedback relationships."/></div>
   <div className="vh-longview-copy"><p className="vh-section-label">LONG-TERM DIRECTION</p><h2>Ambition belongs in the questions. Evidence belongs in the answers.</h2><p>Vishn's long-term objective is to contribute to the scientific and engineering foundations of increasingly capable intelligent systems. That objective is not a claim about present capability, nor a substitute for results. The work advances through explicit questions, implemented mechanisms and evidence that can survive scrutiny.</p><a href="/research">Read the research record <Arrow/></a></div>
  </section>
  <section className="vh-end">
   <p className="vh-section-label">VISHN / PUBLIC WORK</p><h2>Start with the work itself.</h2><p>The research pages contain the programmes, papers, experiment reports, methods and limitations. The systems pages describe applied implementations and their current boundaries.</p>
   <div><a href="/research">Research <Arrow/></a><a href="/product">Systems <Arrow/></a><a href="/policy">Policy <Arrow/></a></div>
  </section>
 </div>;
}
