import { ReferenceArtwork } from './ReferenceArtwork';

type Publication = {
  id: string; type: string; title: string; summary: string; status: string;
  href: string; variant: 'observatory' | 'evidence' | 'correlation' | 'instrument' | 'cosmos' | 'study' | 'timeline' | 'fault' | 'intervention' | 'composition' | 'runtime' | 'kernel' | 'formal' | 'memory';
  category: string; date: string; source?: string;
};

const publications: Publication[] = [
  { id:'EXP-005', type:'FORMAL WORKING PAPER', title:'Decision validity at the boundary of action', summary:'A formal model of the interval between validating an operation and the moment an external system applies it. Defines a validity envelope and conditional-commit propositions; confirmatory interleaving experiments remain pending.', status:'G0 · Formal model · Experiment pending', href:'/research/exp-005', variant:'instrument', category:'AGENCY & CONTROL', date:'30 DEC 2026', source:'https://github.com/Vishn-AI/research/tree/main/exp-005-dve' },
  { id:'EXP-002', type:'SYNTHETIC EXPERIMENT', title:'Evidence-bound decisions under delayed corrections', summary:'A controlled simulation compares latest-arrival, authority-only and evidence-bound decisions when records are corrected after an initial observation.', status:'G1 · 50,000 generated cases · Synthetic results', href:'/research/exp-002', variant:'evidence', category:'EVIDENCE & PROVENANCE', date:'22 DEC 2026', source:'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-002-evidence-bound-decisions' },
  { id:'EXP-003', type:'SEMANTIC COUNTEREXAMPLE STUDY', title:'Bitemporal authority selection', summary:'Six constructed histories examine valid time, transaction time and authority-ranked evidence. A narrow semantic test, not a statistical performance estimate.', status:'G1 · Six constructed histories', href:'/research/exp-003', variant:'timeline', category:'EVIDENCE & PROVENANCE', date:'21 DEC 2026' },
  { id:'EXP-004', type:'SYNTHETIC EXPERIMENT', title:'Correlated evidence and false independence', summary:'A 300,000-case simulation studies how copied reports distort majority voting, comparing flat aggregation with source-group balancing.', status:'G1 · 300,000 generated cases · Synthetic results', href:'/research/exp-004', variant:'correlation', category:'EVIDENCE & PROVENANCE', date:'23 DEC 2026', source:'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-004-correlated-evidence' },
  { id:'EXP-006', type:'INCOMPLETE PILOT · NEGATIVE RESULT', title:'Temporal provenance under operational faults', summary:'An early pilot compares provenance-aware state handling with a bitemporal baseline. It matches two error rates but increases abstention; planned fault types remain unimplemented.', status:'G1 · Incomplete pilot · No advantage established', href:'/research/exp-006', variant:'fault', category:'EVIDENCE & PROVENANCE', date:'24 DEC 2026' },
  { id:'VISHN-R001', type:'BOUNDED SYNTHETIC EVALUATION', title:'Postcondition-verified intervention learning', summary:'A finite control-environment evaluation of learning interventions whose outcomes are checked against explicit postconditions.', status:'G1 · Synthetic evaluation', href:'/research/vishn-r001', variant:'intervention', category:'LEARNING & CONTROL', date:'26 DEC 2026' },
  { id:'COMP-001', type:'BOUNDED EXPERIMENT', title:'Compositional program induction', summary:'A finite symbolic benchmark tests whether hidden primitive transformations can be identified from demonstrations and composed on held-out programs.', status:'G0 · Benchmark implemented · Reproducible CI run required', href:'/research/comp-001', variant:'composition', category:'LEARNING & GENERALISATION', date:'30 DEC 2026', source:'https://github.com/Vishn-AI/research' },
  { id:'GENESIS-001', type:'RESEARCH INFRASTRUCTURE', title:'An evidence-gated runtime for controlled research', summary:'A protocol-driven runtime for paired execution, separated evaluation seeds and retained experiment records. Reproducibility infrastructure does not establish scientific validity.', status:'G1 · Research infrastructure', href:'/research/genesis-001', variant:'runtime', category:'RESEARCH SYSTEMS', date:'24 DEC 2026' },
  { id:'VSK-001', type:'ENGINEERING RESEARCH RECORD', title:'A bounded kernel for objective-bearing task execution', summary:'An execution kernel for explicit objectives, registered capabilities, dependencies, budgets and verification requirements.', status:'Executable prototype · Bounded scope', href:'/research/vsk-001', variant:'kernel', category:'RESEARCH SYSTEMS', date:'24 DEC 2026' },
  { id:'CED-001', type:'FORMAL SYSTEMS NOTE', title:'A finite declarative language for state and transitions', summary:'A technical record of typed entities, state, guarded transitions and invariants in a finite declarative formalism.', status:'Technical record · Scope documented', href:'/research/ced-001', variant:'formal', category:'FORMAL METHODS', date:'24 DEC 2026' },
  { id:'NOTE-002', type:'RESEARCH NOTE', title:'Evidence-gated evolution', summary:'An engineering note on bounded candidate search, holdout evaluation and authorised promotion of candidate policies.', status:'Research note · Implementation boundaries stated', href:'/research/evidence-gated-evolution', variant:'memory', category:'LEARNING & GENERALISATION', date:'30 DEC 2026' },
  { id:'VAI-GIR', type:'RESEARCH PROGRAMME', title:'General intelligence: mechanisms and evaluation', summary:'A research agenda covering representation, reasoning, memory, learning, planning, scientific inquiry and control. It is a programme, not a claim of achieved general intelligence.', status:'Active research agenda · No parity claim', href:'/research/general-intelligence', variant:'cosmos', category:'GENERAL INTELLIGENCE', date:'24 DEC 2026' }
];

function PublicationCard({ paper, featured = false }: { paper: Publication; featured?: boolean }) {
  return <article className={`research-publication-card ${featured ? 'is-featured' : ''}`}>
    <a className="research-publication-visual" href={paper.href} aria-label={paper.title}><ReferenceArtwork variant={paper.variant} showSources={false}/></a>
    <div className="research-publication-content">
      <div className="research-publication-meta"><span>{paper.id}</span><span>{paper.type}</span><span>{paper.date}</span></div>
      <p className="research-publication-category">{paper.category}</p>
      <h3><a href={paper.href}>{paper.title}</a></h3>
      <p className="research-publication-summary">{paper.summary}</p>
      <div className="research-publication-status">{paper.status}</div>
      <div className="research-publication-links"><a href={paper.href}>Read the research <span aria-hidden="true">↗</span></a>{paper.source ? <a href={paper.source} target="_blank" rel="noreferrer">Source and protocol <span aria-hidden="true">↗</span></a> : null}</div>
    </div>
  </article>;
}

export function ResearchPublicationIndex() {
  const featured = publications[0]!;
  const remaining = publications.slice(1);
  return <div className="research-publication-index">
    <PublicationCard paper={featured} featured/>
    <div className="research-publication-grid">{remaining.map(paper => <PublicationCard key={paper.id} paper={paper}/>)}</div>
    <p className="research-index-note">The catalogue distinguishes formal analysis, synthetic experiments, incomplete pilots, engineering records and open research programmes. These evidence classes are not interchangeable. Status is shown with each work; a publication is not, by itself, evidence of a validated capability.</p>
  </div>;
}
