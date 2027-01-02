import { useState } from 'react';

type SceneVariant = 'validity' | 'evidence' | 'provenance' | 'composition';
const figures: Record<SceneVariant,{src:string;alt:string;caption:string;note:string}> = {
  validity:{src:'/artwork/decision-validity-timeline.svg',alt:'A classical architectural composition with a central threshold and intersecting paths.',caption:'THE VALIDATION-TO-EFFECT BOUNDARY',note:'The illustration represents the distinction between approving an operation and establishing that its preconditions still hold when it takes effect.'},
  evidence:{src:'/artwork/evidence-correction-timeline.svg',alt:'An archival composition of overlapping paper records, annotations and a continuous line.',caption:'TEMPORAL EVIDENCE AND REVISION',note:'Records can arrive at different times and describe different periods. A valid decision must preserve both the content and the temporal context of its evidence.'},
  provenance:{src:'/artwork/correlated-source-map.svg',alt:'Several archival records connected by a branching provenance structure.',caption:'SOURCE LINEAGE AND DEPENDENCE',note:'Multiple reports do not constitute independent corroboration when they descend from the same upstream observation.'},
  composition:{src:'/artwork/editorial-representation.svg',alt:'A brass and glass geometric instrument with nested circular structures.',caption:'REPRESENTATION AND COMPOSITION',note:'The instrument represents how simple relations can be preserved and recombined into more complex structures.'}
};

export function ResearchFeatureScene({variant='validity'}:{variant?:SceneVariant}) {
  const [open,setOpen]=useState(false);
  const figure=figures[variant];
  return <figure className={`ar-article-image research-feature-scene scene-${variant}`}>
    <img className="rfs-image" src={figure.src} alt={figure.alt}/>
    <div className="rfs-caption"><span>VISHN / RESEARCH FIGURE</span><span>{figure.caption}</span></div>
    <button className="rfs-note-toggle" type="button" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>{open?'Close figure note':'Read the figure note'} <span aria-hidden="true">↗</span></button>
    {open&&<figcaption className="rfs-note">{figure.note}</figcaption>}
  </figure>;
}

export function ResearchPageDynamics() {
  return null;
}
