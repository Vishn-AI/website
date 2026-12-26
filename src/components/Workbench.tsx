import { useCallback, useState, type ChangeEvent, type DragEvent } from 'react';
import { buildReport, formatMoney, runWorkflow, SAMPLE_CSV, type DraftAction, type RunResult } from '../lib/receivables';

type Tab = 'cases' | 'validation' | 'actions' | 'workers' | 'verification' | 'report' | 'activity';
interface LogEntry { at: string; actor: string; event: string; }

const tabs: { id: Tab; label: string }[] = [
  { id: 'cases', label: 'Intelligence' },
  { id: 'validation', label: 'Validation' },
  { id: 'actions', label: 'Actions' },
  { id: 'workers', label: 'Workers' },
  { id: 'verification', label: 'Verification' },
  { id: 'report', label: 'Report' },
  { id: 'activity', label: 'Activity' },
];

const stamp = () => new Date().toLocaleTimeString('en-GB', { hour12: false });

function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Workbench() {
  const [csv, setCsv] = useState('');
  const [source, setSource] = useState<string | null>(null);
  const [asOf, setAsOf] = useState(() => new Date().toISOString().slice(0, 10));
  const [result, setResult] = useState<RunResult | null>(null);
  const [drafts, setDrafts] = useState<DraftAction[]>([]);
  const [tab, setTab] = useState<Tab>('cases');
  const [log, setLog] = useState<LogEntry[]>([]);
  const [dragging, setDragging] = useState(false);
  const [openCase, setOpenCase] = useState<string | null>(null);

  const record = useCallback((actor: string, event: string) => setLog(l => [{ at: stamp(), actor, event }, ...l]), []);

  function loadText(text: string, name: string) {
    setCsv(text); setSource(name); setResult(null); setDrafts([]);
    record('You', `Loaded ${name} (${text.split(/\r?\n/).filter(Boolean).length - 1} data rows)`);
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    if (file.size > 2_000_000) { record('Intake', `Rejected ${file.name}: larger than 2 MB`); return; }
    file.text().then(t => loadText(t, file.name));
  }

  function run() {
    const r = runWorkflow(csv, asOf);
    setResult(r); setDrafts(r.drafts); setTab('cases'); setOpenCase(null);
    if (r.fatal) record('Intake', `Run failed: ${r.fatal}`);
    else {
      r.workers.forEach(w => record(w.label, `${w.status} — ${w.output}`));
      record('Orchestrator', `Run complete as of ${asOf}`);
    }
  }

  function setDraftStatus(id: string, status: DraftAction['status']) {
    setDrafts(ds => ds.map(d => {
      if (d.id !== id || d.status === status) return d;
      record('You', `${d.id} (${d.caseId}) → ${status}`);
      return { ...d, status };
    }));
  }

  const ok = result && !result.fatal;
  const money = (n: number) => formatMoney(n, result?.totals.currency ?? 'GBP');
  const pending = drafts.filter(d => d.status === 'Pending approval').length;

  return <div className="workbench" id="workbench">
    <div className="wb-head">
      <div>
        <p className="eyebrow">Vishn Operations · Receivables workbench</p>
        <h2>Run the workflow on your own records.</h2>
      </div>
      <p>Analysis runs entirely in your browser. Nothing is uploaded, sent or stored; closing the tab clears the session.</p>
    </div>

    <div className="wb-intake">
      <label
        className={`wb-drop ${dragging ? 'is-drag' : ''}`}
        onDragOver={(e: DragEvent) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e: DragEvent) => { e.preventDefault(); setDragging(false); onFile(e.dataTransfer.files[0]); }}
      >
        <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e: ChangeEvent<HTMLInputElement>) => onFile(e.target.files?.[0])} />
        <span className="meta">Import CSV</span>
        <strong>{source ?? 'Drop a file or choose one'}</strong>
        <small>Required: invoice_id, customer, issue_date, due_date, amount. Optional: amount_paid, currency, contact_email.</small>
      </label>
      <div className="wb-controls">
        <button type="button" className="btn btn-ghost" onClick={() => loadText(SAMPLE_CSV, 'Test data — 11 synthetic invoices')}>Load test data</button>
        <label className="wb-date"><span className="meta">As of</span><input type="date" value={asOf} onChange={e => setAsOf(e.target.value)} /></label>
        <button type="button" className="btn btn-solid" disabled={!csv} onClick={run}>Run analysis</button>
      </div>
    </div>

    {result?.fatal && <p className="wb-error" role="alert">{result.fatal}</p>}

    {ok && <>
      <dl className="wb-metrics">
        <div><dt>Accepted rows</dt><dd>{result.rows.length}</dd></div>
        <div><dt>Outstanding</dt><dd>{money(result.totals.outstanding)}</dd></div>
        <div><dt>Overdue</dt><dd>{money(result.totals.overdue)}</dd></div>
        <div><dt>Cases</dt><dd>{result.cases.length}</dd></div>
        <div><dt>Issues</dt><dd>{result.issues.length}</dd></div>
        <div><dt>Awaiting approval</dt><dd>{pending}</dd></div>
      </dl>

      <div className="wb-tabs" role="tablist" aria-label="Workbench views">
        {tabs.map(t => <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>

      <div className="wb-panel" role="tabpanel">
        {tab === 'cases' && (result.cases.length ? <table className="wb-table">
          <thead><tr><th>Case</th><th>Invoice</th><th>Customer</th><th className="num">Outstanding</th><th className="num">Days</th><th>Priority</th><th>Evidence</th></tr></thead>
          <tbody>{result.cases.map(c => <>
            <tr key={c.id} className={openCase === c.id ? 'is-open' : ''}>
              <td className="mono">{c.id}</td><td className="mono">{c.invoiceId}</td><td>{c.customer}</td>
              <td className="num">{formatMoney(c.outstanding, c.currency)}</td><td className="num">{c.daysOverdue}</td>
              <td><span className={`pill pill-${c.priority.toLowerCase()}`}>{c.priority} · {c.score}</span></td>
              <td><button type="button" className="link-btn" aria-expanded={openCase === c.id} onClick={() => setOpenCase(openCase === c.id ? null : c.id)}>Row {c.row}</button></td>
            </tr>
            {openCase === c.id && <tr key={c.id + '-why'} className="wb-why"><td colSpan={7}>
              <span className="meta">Why this requires attention</span>
              <ul>{c.rationale.map(r => <li key={r}>{r}</li>)}<li>Ageing bucket {c.bucket} days · source CSV row {c.row}</li></ul>
            </td></tr>}
          </>)}</tbody>
        </table> : <p className="wb-empty">No overdue balances as of {result.asOf}.</p>)}

        {tab === 'validation' && (result.issues.length ? <ul className="wb-list">
          {result.issues.map(i => <li key={i.id}><span className={`pill pill-${i.severity}`}>{i.severity}</span><span>{i.message}</span><span className="mono">{i.rows.length ? `row ${i.rows.join(', ')}` : '—'}</span></li>)}
        </ul> : <p className="wb-empty">No validation issues.</p>)}

        {tab === 'actions' && <>
          <p className="wb-note">Every action is a draft. Approval records your decision; it does not send anything. This deployment has no outbound email or accounting connector.</p>
          <ul className="wb-drafts">{drafts.map(d => <li key={d.id}>
            <div className="wb-draft-head"><span className="mono">{d.id} · {d.caseId}</span><span>{d.kind}</span><span className={`pill pill-${d.status === 'Pending approval' ? 'medium' : d.status === 'Rejected' ? 'error' : 'low'}`}>{d.status}</span></div>
            <p className="wb-draft-to"><span className="meta">To</span> {d.recipient}</p>
            <p className="wb-draft-subj">{d.subject}</p>
            <pre>{d.body}</pre>
            <div className="wb-draft-actions">
              {d.status === 'Pending approval'
                ? <><button type="button" className="btn btn-solid" onClick={() => setDraftStatus(d.id, 'Approved — not sent')}>Approve</button><button type="button" className="btn btn-ghost" onClick={() => setDraftStatus(d.id, 'Rejected')}>Reject</button></>
                : <button type="button" className="btn btn-ghost" onClick={() => setDraftStatus(d.id, 'Pending approval')}>Revert to pending</button>}
            </div>
          </li>)}</ul>
        </>}

        {tab === 'workers' && <table className="wb-table">
          <thead><tr><th>Worker</th><th>Responsibility</th><th>Permissions</th><th>Output</th><th>Status</th><th className="num">ms</th></tr></thead>
          <tbody>{result.workers.map(w => <tr key={w.worker}><td>{w.label}</td><td>{w.responsibility}</td><td className="mono">{w.permissions}</td><td>{w.output}</td><td>{w.status}</td><td className="num">{w.durationMs}</td></tr>)}</tbody>
        </table>}

        {tab === 'verification' && <ul className="wb-list">
          {result.checks.map(c => <li key={c.id}><span className={`pill ${c.passed ? 'pill-low' : 'pill-error'}`}>{c.passed ? 'Pass' : 'Fail'}</span><span>{c.label}</span><span className="mono">{c.detail}</span></li>)}
        </ul>}

        {tab === 'report' && <div className="wb-report">
          <pre>{buildReport(result, drafts)}</pre>
          <div className="wb-draft-actions">
            <button type="button" className="btn btn-solid" onClick={() => { download(`receivables-${result.asOf}.md`, buildReport(result, drafts), 'text/markdown'); record('Report', 'Markdown report downloaded'); }}>Download report (.md)</button>
            <button type="button" className="btn btn-ghost" onClick={() => {
              const rows = ['case,invoice_id,customer,outstanding,currency,days_overdue,priority,score,source_row', ...result.cases.map(c => [c.id, c.invoiceId, `"${c.customer.replace(/"/g, '""')}"`, c.outstanding, c.currency, c.daysOverdue, c.priority, c.score, c.row].join(','))];
              download(`cases-${result.asOf}.csv`, rows.join('\n'), 'text/csv'); record('Report', 'Case register downloaded');
            }}>Download cases (.csv)</button>
          </div>
        </div>}

        {tab === 'activity' && <ol className="wb-log">{log.map((l, i) => <li key={i}><span className="mono">{l.at}</span><span>{l.actor}</span><span>{l.event}</span></li>)}</ol>}
      </div>
    </>}
  </div>;
}
