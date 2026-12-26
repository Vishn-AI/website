import { useState } from 'react';

const stages = [
  { title: 'Sources', detail: 'The current deployment accepts public website pages and user-supplied CSV or JSON records. It preserves fetch failures and incomplete records instead of filling gaps with guesses.' },
  { title: 'Business context', detail: 'The context worker extracts business facts from supplied records and fetched page text. Each non-null claim must retain a source reference; unknown fields remain unknown.' },
  { title: 'Specialist analysis', detail: 'Ten registered roles cover context, research, finance, revenue, commitments, risk, planning, execution, verification and reporting. Their permissions are narrow and their inputs and outputs are declared.' },
  { title: 'Independent checks', detail: 'The verification worker recomputes totals against normalized source rows, checks source references and confirms that the run produced zero external side effects.' },
  { title: 'Outputs', detail: 'The system produces summaries, briefings, findings and editable drafts. Drafts remain pending human approval; no bank, accounting or email write is enabled.' },
];

export function OperationalMap() {
  const [active, setActive] = useState(0);
  return <section className="operation-map wrap" aria-labelledby="operation-map-title">
    <div className="operation-map-heading">
      <p className="eyebrow">VISHN OPERATIONS / DEPLOYED SYSTEM</p>
      <h2 id="operation-map-title">A traceable path from records to decisions.</h2>
      <p>Current public deployment · ten registered specialist roles · read-only analysis and draft outputs.</p>
    </div>
    <div className="operation-map-graphic" role="img" aria-label="Architecture diagram: source records flow into Vishn Operations orchestration, then specialist analysis, independent verification and reports or drafts.">
      <svg viewBox="0 0 1120 250" aria-hidden="true">
        <defs><marker id="op-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="currentColor" strokeWidth="1"/></marker></defs>
        <g className="op-lines" fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd="url(#op-arrow)">
          <path d="M190 124 H270"/><path d="M410 124 H490"/><path d="M650 124 H730"/><path d="M890 124 H970"/>
          <path d="M560 72 V38 H350 V72"/><path d="M810 176 V210 H560 V176"/>
        </g>
        <g className="op-nodes">
          <rect x="20" y="76" width="170" height="96" rx="2"/><text x="105" y="113" textAnchor="middle">SOURCE RECORDS</text><text x="105" y="137" textAnchor="middle" className="op-sub">Web · CSV · JSON</text>
          <rect x="270" y="76" width="140" height="96" rx="2"/><text x="340" y="113" textAnchor="middle">VISHN OPERATIONS</text><text x="340" y="137" textAnchor="middle" className="op-sub">Orchestration</text>
          <rect x="490" y="76" width="160" height="96" rx="2"/><text x="570" y="113" textAnchor="middle">SPECIALISTS</text><text x="570" y="137" textAnchor="middle" className="op-sub">10 registered roles</text>
          <rect x="730" y="76" width="160" height="96" rx="2"/><text x="810" y="113" textAnchor="middle">VERIFICATION</text><text x="810" y="137" textAnchor="middle" className="op-sub">Recompute · check</text>
          <rect x="970" y="76" width="130" height="96" rx="2"/><text x="1035" y="113" textAnchor="middle">OUTPUT</text><text x="1035" y="137" textAnchor="middle" className="op-sub">Reports · drafts</text>
          <text x="455" y="27" textAnchor="middle" className="op-caption">VISHN OPERATIONS / CONTROLLED ORCHESTRATION</text>
          <text x="685" y="237" textAnchor="middle" className="op-caption">HUMAN REVIEW BEFORE EXTERNAL ACTION</text>
        </g>
      </svg>
    </div>
    <div className="operation-map-tabs" role="tablist" aria-label="Operational stages">
      {stages.map((stage, index) => <button key={stage.title} type="button" role="tab" aria-selected={active === index} className={active === index ? 'is-active' : ''} onClick={() => setActive(index)}>{String(index + 1).padStart(2, '0')} {stage.title}</button>)}
    </div>
    <div className="operation-map-detail" role="tabpanel">
      <span className="operation-map-index">{String(active + 1).padStart(2, '0')} / {stages[active].title.toUpperCase()}</span>
      <p>{stages[active].detail}</p>
    </div>
  </section>;
}
