import { ResearchPublicationIndex } from './ResearchPublicationIndex';
const Arrow=()=> <span aria-hidden="true">↗</span>;
const Label=({children}:{children:string})=><p className="v2-eyebrow">{children}</p>;
export function ResearchPage(){return <div className="v2-page v2-research-page">
 <header className="v2-research-hero v2-wrap">
  <div className="v2-kicker"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENT SYSTEMS</span></div>
  <div className="v2-research-hero-grid">
   <div><Label>RESEARCH AT VISHN</Label><h1>The foundations of intelligence remain open questions.</h1><p className="v2-deck">We investigate how artificial systems represent the world, acquire and revise knowledge, reason under uncertainty and act within constraints.</p><p className="v2-research-intro-copy">The programme is early. Its purpose is to turn difficult questions into formal models, executable methods and evaluations whose assumptions and limitations can be examined.</p></div>
   <figure className="v2-research-hero-art"><img src="https://digital.sciencehistory.org/downloads/deriv/jc0ejbh/download_medium" alt="An eighteenth-century astronomical plate showing an armillary sphere, lunar craters and celestial diagrams."/><figcaption><span>ASTRONOMIE · 1767</span><a href="https://digital.sciencehistory.org/works/a444cea" target="_blank" rel="noreferrer">Science History Institute · Public Domain</a></figcaption></figure>
  </div>
 </header>
 <section className="v2-wrap v2-research-areas">
  <div className="v2-section-heading"><div><Label>AREAS OF INQUIRY</Label><h2>Connected problems. Distinct questions.</h2></div><p>These are research areas, not claims of completed capability or separate organisational teams.</p></div>
  <div className="v2-research-area-grid">
   {[
    ['01','Representation and abstraction','How can internal representations preserve the structure needed for inference, composition and transfer?'],
    ['02','Learning and adaptation','When does a system acquire a reusable method rather than repeat a successful response?'],
    ['03','Memory and temporal state','How should knowledge retain provenance, validity, correction and uncertainty as the world changes?'],
    ['04','Reasoning, planning and control','How can decisions remain justified by current evidence, constraints and observed outcomes?'],
    ['05','Safety and governability','How can authority, corrigibility and safe stopping be built into the system rather than added at the boundary?'],
    ['06','Scientific method and evaluation','What makes an experiment reproducible, a comparison meaningful and a claim independently checkable?']
   ].map(([n,title,description])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}
  </div>
 </section>
 <section className="v2-wrap v2-publications" id="publications">
  <div className="v2-section-heading"><div><Label>PUBLICATIONS &amp; TECHNICAL RECORDS</Label><h2>The research record.</h2></div><p>Programmes, working papers, experiments and engineering notes. Each record identifies its method, evidence status and limitations.</p></div>
  <ResearchPublicationIndex/>
 </section>
 <section className="v2-thesis v2-evidence-band" id="evaluation"><div className="v2-wrap v2-two-col"><div><Label>EVIDENCE STANDARD</Label><h2>What each stage can establish.</h2></div><div className="v2-prose"><p><strong>Specification.</strong> A defined question, explicit assumptions and a falsifiable protocol.</p><p><strong>Implementation.</strong> Executable code, tests and instructions sufficient to inspect the method.</p><p><strong>Evaluation.</strong> Relevant baselines, repeated trials, uncertainty and analysis of failure.</p><p><strong>Replication.</strong> An independent rerun or implementation, with discrepancies reported.</p><p>A software test can establish that code follows a specified path. It cannot, by itself, establish that the specification captures intelligence or that the method generalises beyond the tested conditions.</p></div></div></section>
 </div>}
export function CompanyPage(){return <ResearchPage/>}
export function ContactPage(){return <section className="v2-wrap v2-subhero"><h1>Contact Vishn</h1><p className="v2-deck">For research correspondence and general enquiries.</p><a href="mailto:dhairytopia@gmail.com">dhairytopia@gmail.com <Arrow/></a></section>}
export function NotFoundPage(){return <section className="v2-wrap v2-subhero"><Label>404 / NOT FOUND</Label><h1>This page is not here.</h1><p className="v2-deck">The address may have changed. Return to the homepage.</p><a href="/">Vishn home <Arrow/></a></section>}
