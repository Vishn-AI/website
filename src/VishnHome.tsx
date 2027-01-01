import { ReferenceArtwork } from './ReferenceArtwork';

const studies = [
  {
    code: 'WORKING PAPER 01',
    area: 'AGENCY & CONTROL',
    title: 'Decision validity at the boundary of action',
    summary: 'A formal account of the gap between checking an operation and the moment it takes effect. It separates validation, conditional commit, duplicate suppression and postcondition verification.',
    status: 'Formal model · Confirmatory experiment pending',
    href: '/research/exp-005',
    image: '/artwork/exp-005-validity-boundary.svg',
    alt: 'A schematic of an operation passing from validation through a conditional effect boundary to independent verification.'
  },
  {
    code: 'RESEARCH REPORT 02',
    area: 'EVIDENCE & PROVENANCE',
    title: 'Evidence-bound decisions under delayed correction',
    summary: 'A controlled synthetic study of decisions whose supporting records can be revised, superseded or received late. The report makes the authority assumptions explicit.',
    status: 'Synthetic mechanism experiment · Scope limited',
    href: '/research/exp-002',
    image: '/artwork/exp-002-evidence-bound.svg',
    alt: 'A layered evidence record with provenance and revision relationships.'
  },
  {
    code: 'RESEARCH NOTE 03',
    area: 'LEARNING & GENERALISATION',
    title: 'Compositional program induction',
    summary: 'A finite symbolic benchmark for identifying hidden primitive transformations and composing them on held-out programs. The benchmark is implemented; a reproducible result is not yet claimed.',
    status: 'Benchmark implemented · Evaluation pending',
    href: '/research/comp-001',
    image: '/artwork/comp-001-composition.svg',
    alt: 'A diagram showing primitive transformations combined into a new program.'
  }
];

const questions = [
  ['01', 'Representation', 'What structure must a system preserve to build useful models rather than merely match surface patterns?'],
  ['02', 'Evidence and memory', 'How should information retain its origin, time, authority and uncertainty as the world changes?'],
  ['03', 'Learning and transfer', 'When does experience become a reusable procedure that survives unfamiliar inputs and compositions?'],
  ['04', 'Agency and control', 'What must remain true when a decision crosses into an external effect—and how can the result be verified?']
];

const cycle = [
  ['Observe', 'Record state and preserve provenance.'],
  ['Interpret', 'Resolve context and uncertainty.'],
  ['Hypothesise', 'Make competing explanations explicit.'],
  ['Test', 'Design a falsifiable experiment.'],
  ['Verify', 'Check the result independently.'],
  ['Revise', 'Retain failures and update the account.']
];

function MotionStudy() {
  return <div className="vishn-motion-study" role="img" aria-label="Six-second abstract motion study: a measured field resolves into connected geometric structures.">
    <div className="motion-study-top"><span>VISHN / FIELD STUDY 001</span><span>REPRESENTATION IN MOTION</span></div>
    <svg viewBox="0 0 720 520" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="fieldGlow"><stop offset="0" stopColor="#c9a77a" stopOpacity=".42"/><stop offset="1" stopColor="#c9a77a" stopOpacity="0"/></radialGradient>
        <linearGradient id="fieldLine" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#9d6849"/><stop offset="1" stopColor="#6d786e"/></linearGradient>
      </defs>
      <rect width="720" height="520" fill="#eee6d8"/>
      <circle cx="360" cy="258" r="206" fill="url(#fieldGlow)"/>
      <g className="motion-orbit motion-orbit-a" fill="none" stroke="#89745e" strokeWidth="1">
        <ellipse cx="360" cy="258" rx="250" ry="92"/>
        <ellipse cx="360" cy="258" rx="250" ry="92" transform="rotate(60 360 258)"/>
        <ellipse cx="360" cy="258" rx="250" ry="92" transform="rotate(120 360 258)"/>
      </g>
      <g className="motion-orbit motion-orbit-b" fill="none" stroke="#b18b64" strokeWidth="1.2">
        <circle cx="360" cy="258" r="150" strokeDasharray="2 9"/>
        <circle cx="360" cy="258" r="104" strokeDasharray="1 7"/>
      </g>
      <g fill="none" stroke="url(#fieldLine)" strokeWidth="1.5">
        <path className="motion-link motion-link-1" d="M150 150 L360 258 L558 139"/>
        <path className="motion-link motion-link-2" d="M178 372 L360 258 L545 378"/>
        <path className="motion-link motion-link-3" d="M150 150 L178 372 L545 378 L558 139 Z"/>
        <path className="motion-link motion-link-4" d="M150 150 L545 378 M558 139 L178 372"/>
      </g>
      <g className="motion-nodes">
        <circle cx="360" cy="258" r="31" fill="#a56a43"/>
        <circle cx="360" cy="258" r="12" fill="#f8f3e8"/>
        <circle cx="150" cy="150" r="9" fill="#6c5039"/>
        <circle cx="558" cy="139" r="9" fill="#6c5039"/>
        <circle cx="178" cy="372" r="9" fill="#6c5039"/>
        <circle cx="545" cy="378" r="9" fill="#6c5039"/>
      </g>
      <g fill="#6c5039" fontFamily="monospace" fontSize="10" letterSpacing="2">
        <text x="112" y="126">OBSERVATION</text>
        <text x="535" y="112">STRUCTURE</text>
        <text x="108" y="403">EVIDENCE</text>
        <text x="523" y="409">INFERENCE</text>
        <text x="382" y="250">STATE</text>
      </g>
      <path className="motion-sweep" d="M110 258 H610" fill="none" stroke="#b59452" strokeWidth="1.2"/>
    </svg>
    <div className="motion-study-bottom"><span>AN ORIGINAL SIX-SECOND SVG MOTION STUDY</span><span>ILLUSTRATIVE · NOT EXPERIMENTAL DATA</span></div>
  </div>;
}

export function VishnHome() {
  return <main className="vishn-home">
    <section className="vishn-home-hero">
      <div className="vishn-home-kicker"><span>INDEPENDENT RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div>
      <div className="vishn-home-hero-grid">
        <div className="vishn-home-copy">
          <p className="vishn-eyebrow">THE MECHANISMS OF INTELLIGENCE</p>
          <h1>Intelligence is not one capability. It is a system of mechanisms.</h1>
          <p className="vishn-home-deck">We study how intelligent systems represent the world, learn from evidence, reason across problems and act in changing environments.</p>
          <p className="vishn-home-detail">Vishn is an independent research and engineering effort. We move between mathematical models, executable systems and experiments designed to make both progress and failure inspectable.</p>
          <div className="vishn-home-actions">
            <a className="vishn-button-primary" href="/research">Explore the research <span aria-hidden="true">↗</span></a>
            <a className="vishn-text-link" href="/company">About Vishn</a>
          </div>
        </div>
        <MotionStudy />
      </div>
      <div className="vishn-home-footline"><span>RESEARCH BEFORE CLAIMS</span><span>FORMALISM · EXPERIMENT · REPRODUCIBILITY</span><span>EST. 2026</span></div>
    </section>

    <section className="vishn-thesis-band">
      <div className="vishn-section-label">THE CENTRAL QUESTION</div>
      <div className="vishn-thesis-content">
        <h2>What makes an intelligent system dependable beyond the moment it produces an answer?</h2>
        <p>It must preserve the right information, recognise what it does not know, learn procedures that transfer, and remain accountable when reasoning becomes action. These are connected problems. We investigate them as such.</p>
      </div>
    </section>

    <section className="vishn-research-section" id="research">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">SELECTED RESEARCH</p><h2>Three questions. Three sustained investigations.</h2></div>
        <p>The public programme is deliberately narrow. Each paper has a defined question and an explicit evidence status. We will add work when it is ready to withstand scrutiny.</p>
      </div>
      <div className="vishn-study-list">
        {studies.map((study, index) => <article className="vishn-study-card" key={study.code}>
          <a className="vishn-study-image" href={study.href}><img src={study.image} alt={study.alt}/><span>0{index + 1}</span></a>
          <div className="vishn-study-meta"><span>{study.code}</span><span>{study.area}</span></div>
          <div className="vishn-study-copy"><h3><a href={study.href}>{study.title}</a></h3><p>{study.summary}</p><div className="vishn-study-status">{study.status}</div><a className="vishn-study-read" href={study.href}>Read the paper <span aria-hidden="true">↗</span></a></div>
        </article>)}
      </div>
      <div className="vishn-research-all"><a href="/research">View the research programme <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="vishn-questions-section">
      <div className="vishn-section-heading">
        <div><p className="vishn-eyebrow">AREAS OF INVESTIGATION</p><h2>Separate mechanisms. Interdependent questions.</h2></div>
        <p>Progress in one area can expose a limitation in another. A representation that cannot preserve provenance is not enough for evidence-sensitive reasoning; a learned procedure that cannot be verified is not enough for reliable action.</p>
      </div>
      <div className="vishn-question-grid">
        {questions.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
    </section>

    <section className="vishn-method-section">
      <div className="vishn-method-heading"><p className="vishn-eyebrow">HOW WE WORK</p><h2>A research cycle with no hidden step between idea and evidence.</h2></div>
      <div className="vishn-cycle-list">
        {cycle.map(([name, detail], index) => <article key={name}><span>0{index + 1}</span><h3>{name}</h3><p>{detail}</p></article>)}
      </div>
      <p className="vishn-method-note">A result is only as strong as its assumptions, protocol, comparison and replication. A design is not an experiment. An experiment is not a general capability claim.</p>
    </section>

    <section className="vishn-integrity-band">
      <div><p className="vishn-eyebrow">A STANDARD OF EVIDENCE</p><h2>We will not describe a capability as achieved because its architecture has been written down.</h2></div>
      <div><p>We distinguish formal arguments, implemented systems, synthetic evaluations, external evaluations and independent replications. Negative results remain part of the record. Uncertainty is reported rather than edited out.</p><a href="/policy">Read the research standard <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="vishn-closing">
      <p className="vishn-eyebrow">VISHN / RESEARCH</p>
      <h2>Begin with the question. Follow the evidence.</h2>
      <a href="/research">Enter the research programme <span aria-hidden="true">↗</span></a>
    </section>
  </main>;
}
