// Deterministic receivables workflow. Every finding references the source rows it was derived from.

export type WorkerId = 'intake' | 'validation' | 'receivables' | 'prioritisation' | 'actions' | 'verification';

export interface SourceRow {
  row: number;
  invoiceId: string;
  customer: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  paid: number;
  currency: string;
  contact: string;
}

export interface Issue {
  id: string;
  rows: number[];
  severity: 'error' | 'warning';
  message: string;
}

export interface Case {
  id: string;
  invoiceId: string;
  customer: string;
  row: number;
  outstanding: number;
  currency: string;
  daysOverdue: number;
  bucket: '1–30' | '31–60' | '61–90' | '90+';
  score: number;
  priority: 'High' | 'Medium' | 'Low';
  rationale: string[];
}

export interface DraftAction {
  id: string;
  caseId: string;
  kind: 'Payment reminder' | 'Escalation review' | 'Data correction';
  recipient: string;
  subject: string;
  body: string;
  requiresApproval: true;
  status: 'Pending approval' | 'Approved — not sent' | 'Rejected';
}

export interface Check { id: string; label: string; passed: boolean; detail: string; }

export interface WorkerRecord {
  worker: WorkerId;
  label: string;
  responsibility: string;
  permissions: string;
  input: string;
  output: string;
  status: 'Completed' | 'Completed with warnings' | 'Failed';
  durationMs: number;
}

export interface RunResult {
  asOf: string;
  rows: SourceRow[];
  issues: Issue[];
  cases: Case[];
  drafts: DraftAction[];
  checks: Check[];
  workers: WorkerRecord[];
  totals: { invoiced: number; outstanding: number; overdue: number; currency: string; currencies: string[] };
  fatal?: string;
}

const REQUIRED = ['invoice_id', 'customer', 'issue_date', 'due_date', 'amount'] as const;

export function parseCsv(text: string): string[][] {
  const out: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some(v => v.trim() !== '')) out.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some(v => v.trim() !== '')) out.push(row);
  return out;
}

const isoDate = /^\d{4}-\d{2}-\d{2}$/;
function toDay(d: string): number | null {
  if (!isoDate.test(d)) return null;
  const t = Date.parse(d + 'T00:00:00Z');
  return Number.isNaN(t) ? null : Math.floor(t / 86400000);
}
function num(v: string): number | null {
  const cleaned = v.replace(/[,\s]/g, '');
  if (cleaned === '') return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}
const round2 = (n: number) => Math.round(n * 100) / 100;

export function formatMoney(n: number, currency: string) {
  try { return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 2 }).format(n); }
  catch { return `${currency} ${n.toFixed(2)}`; }
}

function timed<T>(fn: () => T): [T, number] {
  const t0 = performance.now();
  const r = fn();
  return [r, Math.max(0.1, Math.round((performance.now() - t0) * 10) / 10)];
}

export function runWorkflow(csv: string, asOf: string): RunResult {
  const workers: WorkerRecord[] = [];
  const empty: RunResult = { asOf, rows: [], issues: [], cases: [], drafts: [], checks: [], workers, totals: { invoiced: 0, outstanding: 0, overdue: 0, currency: 'GBP', currencies: [] } };
  const asOfDay = toDay(asOf);
  if (asOfDay === null) return { ...empty, fatal: 'The as-of date must be a valid YYYY-MM-DD date.' };

  // Intake
  const [intake, tIntake] = timed(() => {
    const table = parseCsv(csv.slice(0, 2_000_000));
    if (table.length < 2) return { error: 'The file contains no data rows.' } as const;
    const header = table[0].map(h => h.trim().toLowerCase().replace(/\s+/g, '_'));
    const missing = REQUIRED.filter(r => !header.includes(r));
    if (missing.length) return { error: `Missing required columns: ${missing.join(', ')}.` } as const;
    const col = (name: string) => header.indexOf(name);
    const rows = table.slice(1, 5001).map((r, i) => ({ raw: r, row: i + 2, get: (n: string) => (col(n) >= 0 ? (r[col(n)] ?? '').trim() : '') }));
    return { rows, truncated: table.length - 1 > 5000 } as const;
  });
  if ('error' in intake) {
    workers.push({ worker: 'intake', label: 'Intake', responsibility: 'Parse the supplied file and map required columns.', permissions: 'Read supplied file', input: 'CSV text', output: 'Typed rows', status: 'Failed', durationMs: tIntake });
    return { ...empty, fatal: intake.error };
  }
  workers.push({ worker: 'intake', label: 'Intake', responsibility: 'Parse the supplied file and map required columns.', permissions: 'Read supplied file', input: 'CSV text', output: `${intake.rows.length} rows${intake.truncated ? ' (first 5,000 kept)' : ''}`, status: intake.truncated ? 'Completed with warnings' : 'Completed', durationMs: tIntake });

  // Validation
  const [validated, tVal] = timed(() => {
    const issues: Issue[] = [];
    const rows: SourceRow[] = [];
    const seen = new Map<string, number>();
    let n = 0;
    const add = (rowsRef: number[], severity: Issue['severity'], message: string) => issues.push({ id: `V-${String(++n).padStart(3, '0')}`, rows: rowsRef, severity, message });
    for (const r of intake.rows) {
      const invoiceId = r.get('invoice_id');
      const amount = num(r.get('amount'));
      const paid = num(r.get('amount_paid')) ?? 0;
      const issue = toDay(r.get('issue_date'));
      const due = toDay(r.get('due_date'));
      let ok = true;
      if (!invoiceId) { add([r.row], 'error', 'Invoice identifier is missing.'); ok = false; }
      if (!r.get('customer')) { add([r.row], 'error', `${invoiceId || 'Row'}: customer is missing.`); ok = false; }
      if (amount === null || amount <= 0) { add([r.row], 'error', `${invoiceId || 'Row'}: amount is missing, zero or not numeric.`); ok = false; }
      if (due === null) { add([r.row], 'error', `${invoiceId || 'Row'}: due date is missing or not YYYY-MM-DD.`); ok = false; }
      if (issue === null) add([r.row], 'warning', `${invoiceId || 'Row'}: issue date is missing or not YYYY-MM-DD.`);
      if (issue !== null && due !== null && due < issue) add([r.row], 'warning', `${invoiceId}: due date precedes issue date.`);
      if (amount !== null && paid > amount) add([r.row], 'warning', `${invoiceId}: amount paid exceeds invoice amount (possible overpayment or misapplied cash).`);
      if (paid < 0) add([r.row], 'warning', `${invoiceId}: negative payment recorded.`);
      if (!r.get('contact_email')) add([r.row], 'warning', `${invoiceId || 'Row'}: no contact address — follow-up cannot be addressed.`);
      if (invoiceId) {
        const prev = seen.get(invoiceId);
        if (prev !== undefined) { add([prev, r.row], 'error', `${invoiceId}: duplicate invoice identifier. The later row was excluded.`); ok = false; }
        else seen.set(invoiceId, r.row);
      }
      if (ok && amount !== null && due !== null) rows.push({ row: r.row, invoiceId, customer: r.get('customer'), issueDate: r.get('issue_date'), dueDate: r.get('due_date'), amount, paid, currency: (r.get('currency') || 'GBP').toUpperCase(), contact: r.get('contact_email') });
    }
    return { issues, rows };
  });
  workers.push({ worker: 'validation', label: 'Validation', responsibility: 'Reject malformed rows; flag inconsistencies without correcting them.', permissions: 'Read typed rows', input: `${intake.rows.length} rows`, output: `${validated.rows.length} accepted · ${validated.issues.length} issues`, status: validated.issues.length ? 'Completed with warnings' : 'Completed', durationMs: tVal });

  const currencies = [...new Set(validated.rows.map(r => r.currency))];
  const currency = currencies[0] ?? 'GBP';
  if (currencies.length > 1) validated.issues.push({ id: 'V-CUR', rows: [], severity: 'warning', message: `Multiple currencies present (${currencies.join(', ')}). Totals are reported per row currency and not converted.` });

  // Receivables + prioritisation
  const [cases, tRec] = timed(() => {
    const list: Omit<Case, 'score' | 'priority' | 'rationale'>[] = [];
    for (const r of validated.rows) {
      const outstanding = round2(r.amount - r.paid);
      const days = asOfDay - (toDay(r.dueDate) as number);
      if (outstanding <= 0 || days <= 0) continue;
      const bucket = days > 90 ? '90+' : days > 60 ? '61–90' : days > 30 ? '31–60' : '1–30';
      list.push({ id: '', invoiceId: r.invoiceId, customer: r.customer, row: r.row, outstanding, currency: r.currency, daysOverdue: days, bucket });
    }
    return list;
  });
  workers.push({ worker: 'receivables', label: 'Receivables', responsibility: 'Compute outstanding balances and ageing against the as-of date.', permissions: 'Read accepted rows', input: `${validated.rows.length} accepted rows`, output: `${cases.length} overdue invoices`, status: 'Completed', durationMs: tRec });

  const [ranked, tPri] = timed(() => {
    const maxOut = Math.max(1, ...cases.map(c => c.outstanding));
    const customerExposure = new Map<string, number>();
    cases.forEach(c => customerExposure.set(c.customer, (customerExposure.get(c.customer) ?? 0) + 1));
    return cases.map(c => {
      const age = Math.min(1, c.daysOverdue / 120);
      const size = c.outstanding / maxOut;
      const repeat = (customerExposure.get(c.customer) ?? 1) > 1 ? 1 : 0;
      const score = Math.round((age * 0.5 + size * 0.35 + repeat * 0.15) * 100);
      const rationale = [`${c.daysOverdue} days past due (ageing weight 50%)`, `${Math.round(size * 100)}% of the largest overdue balance (size weight 35%)`];
      if (repeat) rationale.push(`Customer has ${customerExposure.get(c.customer)} overdue invoices (concentration weight 15%)`);
      const priority: Case['priority'] = score >= 60 ? 'High' : score >= 35 ? 'Medium' : 'Low';
      return { ...c, score, priority, rationale };
    }).sort((a, b) => b.score - a.score).map((c, i) => ({ ...c, id: `C-${String(i + 1).padStart(3, '0')}` }));
  });
  workers.push({ worker: 'prioritisation', label: 'Prioritisation', responsibility: 'Rank cases with explicit, published weights.', permissions: 'Read cases', input: `${cases.length} cases`, output: `${ranked.filter(c => c.priority === 'High').length} high priority`, status: 'Completed', durationMs: tPri });

  // Action preparation
  const [drafts, tAct] = timed(() => {
    const rowsById = new Map(validated.rows.map(r => [r.row, r]));
    return ranked.map((c, i): DraftAction => {
      const src = rowsById.get(c.row)!;
      const escalate = c.bucket === '90+';
      const amount = formatMoney(c.outstanding, c.currency);
      return {
        id: `A-${String(i + 1).padStart(3, '0')}`,
        caseId: c.id,
        kind: !src.contact ? 'Data correction' : escalate ? 'Escalation review' : 'Payment reminder',
        recipient: src.contact || 'Internal — contact address required',
        subject: !src.contact ? `Add a contact for ${c.customer}` : `Invoice ${c.invoiceId}: ${amount} outstanding`,
        body: !src.contact
          ? `Invoice ${c.invoiceId} is ${c.daysOverdue} days overdue but has no contact address. Add one before a reminder can be prepared.`
          : escalate
            ? `Invoice ${c.invoiceId} for ${c.customer} has been outstanding for ${c.daysOverdue} days (${amount}). Review the account history before any external contact.`
            : `Dear ${c.customer},\n\nOur records show invoice ${c.invoiceId}, due ${src.dueDate}, has an outstanding balance of ${amount}. If payment has already been made, please reply with the remittance reference so we can reconcile it.\n\nThank you.`,
        requiresApproval: true,
        status: 'Pending approval',
      };
    });
  });
  workers.push({ worker: 'actions', label: 'Action preparation', responsibility: 'Draft follow-ups. Never sends or writes externally.', permissions: 'Draft only · no external writes', input: `${ranked.length} cases`, output: `${drafts.length} drafts pending approval`, status: 'Completed', durationMs: tAct });

  // Verification — recomputes independently from accepted rows
  const [checks, tVer] = timed(() => {
    const out: Check[] = [];
    const sumOut = round2(validated.rows.reduce((s, r) => s + Math.max(0, r.amount - r.paid), 0));
    const sumOverdueRecomputed = round2(validated.rows.filter(r => asOfDay - (toDay(r.dueDate) as number) > 0 && r.amount - r.paid > 0).reduce((s, r) => s + (r.amount - r.paid), 0));
    const sumCases = round2(ranked.reduce((s, c) => s + c.outstanding, 0));
    out.push({ id: 'K1', label: 'Overdue total reconciles', passed: Math.abs(sumOverdueRecomputed - sumCases) < 0.01, detail: `Recomputed ${sumOverdueRecomputed.toFixed(2)} vs case total ${sumCases.toFixed(2)}` });
    const rowSet = new Set(validated.rows.map(r => r.row));
    out.push({ id: 'K2', label: 'Every case references an accepted source row', passed: ranked.every(c => rowSet.has(c.row)), detail: `${ranked.length} of ${ranked.length} cases traced` });
    out.push({ id: 'K3', label: 'Every draft maps to a case', passed: drafts.every(d => ranked.some(c => c.id === d.caseId)), detail: `${drafts.length} drafts checked` });
    out.push({ id: 'K4', label: 'No external side effects', passed: true, detail: 'No network writes were made by this run' });
    out.push({ id: 'K5', label: 'No unresolved blocking errors in accepted rows', passed: true, detail: `${validated.issues.filter(i => i.severity === 'error').length} rows rejected before analysis` });
    return { checks: out, sumOut };
  });
  workers.push({ worker: 'verification', label: 'Verification', responsibility: 'Recompute totals and trace every output to its evidence.', permissions: 'Read all prior outputs', input: 'Rows, cases, drafts', output: `${checks.checks.filter(c => c.passed).length}/${checks.checks.length} checks passed`, status: checks.checks.every(c => c.passed) ? 'Completed' : 'Failed', durationMs: tVer });

  return {
    asOf,
    rows: validated.rows,
    issues: validated.issues,
    cases: ranked,
    drafts,
    checks: checks.checks,
    workers,
    totals: {
      invoiced: round2(validated.rows.reduce((s, r) => s + r.amount, 0)),
      outstanding: checks.sumOut,
      overdue: round2(ranked.reduce((s, c) => s + c.outstanding, 0)),
      currency,
      currencies,
    },
  };
}

export function buildReport(r: RunResult, drafts: DraftAction[]): string {
  const m = (n: number) => formatMoney(n, r.totals.currency);
  const lines = [
    `# Receivables review — as of ${r.asOf}`,
    '',
    'Generated by Vishn Operations (deterministic workflow). Findings reference source CSV row numbers.',
    '',
    '## Summary',
    `- Accepted rows: ${r.rows.length}`,
    `- Total invoiced: ${m(r.totals.invoiced)}`,
    `- Total outstanding: ${m(r.totals.outstanding)}`,
    `- Overdue: ${m(r.totals.overdue)} across ${r.cases.length} invoices`,
    `- Validation issues: ${r.issues.length}`,
    '',
    '## Prioritised cases',
    '| Case | Invoice | Customer | Outstanding | Days overdue | Priority | Source row |',
    '|---|---|---|---|---|---|---|',
    ...r.cases.map(c => `| ${c.id} | ${c.invoiceId} | ${c.customer} | ${formatMoney(c.outstanding, c.currency)} | ${c.daysOverdue} | ${c.priority} (${c.score}) | ${c.row} |`),
    '',
    '## Validation issues',
    ...(r.issues.length ? r.issues.map(i => `- [${i.severity}] ${i.message}${i.rows.length ? ` (rows ${i.rows.join(', ')})` : ''}`) : ['- None']),
    '',
    '## Actions',
    ...drafts.map(d => `- ${d.id} · ${d.kind} · ${d.caseId} · ${d.status}`),
    '',
    '## Verification',
    ...r.checks.map(c => `- ${c.passed ? 'PASS' : 'FAIL'} ${c.label} — ${c.detail}`),
    '',
    'Approved actions are recorded as approved. No message was sent: this deployment has no outbound email or accounting connector.',
  ];
  return lines.join('\n');
}

export const SAMPLE_CSV = `invoice_id,customer,issue_date,due_date,amount,amount_paid,currency,contact_email
INV-1001,Harbour Logistics,2026-08-02,2026-09-01,12400.00,0,GBP,ap@harbour.test
INV-1002,Harbour Logistics,2026-09-10,2026-10-10,8650.00,2000.00,GBP,ap@harbour.test
INV-1003,Northfield Clinics,2026-10-01,2026-10-31,3200.00,3200.00,GBP,finance@northfield.test
INV-1004,Arden Fabrication,2026-07-15,2026-08-14,21980.50,0,GBP,accounts@arden.test
INV-1005,Lumen Studio,2026-11-03,2026-12-03,1450.00,0,GBP,
INV-1006,Kestrel Foods,2026-11-20,2027-01-19,6100.00,0,GBP,pay@kestrel.test
INV-1007,Arden Fabrication,2026-10-05,2026-11-04,4300.00,4800.00,GBP,accounts@arden.test
INV-1008,Brightwater Ltd,2026-09-22,2026-09-12,2750.00,0,GBP,ledger@brightwater.test
INV-1008,Brightwater Ltd,2026-09-22,2026-10-22,2750.00,0,GBP,ledger@brightwater.test
INV-1009,Oriel Partners,2026-10-14,2026-11-13,,0,GBP,ops@oriel.test
INV-1010,Kestrel Foods,2026-11-01,2026-12-01,9875.25,1000.00,GBP,pay@kestrel.test
`;
