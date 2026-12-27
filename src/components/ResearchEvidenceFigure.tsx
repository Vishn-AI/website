import { useState } from 'react';

const records = [
  {
    id: 'EXP-002',
    title: 'Evidence-bound operational decisions',
    unit: 'Percent of 50,000 synthetic cases',
    scale: 100,
    rows: [
      { label: 'Correct decisions', value: 81.428, shown: '81.428%' },
      { label: 'False authorisation', value: 0, shown: '0.000%' },
      { label: 'False blocking', value: 18.572, shown: '18.572%' },
      { label: 'Execution rate', value: 31.588, shown: '31.588%' },
    ],
    caveat: '50 deterministic seeds × 1,000 cases. The zero false-authorisation result follows from the simulator assumptions; it is not a real-world safety guarantee. Conservative blocking reduces throughput.',
  },
  {
    id: 'EXP-003',
    title: 'Bitemporal authority selection',
    unit: 'Correct projections across six constructed histories',
    scale: 6,
    rows: [
      { label: 'Latest arrival', value: 5, shown: '5 / 6' },
      { label: 'Authority-only', value: 4, shown: '4 / 6' },
      { label: 'Bitemporal authority', value: 6, shown: '6 / 6' },
    ],
    caveat: 'Six semantic counterexamples, not a statistical performance estimate. Bitemporal databases are established prior art; this is not a novelty claim.',
  },
  {
    id: 'EXP-004',
    title: 'Correlated evidence and false independence',
    unit: 'Accuracy in a synthetic evidence generator',
    scale: 100,
    rows: [
      { label: 'Flat majority · ρ = 0.0', value: 97.168, shown: '97.168%' },
      { label: 'Group-balanced · ρ = 0.0', value: 92.273, shown: '92.273%' },
      { label: 'Flat majority · ρ = 1.0', value: 77.912, shown: '77.912%' },
      { label: 'Group-balanced · ρ = 1.0', value: 87.602, shown: '87.602%' },
    ],
    caveat: '100 seeds × 1,000 cases at each copying probability. Provenance grouping helps under strong copying but discards useful information when reports are independent.',
  },
  {
    id: 'VISHN-R001',
    title: 'Verified intervention-based self-correction',
    unit: 'Recovery across 9,000 synthetic episodes',
    scale: 100,
    rows: [
      { label: 'Fixed one-shot baseline', value: 14.31, shown: '14.31%' },
      { label: 'Random one-shot baseline', value: 33.74, shown: '33.74%' },
      { label: 'Verified correction', value: 100, shown: '100.00%' },
    ],
    caveat: '30 deterministic seeds × 300 episodes. Mean interventions: 1.0124. Stationary, noiseless, three-symptom simulator; no held-out generator, independent replication or real-world validation. The result is limited to this simulator.',
  },
  {
    id: 'EXP-006',
    title: 'Temporal provenance under operational faults',
    unit: 'Rates in an incomplete pilot',
    scale: 15,
    rows: [
      { label: 'Invalid action · provenance-aware', value: 4.6, shown: '4.60%' },
      { label: 'Invalid action · bitemporal baseline', value: 4.6, shown: '4.60%' },
      { label: 'False completion · provenance-aware', value: 2.45, shown: '2.45%' },
      { label: 'False completion · bitemporal baseline', value: 2.45, shown: '2.45%' },
      { label: 'Abstention · provenance-aware', value: 14.95, shown: '14.95%' },
      { label: 'Abstention · bitemporal baseline', value: 0, shown: '0.00%' },
    ],
    caveat: 'G1 pilot only. The provenance-aware method matched the baseline on two error rates but abstained on more cases. It underperformed once abstention is counted; six planned fault types remain unimplemented.',
  },
];

export function ResearchEvidenceFigure() {
  const [active, setActive] = useState(0);
  const record = records[active];
  return <section className="research-figure wrap" aria-labelledby="research-figure-title">
    <div className="research-figure-head">
      <div><p className="eyebrow">RESEARCH / OBSERVED RESULTS</p><h2 id="research-figure-title">Numbers with their conditions attached.</h2></div>
      <p>Interactive view of selected published experiments. Each result remains tied to its protocol and limitations.</p>
    </div>
    <div className="research-figure-tabs" role="tablist" aria-label="Select an experiment">
      {records.map((item, index) => <button key={item.id} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.id}</button>)}
    </div>
    <figure className="research-chart" aria-label={record.title}>
      <div className="research-chart-title"><span>{record.id}</span><h3>{record.title}</h3><small>{record.unit}</small></div>
      <div className="research-chart-rows">
        {record.rows.map(row => <div className="research-chart-row" key={row.label}>
          <span className="research-chart-label">{row.label}</span>
          <span className="research-chart-track"><span className="research-chart-bar" style={{ width: Math.max(0, Math.min(100, row.value / record.scale * 100)) + '%' }} /></span>
          <strong>{row.shown}</strong>
        </div>)}
      </div>
      <figcaption>{record.caveat}</figcaption>
    </figure>
  </section>;
}
