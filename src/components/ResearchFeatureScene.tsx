import { useState } from 'react';
type SceneVariant = 'validity' | 'evidence' | 'provenance' | 'composition';
const figures: Record<SceneVariant,{src:string;alt:string;caption:string;note:string}> = {
 validity:{src:'/artwork/study-boundary.svg',alt:'An editorial still life of an architectural stone arch and a brass instrument.',caption:'EDITORIAL IMAGE · STRUCTURE AND CONTROL',note:'Illustrative artwork only. The formal contract and its assumptions are defined in the paper text.'},
 evidence:{src:'/artwork/study-evidence.svg',alt:'An editorial composition of translucent vellum sheets and quiet ceramic forms.',caption:'EDITORIAL IMAGE · EVIDENCE AND CHANGE',note:'Illustrative artwork only. The study uses a declared synthetic generator, not production traces.'},
 provenance:{src:'/artwork/study-sources.svg',alt:'An editorial composition of branching brass lines and connected stone forms.',caption:'EDITORIAL IMAGE · RELATIONSHIPS AND ORIGIN',note:'Illustrative artwork only. The reported results are limited to the declared synthetic generator and its assumptions.'},
 composition:{src:'/artwork/study-sources.svg',alt:'An abstract editorial composition of connected forms and branching lines.',caption:'EDITORIAL IMAGE · COMPOSITION',note:'Illustrative artwork only. See the paper for the benchmark and its limits.'}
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
