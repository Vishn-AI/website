import { BrandMark } from './components/BrandMark';

const Arrow = () => <span aria-hidden="true" className="ar-arrow">↗</span>;

const releases = [
  { kind: 'RESEARCH', date: 'RESEARCH NOTE · EXP-007', title: 'Memory must know when a fact was true.', copy: 'A study of provenance- and time-constrained retrieval, with explicit validity intervals and access boundaries.', href: '/research', art: 'memory' },
  { kind: 'RESEARCH', date: 'RESEARCH NOTE · COMP-001', title: 'Can small rules compose into larger capabilities?', copy: 'A held-out benchmark for compositional program induction. Results, baselines and limitations are published together.', href: '/research', art: 'composition' },
  { kind: 'APPLIED SYSTEMS', date: 'VISHN OPERATIONS', title: 'Operational exceptions, traced to evidence.', copy: 'A bounded workflow for investigating supplied business records and preparing cases for human review.', href: '/product', art: 'operations' },
];

const questions = [
  ['01', 'How should intelligent systems reason?', 'We investigate structured reasoning, memory, learning and the limits of model-free approaches.'],
  ['02', 'How can systems act reliably?', 'We study coordination, authority, verification and the conditions under which an action should not proceed.'],
  ['03', 'What does progress actually mean?', 'We publish methods, baselines, evaluations and negative results—not capability claims without evidence.'],
];

export function AnthropicStyleHome() {
  return <div className="ar-home">
    <section className="ar-hero">
      <div className="ar-hero-kicker"><span>VISHN / RESEARCH & ENGINEERING</span><span>INDEPENDENT · EVIDENCE-LED</span></div>
      <div className="ar-hero-main">
        <div className="ar-hero-copy">
          <h1>Researching intelligence.<br/><em>Building what follows.</em></h1>
          <p className="ar-hero-lead">We study the foundations of intelligent systems and turn what we learn into working systems for consequential, real-world problems.</p>
          <div className="ar-hero-links"><a className="ar-button" href="/research">Explore our research <Arrow /></a><a className="ar-text-link" href="/company">About Vishn <Arrow /></a></div>
        </div>
        <div className="ar-hero-visual" aria-label="Abstract visualization of connected research systems">
          <div className="ar-visual-label"><span>FIG. 01 / SYSTEMS INQUIRY</span><span>OBSERVE — REASON — VERIFY</span></div>
          <svg viewBox="0 0 680 520" role="img" aria-label="A network of interconnected forms">
            <defs><radialGradient id="ar-glow"><stop offset="0" stopColor="#c18a67" stopOpacity=".35"/><stop offset="1" stopColor="#c18a67" stopOpacity="0"/></radialGradient><filter id="ar-blur"><feGaussianBlur stdDeviation="20"/></filter></defs>
            <circle cx="344" cy="258" r="180" fill="url(#ar-glow)" filter="url(#ar-blur)"/>
            <g fill="none" stroke="#9b5b40" strokeOpacity=".55" strokeWidth="1.1">
              <ellipse cx="340" cy="258" rx="230" ry="100" transform="rotate(-28 340 258)"/><ellipse cx="340" cy="258" rx="230" ry="100" transform="rotate(48 340 258)"/><ellipse cx="340" cy="258" rx="150" ry="215" transform="rotate(12 340 258)"/><circle cx="340" cy="258" r="122" strokeDasharray="3 7"/>
              <path d="M110 180 250 110 420 140 555 235 485 390 310 430 145 345Z"/><path d="m110 180 200 250 245-40L420 140 250 110Z" strokeOpacity=".25"/>
            </g>
            <g fill="#a35f43"><circle cx="110" cy="180" r="5"/><circle cx="250" cy="110" r="4"/><circle cx="420" cy="140" r="5"/><circle cx="555" cy="235" r="4"/><circle cx="485" cy="390" r="5"/><circle cx="310" cy="430" r="4"/><circle cx="145" cy="345" r="4"/></g>
            <circle cx="340" cy="258" r="70" fill="#f8f6f0" stroke="#b99a7e"/><circle cx="340" cy="258" r="54" fill="none" stroke="#a35f43" strokeOpacity=".45"/><path d="M318 258h44M340 236v44" stroke="#a35f43" strokeWidth="1.5"/>
            <g fill="#64594d" fontFamily="monospace" fontSize="10" letterSpacing="1.5"><text x="68" y="160">MEMORY</text><text x="238" y="86">REASONING</text><text x="432" y="118">LEARNING</text><text x="555" y="218">CONTROL</text><text x="490" y="415">EVALUATION</text><text x="276" y="458">VERIFICATION</text></g>
          </svg>
          <div className="ar-visual-caption"><span>INTELLIGENCE AS A SYSTEM</span><span>V / 001</span></div>
        </div>
      </div>
      <div className="ar-hero-bottom"><span>FOUNDATIONS · EXPERIMENTS · APPLIED SYSTEMS</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="ar-feature">
      <div className="ar-feature-head"><span className="ar-eyebrow">THE WORK</span><span className="ar-index">01 — 03</span></div>
      <div className="ar-feature-grid">
        <h2>Intelligence is more than an answer.</h2>
        <div><p>It is the ability to maintain a model of the world, reason from evidence, coordinate specialised work and establish whether an outcome is true.</p><a className="ar-text-link" href="/company">Our approach <Arrow /></a></div>
      </div>
      <div className="ar-pillars"><article><span>01</span><h3>Understand</h3><p>Represent context, state, evidence and uncertainty.</p></article><article><span>02</span><h3>Investigate</h3><p>Form hypotheses, coordinate work and test alternatives.</p></article><article><span>03</span><h3>Verify</h3><p>Check results independently before accepting them.</p></article></div>
    </section>

    <section className="ar-announcements">
      <div className="ar-section-heading"><div><span className="ar-eyebrow">LATEST WORK</span><h2>Research, in the open.</h2></div><a className="ar-text-link" href="/research">View all research <Arrow /></a></div>
      <div className="ar-release-grid">{releases.map((item, i) => <article className="ar-release" key={item.date}>
        <a className={'ar-release-art ar-art-' + item.art} href={item.href} aria-label={item.title}>
          <span className="ar-art-number">0{i + 1}</span>
          {i === 0 ? <div className="ar-memory-graphic"><i/><i/><i/><i/><i/><b/></div> : i === 1 ? <div className="ar-compose-graphic"><i/><i/><i/><i/><i/></div> : <div className="ar-ops-graphic"><i>OBSERVE</i><b>→</b><i>REASON</i><b>→</b><i>VERIFY</i></div>}
          <span className="ar-art-caption">{item.kind} / VISHN</span>
        </a>
        <div className="ar-release-meta"><span>{item.kind}</span><span>{item.date}</span></div>
        <h3><a href={item.href}>{item.title}</a></h3><p>{item.copy}</p><a className="ar-text-link" href={item.href}>Read the work <Arrow /></a>
      </article>)}</div>
    </section>

    <section className="ar-institute">
      <div className="ar-institute-intro"><span className="ar-eyebrow">QUESTIONS WE PURSUE</span><h2>Built around hard questions.</h2><p>Our research is organised around problems that can be stated clearly, investigated rigorously and evaluated in the open.</p><a className="ar-light-link" href="/research">Explore the research programme <Arrow /></a></div>
      <div className="ar-question-list">{questions.map(([n, title, copy]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div><Arrow /></article>)}</div>
    </section>

    <section className="ar-applied">
      <div className="ar-applied-visual"><div className="ar-applied-top"><span>APPLIED SYSTEMS / 001</span><span>BUSINESS OPERATIONS</span></div><div className="ar-operating-loop"><div><small>01</small><b>Observe</b><span>Operational state</span></div><i>→</i><div><small>02</small><b>Investigate</b><span>Source evidence</span></div><i>→</i><div><small>03</small><b>Verify</b><span>Review outcome</span></div></div><div className="ar-applied-bottom"><span>BOUNDED WORKFLOW</span><span>HUMAN AUTHORITY</span></div></div>
      <div className="ar-applied-copy"><span className="ar-eyebrow">APPLIED INTELLIGENCE</span><h2>From research to useful work.</h2><p>Vishn Operations is our applied business-operations system. Its current public workflow investigates supplied records, traces exceptions to evidence and prepares findings for human review.</p><a className="ar-text-link" href="/product">Explore the product <Arrow /></a><small>Public capabilities are bounded and read-only. External actions and autonomous remediation are not enabled.</small></div>
    </section>

    <section className="ar-mission"><span className="ar-eyebrow">OUR PURPOSE</span><h2>Make progress that can be examined.</h2><p>We believe the foundations of intelligent systems deserve patient research, careful engineering and honest evaluation. We publish what works, what does not, and what remains unknown.</p><a className="ar-button ar-button-light" href="/company">About Vishn <Arrow /></a></section>
  </div>;
}
