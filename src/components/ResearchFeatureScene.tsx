import { useState } from 'react';
type SceneVariant = 'validity' | 'evidence' | 'provenance' | 'composition';
const figures: Record<SceneVariant,{src:string;alt:string;caption:string;note:string}> = {
 validity:{src:'/artwork/decision-validity-plate.svg',alt:'A technical figure showing the validation-to-effect interval, the evidence and authority checks bound to a decision, and the conditional commit point.',caption:'FIGURE 1 · VALIDATION AT THE POINT OF EFFECT',note:'This figure describes the formal contract in the paper. Its guarantee depends on an atomic target-side conditional commit. A separate read followed by an unconditional write does not provide that guarantee.'},
 evidence:{src:'/artwork/evidence-revision-plate.svg',alt:'A temporal evidence diagram showing original records, late-arriving corrections and a decision that must be revalidated.',caption:'FIGURE 1 · EVIDENCE HISTORY AND REVISION',note:'The study uses a synthetic generator. The figure explains the tested mechanism; it is not a trace from a production system.'},
 provenance:{src:'/artwork/correlated-evidence-plate.svg',alt:'A source-dependence diagram tracing multiple reports to a common underlying origin.',caption:'FIGURE 1 · DEPENDENT REPORTS AND SHARED ORIGIN',note:'The figure illustrates the source-dependence problem. The reported results are limited to the declared synthetic generator and its assumptions.'},
 composition:{src:'/artwork/comp-001-composition.svg',alt:'A compositional program induction diagram showing primitives combined into a held-out transformation.',caption:'FIGURE · COMPOSITIONAL STRUCTURE',note:'A research figure for a separate compositional-generalisation study.'}
};
export function ResearchFeatureScene({variant='validity'}:{variant?:SceneVariant}) {
 const [open,setOpen]=useState(false),figure=figures[variant];
 return <figure className={`ar-article-image research-feature-scene scene-${variant}`}>
  <img className="rfs-image" src={figure.src} alt={figure.alt} loading="lazy" decoding="async"/>
  <div className="rfs-caption"><span>VISHN RESEARCH FIGURE</span><span>{figure.caption}</span></div>
  <button className="rfs-note-toggle" type="button" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>{open?'Close figure note':'About this figure'} <span aria-hidden="true">↗</span></button>
  {open&&<figcaption className="rfs-note">{figure.note}</figcaption>}
 </figure>;
}
export function ResearchPageDynamics(){return null;}
