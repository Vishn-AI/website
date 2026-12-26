import { BrandMark } from './components/BrandMark';

const Arrow = () => <span className="v-arrow" aria-hidden="true">↗</span>;

const updates = [
  {
    category: 'RESEARCH · EXPERIMENT 004',
    date: 'EVIDENCE & REASONING',
    title: 'When evidence is correlated, a majority can be wrong.',
    body: 'A synthetic evaluation of provenance-aware evidence grouping, including the conditions where it helps and where it loses useful information.',
    href: '/research',
    action: 'Read the evaluation',
  },
  {
    category: 'RESEARCH · EXPERIMENT 006',
    date: 'TEMPORAL PROVENANCE',
    title: 'A more cautious system is not always a better system.',
    body: 'An incomplete pilot matched baseline error rates but abstained more often. The result is reported as an underperformance, not a success.',
    href: '/research',
    action: 'Inspect the result',
  },
  {
    category: 'ENGINEERING · VISHN OPERATIONS',
    date: 'APPLIED SYSTEMS',
    title: 'Turning financial exceptions into reviewable evidence.',
    body: 'A bounded workflow for reconciling supplied records, identifying unresolved deductions and preparing a source-linked case file.',
    href: '/product',
    action: 'Explore the system',
  },
];

export function AnthropicStyleHome() {
  return (
    <div className="reference-home">
      <section className="rh-hero">
        <div className="rh-hero-copy">
          <p className="rh-kicker"><span className="rh-kicker-dot" /> INDEPENDENT RESEARCH & ENGINEERING</p>
          <h1>Intelligence should understand the work, not just the words.</h1>
          <p className="rh-lede">Vishn researches and builds intelligent systems that can represent real-world context, reason from evidence, coordinate specialised work and verify what they do.</p>
          <div className="rh-actions">
            <a className="rh-button rh-button-dark" href="/research">Explore our research <Arrow /></a>
            <a className="rh-text-link" href="/product">Discover Vishn Operations <Arrow /></a>
          </div>
        </div>
        <div className="rh-hero-art" aria-label="Illustrative view of a system coordinating evidence and operational work">
          <div className="rh-art-top"><span>VISHN / SYSTEMS STUDY 001</span><span>ILLUSTRATIVE VIEW</span></div>
          <div className="rh-orbit rh-orbit-one" />
          <div className="rh-orbit rh-orbit-two" />
          <div className="rh-core"><BrandMark size={46} withWordmark={false} /><span>VISHN</span><small>INTELLIGENCE SYSTEM</small></div>
          <div className="rh-node rh-node-a"><i /> CONTEXT <b>01</b></div>
          <div className="rh-node rh-node-b"><i /> EVIDENCE <b>02</b></div>
          <div className="rh-node rh-node-c"><i /> REASONING <b>03</b></div>
          <div className="rh-node rh-node-d"><i /> VERIFICATION <b>04</b></div>
          <div className="rh-art-bottom"><span>OBSERVE → REASON → COORDINATE → VERIFY</span><span>V/001</span></div>
        </div>
      </section>

      <section className="rh-feature">
        <div className="rh-feature-copy">
          <p className="rh-kicker">THE WORK / APPLIED INTELLIGENCE</p>
          <h2>From fragmented business records to decisions grounded in evidence.</h2>
          <p>Vishn Operations applies our systems research to business processes. Its current public evaluation focuses on financial exceptions: reconciling supplied records, tracing discrepancies and preparing findings for human review.</p>
          <a className="rh-text-link" href="/product">Explore Vishn Operations <Arrow /></a>
        </div>
        <div className="rh-feature-visual">
          <div className="rh-window">
            <div className="rh-window-bar"><span className="rh-window-brand">V/SHN <i>OPERATIONS</i></span><span className="rh-window-state"><i /> REVIEW READY</span></div>
            <div className="rh-window-title"><small>CASE REVIEW / FRT-0248</small><h3>Freight invoice<br/>reconciliation</h3></div>
            <div className="rh-metric"><span>UNRECONCILED BALANCE</span><strong>₹18,420</strong><em>Illustrative case · synthetic figures</em></div>
            <div className="rh-progress"><span style={{width:'76%'}} /></div>
            <div className="rh-window-rows">
              <div><span>Invoice amount</span><b>₹84,600</b><small>Source record</small></div>
              <div><span>Payment matched</span><b>₹66,180</b><small>Reconciled</small></div>
              <div><span>Deduction</span><b>₹18,420</b><small>Evidence unresolved</small></div>
            </div>
            <div className="rh-window-foot"><span>3 RECORDS REVIEWED</span><span>NO EXTERNAL ACTION TAKEN</span></div>
          </div>
          <div className="rh-visual-caption">A bounded, read-only workflow. Not a live customer account.</div>
        </div>
      </section>

      <section className="rh-updates">
        <div className="rh-section-head">
          <div><p className="rh-kicker">LATEST FROM VISHN</p><h2>Research, made inspectable.</h2></div>
          <a className="rh-text-link" href="/research">All research <Arrow /></a>
        </div>
        <div className="rh-update-grid">
          {updates.map((item, index) => (
            <article className="rh-update-card" key={item.category}>
              <div className="rh-card-art" data-index={index}>
                <span className="rh-card-index">0{index + 1}</span>
                {index === 0 ? <div className="rh-art-circles"><i /><i /><i /><b /></div> : index === 1 ? <div className="rh-art-lines"><i /><i /><i /><i /><i /></div> : <div className="rh-art-ledger"><span /><span /><span /><span /></div>}
                <span className="rh-card-art-label">{index === 0 ? 'PROVENANCE' : index === 1 ? 'UNCERTAINTY' : 'OPERATIONS'}</span>
              </div>
              <div className="rh-card-meta"><span>{item.category}</span><span>{item.date}</span></div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a href={item.href}>{item.action} <Arrow /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="rh-principles">
        <div className="rh-principles-intro">
          <p className="rh-kicker">HOW WE WORK</p>
          <h2>Claims are earned.<br/>Evidence comes first.</h2>
          <p>We publish what was tested, what happened and what the experiment cannot establish. A working implementation is a beginning, not proof of a general capability.</p>
          <a className="rh-text-link" href="/company">About our approach <Arrow /></a>
        </div>
        <div className="rh-principle-list">
          <article><span>01</span><div><h3>Build from first principles</h3><p>Define the problem, state the assumptions and make the mechanism explicit.</p></div><b>↗</b></article>
          <article><span>02</span><div><h3>Test against real alternatives</h3><p>Use baselines, counterexamples and repeatable evaluation rather than persuasive demos.</p></div><b>↗</b></article>
          <article><span>03</span><div><h3>Keep the limits visible</h3><p>Report failures, uncertainty and untested conditions alongside every result.</p></div><b>↗</b></article>
        </div>
      </section>

      <section className="rh-bottom-cta">
        <div><p className="rh-kicker">VISHN / OPEN WORK</p><h2>Follow the research.<br/>Examine the systems.</h2></div>
        <div className="rh-bottom-links">
          <a href="/research"><span>Research & experiments</span><Arrow /></a>
          <a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer"><span>Open-source implementation</span><Arrow /></a>
          <a href="/contact"><span>Contact Vishn</span><Arrow /></a>
        </div>
      </section>
    </div>
  );
}
