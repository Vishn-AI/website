import { useMemo, useState } from 'react';
import { OperationalMap } from './components/OperationalMap';
import { ResearchEvidenceFigure } from './components/ResearchEvidenceFigure';
import { MarkField } from './components/MarkField';
import { ScrollStory } from './components/ScrollStory';
import { Statement, Ticker } from './components/Statement';
import { AreaList } from './components/AreaList';
import { Workbench } from './components/Workbench';
import { Link } from './router';
import { studies, type StudyStatus } from './data/research';

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;
const Label = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;

const principles: [string, string][] = [
  ['Evidence before assertion', 'Every result keeps its assumptions, source and limitations attached. A number without its conditions is not reported.'],
  ['Methods before claims', 'Research is judged by how the problem is defined, which baselines were chosen and how the experiment was run.'],
  ['Verification after execution', 'A successful call is not completion. The postcondition is checked before work is recorded as done.'],
  ['Negative findings stay visible', 'Failed and inconclusive results remain part of the public record, alongside the ones that worked.'],
];

const questions = [
  'What does a system know, and since when?',
  'When is a conclusion strong enough to act on?',
  'How should specialised workers divide a task?',
  'What changes when the evidence is correlated?',
  'How would we know if it worked?',
  'Can a correction leave the history intact?',
];

function StudyStatusPill({ status }: { status: StudyStatus }) {
  const tone = status === 'Executed' ? 'low' : status === 'Semantic study' ? 'medium' : 'error';
  return <span className={`pill pill-${tone}`}>{status}</span>;
}

export function HomePage() {
  return <>
    <section className="hero on-dark" aria-labelledby="hero-title">
      <MarkField />
      <div className="wrap hero-inner">
        <p className="eyebrow hero-eyebrow reveal">Vishn — independent research</p>
        <h1 id="hero-title" className="hero-title">
          <span className="line"><span>Intelligence,</span></span>
          <span className="line"><span>held to <em>evidence.</em></span></span>
        </h1>
        <p className="hero-deck reveal">Vishn studies how intelligent systems represent, reason, remember and act — and builds them so that each of those steps can be tested, measured and questioned.</p>
        <div className="hero-actions reveal">
          <Link className="btn btn-light" to="/research">Read our research <Arrow /></Link>
          <Link className="btn btn-outline-light" to="/product">See Vishn Operations</Link>
        </div>
      </div>
      <p className="hero-scroll meta" aria-hidden="true">Scroll</p>
    </section>

    <Ticker items={questions} />

    <Statement label="Our view" text="Fluency is not understanding. A system that reasons should be able to show what it knew, how it decided, and whether it was right. Our work is to build systems that can." />

    <section className="section wrap" aria-labelledby="areas-title">
      <div className="section-head reveal">
        <Label>Research areas</Label>
        <h2 id="areas-title">Four questions we return to.</h2>
        <p>Each area is a line of enquiry, not a finished capability. We publish what has been tested and say plainly what has not.</p>
      </div>
      <AreaList />
    </section>

    <ScrollStory />

    <section className="section wrap" aria-labelledby="findings-title">
      <div className="section-head reveal">
        <Label>Recent findings</Label>
        <h2 id="findings-title">Results, reported with their limits.</h2>
        <Link className="text-link" to="/research#library">Open the experiment library <Arrow /></Link>
      </div>
      <div className="findings">
        {studies.map((s, i) => <article key={s.id} className="finding reveal" style={{ transitionDelay: `${i * 80}ms` }}>
          <div className="finding-top"><span className="mono">{s.id}</span><StudyStatusPill status={s.status} /></div>
          <h3>{s.title}</h3>
          <p>{s.result}</p>
          <p className="finding-limit"><span className="meta">Limit</span> {s.limit}</p>
        </article>)}
      </div>
    </section>

    <section className="product-band on-dark" aria-labelledby="ops-title">
      <div className="wrap product-band-grid">
        <div className="reveal">
          <Label>Applied system</Label>
          <h2 id="ops-title">Vishn Operations</h2>
          <p>Vishn Operations is the applied system for business operations. It turns raw records into prioritised cases, draft actions and a verified report — and never acts without a person approving it.</p>
          <div className="hero-actions">
            <Link className="btn btn-light" to="/product#workbench">Run the receivables workbench <Arrow /></Link>
            <Link className="btn btn-outline-light" to="/product">How it works</Link>
          </div>
        </div>
        <ol className="pipeline reveal" aria-label="Workflow stages">
          {['Import records', 'Validate', 'Compute receivables', 'Prioritise cases', 'Draft actions', 'Verify', 'Report'].map((s, i) => <li key={s} style={{ animationDelay: `${i * 0.45}s` }}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{s}</li>)}
        </ol>
      </div>
    </section>

    <section className="section wrap" aria-labelledby="principles-title">
      <div className="section-head reveal"><Label>Principles</Label><h2 id="principles-title">How we hold ourselves to account.</h2></div>
      <div className="principles">{principles.map(([t, d], i) => <article key={t} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>

    <Closing />
  </>;
}

function Closing() {
  return <section className="closing">
    <div className="wrap closing-inner reveal">
      <h2>Bring a question worth testing.</h2>
      <p>We welcome technical scrutiny, replication attempts and bounded evaluations of the applied system.</p>
      <div className="hero-actions"><Link className="btn btn-solid" to="/contact">Get in touch <Arrow /></Link><Link className="btn btn-ghost" to="/research">Our research</Link></div>
    </div>
  </section>;
}

export function ProductPage() {
  return <>
    <section className="subhero wrap">
      <Label>Vishn Operations</Label>
      <h1 className="reveal">Operational decisions, with the evidence attached.</h1>
      <p className="subhero-deck reveal">Vishn Operations is the applied system for business operations. Specialised workers with narrow permissions validate records, compute what is owed, rank what needs attention and draft the next step — then an independent check recomputes the result before anything is reported.</p>
      <div className="hero-actions reveal"><a className="btn btn-solid" href="#workbench">Open the workbench <Arrow /></a><a className="btn btn-ghost" href="#limits">Current limits</a></div>
    </section>
    <OperationalMap />
    <section className="section wrap"><Workbench /></section>
    <section className="section wrap" id="limits" aria-labelledby="limits-title">
      <div className="section-head reveal"><Label>Current limits</Label><h2 id="limits-title">What this deployment does not do.</h2></div>
      <div className="principles">
        {[['No outbound actions', 'There is no email, bank or accounting connector. Approval records a decision; it does not send.'],
          ['No persistence', 'Records stay in the browser tab. Closing it clears the session. Download the report to keep it.'],
          ['Deterministic only', 'Totals, ageing and priority are calculated by explicit rules. No language model estimates a financial figure.'],
          ['Not for confidential data', 'Use synthetic or explicitly approved non-confidential records until a reviewed deployment exists.']].map(([t, d]) => <article key={t} className="reveal"><h3>{t}</h3><p>{d}</p></article>)}
      </div>
    </section>
  </>;
}

export function ResearchPage() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'All' | StudyStatus>('All');
  const [open, setOpen] = useState<string | null>(studies[0].id);
  const filtered = useMemo(() => studies.filter(s =>
    (status === 'All' || s.status === status) &&
    `${s.id} ${s.title} ${s.area} ${s.question}`.toLowerCase().includes(query.trim().toLowerCase())), [query, status]);

  return <>
    <section className="subhero wrap">
      <Label>Research</Label>
      <h1 className="reveal">The work is the method.</h1>
      <p className="subhero-deck reveal">We study representation, reasoning, coordination and evaluation in intelligent systems. Every experiment is published with its protocol, its baseline and the conditions under which the result holds.</p>
    </section>
    <section className="section wrap"><AreaList /></section>
    <ResearchEvidenceFigure />
    <section className="section wrap" id="library" aria-labelledby="library-title">
      <div className="section-head reveal"><Label>Experiment library</Label><h2 id="library-title">Every record, including the incomplete ones.</h2></div>
      <div className="library-controls">
        <label className="search"><span className="sr-only">Search experiments</span><input type="search" placeholder="Search by title, area or question" value={query} onChange={e => setQuery(e.target.value)} /></label>
        <div className="chips" role="group" aria-label="Filter by status">
          {(['All', 'Executed', 'Semantic study', 'Incomplete pilot'] as const).map(s => <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)}>{s}</button>)}
        </div>
      </div>
      <ul className="library">
        {filtered.map(s => <li key={s.id} className={open === s.id ? 'is-open' : ''}>
          <button type="button" aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)}>
            <span className="mono">{s.id}</span><span className="library-title">{s.title}</span><span className="library-area">{s.area}</span><StudyStatusPill status={s.status} />
          </button>
          {open === s.id && <dl className="library-body">
            <div><dt>Question</dt><dd>{s.question}</dd></div>
            <div><dt>Method</dt><dd>{s.method}</dd></div>
            <div><dt>Result</dt><dd>{s.result}</dd></div>
            <div><dt>Limitation</dt><dd>{s.limit}</dd></div>
          </dl>}
        </li>)}
        {!filtered.length && <li className="wb-empty">No experiments match that search.</li>}
      </ul>
    </section>
    <Closing />
  </>;
}

export function CompanyPage() {
  return <>
    <section className="subhero wrap">
      <Label>Company</Label>
      <h1 className="reveal">Independent by method. Open to scrutiny.</h1>
      <p className="subhero-deck reveal">Vishn is a research and engineering company focused on intelligent systems. Its work combines formal investigation, implementation and empirical evaluation.</p>
    </section>
    <section className="section wrap company-grid">
      <figure className="company-figure reveal"><img src="/images/area-coordination.png" alt="A precision instrument with interlocking gears on linen, illustrating careful coordination." /></figure>
      <div className="reveal">
        <Label>Position</Label>
        <h2>Build what can be examined.</h2>
        <p>We do not treat scale, fluency or a product demonstration as proof of intelligence. We ask what mechanisms are present, what they can do, where they fail, and whether the result survives independent testing.</p>
        <p>The ambition is substantial. The public claims stay deliberately modest until the evidence changes.</p>
      </div>
    </section>
    <section className="section wrap" id="principles">
      <div className="section-head reveal"><Label>Working principles</Label><h2>What we will and will not say.</h2></div>
      <div className="principles">{principles.map(([t, d]) => <article key={t} className="reveal"><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>
    <Closing />
  </>;
}

export function ContactPage() {
  return <>
    <section className="subhero wrap">
      <Label>Contact</Label>
      <h1 className="reveal">Bring a question worth testing.</h1>
      <p className="subhero-deck reveal">Technical scrutiny, research discussion and bounded product evaluations are welcome. Use the public repositories to open a specific issue or propose an evaluation.</p>
    </section>
    <section className="section wrap contact-grid">
      <article className="reveal"><Label>Research</Label><h2>Challenge a method or result.</h2><p>Open a focused issue with the question, protocol and evidence needed for review.</p><a className="btn btn-solid" href="https://github.com/Vishn-AI/VishnAI/issues" target="_blank" rel="noopener noreferrer">Research discussions <Arrow /></a></article>
      <article className="reveal"><Label>Product evaluation</Label><h2>Start with a bounded workflow.</h2><p>Run the receivables workbench on synthetic or explicitly approved non-confidential records and inspect the evidence-linked output. It is not ready for confidential production records or automated actions.</p><div className="hero-actions"><Link className="btn btn-solid" to="/product#workbench">Open the workbench <Arrow /></Link><a className="btn btn-ghost" href="https://github.com/Vishn-AI/sesha/issues" target="_blank" rel="noopener noreferrer">Pilot discussion</a></div><p className="finding-limit">Do not post personal details, customer records, credentials or commercially sensitive information in public issues.</p></article>
    </section>
  </>;
}

export function NotFoundPage() {
  return <section className="subhero wrap"><Label>404</Label><h1>This page does not exist.</h1><Link className="btn btn-solid" to="/">Return home <Arrow /></Link></section>;
}
