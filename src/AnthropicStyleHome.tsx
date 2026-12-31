const Arrow=()=> <span aria-hidden="true">↗</span>;
const Label=({children}:{children:string})=><p className="v2-eyebrow">{children}</p>;
export function AnthropicStyleHome(){
 return <div className="anth-home">
  <section className="ah-home-hero">
   <div className="ah-home-kicker"><span>VISHN</span><span>INDEPENDENT RESEARCH · MATHEMATICS · COMPUTATION</span></div>
   <div className="ah-home-hero-grid">
    <div className="ah-home-copy">
     <Label>THE FOUNDATIONS OF INTELLIGENCE</Label>
     <h1>Intelligence is more than what a system knows.</h1>
     <p className="ah-home-deck">We study how intelligent systems reason, act, and establish whether their work has achieved its intended result.</p>
     <p className="ah-home-body">Our research examines the reliability of systems operating beyond a single response: how they represent evidence, preserve context, coordinate actions and recover when the world changes.</p>
     <div className="ah-home-actions"><a href="/research">Explore our research <Arrow/></a><a href="/company">About Vishn <Arrow/></a></div>
    </div>
    <figure className="ah-home-art">
     <img src="/artwork/research-hero-collage.svg" alt="A bespoke research collage of architectural engraving, source relationships and mathematical constructions."/>
     <figcaption><span>VISHN / RESEARCH PLATE 01</span><span>TIME · EVIDENCE · STRUCTURE</span></figcaption>
    </figure>
   </div>
  </section>
  <section className="ah-home-purpose">
   <div><Label>THE QUESTION</Label><h2>What makes an intelligent action justified?</h2></div>
   <div><p>A system can produce a plausible answer, call a tool successfully and still fail to establish that the intended outcome occurred. The gap between a claim, the evidence behind it and the state it changes is a central problem in reliable intelligence.</p><p>We approach that problem through formal models, controlled experiments and working implementations. We distinguish what has been proved under assumptions, what has been measured in simulation and what remains untested.</p><a className="ah-text-link" href="/research">Read the research record <Arrow/></a></div>
  </section>
  <section className="ah-home-research">
   <div className="ah-section-heading"><div><Label>SELECTED RESEARCH</Label><h2>Three questions. One connected problem.</h2></div><a href="/research">Explore all three papers <Arrow/></a></div>
   <div className="ah-home-research-grid">
    <a href="/research/exp-005"><img src="/artwork/exp-005-validity-boundary.svg" alt="The validation-to-effect interval, represented as an architectural and temporal study."/><span>FORMAL WORKING PAPER · EXP-005</span><h3>Decision validity at the boundary of action</h3><p>What can an agent guarantee when evidence and authority may change before an external effect?</p><b>Read the paper <Arrow/></b></a>
    <a href="/research/exp-002"><img src="/artwork/exp-002-evidence-bound.svg" alt="A study of evidence records, corrections and operational decisions."/><span>EXPERIMENTAL REPORT · EXP-002</span><h3>Evidence-bound decisions under delayed corrections</h3><p>How should a decision change when the evidence that justified it is corrected later?</p><b>Read the study <Arrow/></b></a>
    <a href="/research/exp-004"><img src="/artwork/exp-004-correlated-evidence.svg" alt="A source record branching into copied reports and independent observations."/><span>EXPERIMENTAL REPORT · EXP-004</span><h3>Correlated evidence and false independence</h3><p>When do repeated reports add information—and when do they merely repeat one source?</p><b>Read the study <Arrow/></b></a>
   </div>
  </section>
  <section className="ah-home-standards">
   <div><Label>THE STANDARD</Label><h2>Ambition belongs in the questions. Evidence belongs in the answers.</h2></div>
   <div><p>We do not describe a prototype as a validated capability or a synthetic result as a production outcome. Each publication states its assumptions, evidence class, limitations and reproduction path.</p><p>Our goal is not to publish more titles. It is to make each contribution precise enough to be examined, challenged and improved.</p><a className="ah-text-link" href="/policy">Read our research and engineering policy <Arrow/></a></div>
  </section>
 </div>;
}