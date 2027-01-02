import { useEffect } from 'react';

const papers = [
  {
    category: 'FORMAL ANALYSIS',
    title: 'The validation-to-effect gap in delegated action',
    summary: 'A formal account of the conditions that must remain valid between approval and execution.',
    date: '30 DECEMBER 2026',
    href: '/research/decision-validity',
    image: '/editorial/research-decision-validity.svg',
    alt: 'A study of changing states and the conditions that connect them.'
  },
  {
    category: 'CONTROLLED SIMULATION',
    title: 'Evidence-bound decisions under delayed correction',
    summary: 'A controlled study of decisions made from records that may later be revised.',
    date: '24 DECEMBER 2026',
    href: '/research/evidence-bound-decisions',
    image: '/editorial/research-evidence-revision.svg',
    alt: 'A visual study of evidence records changing over time.'
  },
  {
    category: 'SYNTHETIC STUDY',
    title: 'When many reports are only one source',
    summary: 'An examination of shared origins and the false confidence of repeated information.',
    date: '23 DECEMBER 2026',
    href: '/research/correlated-evidence',
    image: '/editorial/research-source-dependence.svg',
    alt: 'Several reports traced to one underlying source.'
  }
];

const questions = [
  ['01', 'Representation and reasoning', 'How can a system form useful models, preserve important relationships and reason beyond the examples it has seen?'],
  ['02', 'Memory and evidence', 'How should information retain its origin, timing, authority and uncertainty as a system learns and makes decisions?'],
  ['03', 'Learning and generalisation', 'How can a system turn experience into reusable methods and demonstrate that those methods transfer to unfamiliar problems?'],
  ['04', 'Agency and control', 'How can a system plan and carry out work while keeping its actions within scope and checking the resulting state?']
];

function Arrow() {
  return <svg className="vh-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function WaveArtwork() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>('.vh-wave-stage');
    if (!stage) return;
    let frame = 0;
    const update = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = stage.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
        stage.style.setProperty('--wave-lift', (progress * 76).toFixed(1) + 'px');
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      stage.style.removeProperty('--wave-lift');
    };
  }, []);

  return <figure className="vh-wave-stage">
    <div className="vh-wave-image">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/1/15/The_Great_Wave_off_Kanagawa.png"
        alt="Katsushika Hokusai's Great Wave off Kanagawa, with Mount Fuji beyond the breaking sea."
        fetchPriority="high"
        decoding="async"
      />
    </div>
    <figcaption>
      <span>KATSUSHIKA HOKUSAI</span>
      <span><a href="https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.png" target="_blank" rel="noreferrer">The Great Wave off Kanagawa · c. 1831</a></span>
    </figcaption>
  </figure>;
}

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-opening">
      <div className="vh-home-opening-copy">
        <p className="vh-home-eyebrow">VISHN <span>—</span> RESEARCH AND ENGINEERING</p>
        <h1>Research and engineering for intelligent systems.</h1>
        <p>Vishn is an independent research initiative working across mathematics, computation and the design of intelligent systems. Our programme spans representation, reasoning, memory, learning and action.</p>
        <div className="vh-home-actions">
          <a className="vh-home-primary" href="/research">Explore the research <Arrow/></a>
          <a className="vh-home-secondary" href="/company">About Vishn <Arrow/></a>
        </div>
      </div>
    </header>

    <WaveArtwork/>

    <section className="vh-home-institute">
      <div className="vh-home-section-label">
        <p className="vh-home-label">THE RESEARCH PROGRAMME</p>
        <span>01 — 04</span>
      </div>
      <div className="vh-home-institute-copy">
        <h2>Intelligence brings several disciplines into one field of study.</h2>
        <p>It draws on mathematics, computer science, cognitive science and the study of complex systems. Vishn works at the points where these fields meet: how information becomes a model, how a model supports a decision, how experience changes a method, and how a system can act on what it has learned.</p>
      </div>
    </section>

    <section className="vh-home-questions">
      <div className="vh-home-section-heading">
        <div>
          <p className="vh-home-label">AREAS OF STUDY</p>
          <h2>Four connected lines of inquiry.</h2>
        </div>
        <p>Each line addresses a different part of the same problem: building systems that can form, revise and use knowledge.</p>
      </div>
      <div className="vh-home-question-list">
        {questions.map(([number, title, copy]) => <article key={number}>
          <span>{number}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>)}
      </div>
      <a className="vh-home-text-link" href="/research">Read about the research programme <Arrow/></a>
    </section>

    <section className="vh-home-publications">
      <div className="vh-home-section-heading">
        <div>
          <p className="vh-home-label">SELECTED RESEARCH</p>
          <h2>Work in progress, published in detail.</h2>
        </div>
        <p>The current public record examines decision validity, changing evidence and source dependence. The papers include their methods, results and scope.</p>
      </div>
      <div className="vh-home-paper-grid">
        {papers.map((paper, index) => <article className="vh-home-paper" key={paper.href}>
          <a className="vh-home-paper-image" href={paper.href}>
            <img src={paper.image} alt={paper.alt} loading="lazy" decoding="async"/>
          </a>
          <div className="vh-home-paper-meta"><span>0{index + 1} / {paper.category}</span><time>{paper.date}</time></div>
          <h3><a href={paper.href}>{paper.title}</a></h3>
          <p>{paper.summary}</p>
          <a className="vh-home-paper-link" href={paper.href}>Read the paper <Arrow/></a>
        </article>)}
      </div>
      <a className="vh-home-text-link" href="/research">View all research <Arrow/></a>
    </section>

    <section className="vh-home-systems">
      <div className="vh-home-systems-art">
        <img src="/editorial/clouds.svg" alt="A quiet study of layered clouds and changing light." loading="lazy" decoding="async"/>
      </div>
      <div className="vh-home-systems-copy">
        <p className="vh-home-label">ENGINEERING</p>
        <h2>From mathematical ideas to working systems.</h2>
        <p>Alongside theoretical work, Vishn develops software for structured reasoning, persistent state, controlled execution and research evaluation. The systems record describes the architecture, implemented mechanisms and current boundaries of that work.</p>
        <a className="vh-home-text-link" href="/systems">Explore the systems <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-principles">
      <div>
        <p className="vh-home-label">RESEARCH PRINCIPLES</p>
        <h2>Precision in the question. Care in the method.</h2>
      </div>
      <div>
        <p>We draw a clear line between a mathematical proposal, a working implementation and an evaluated result. Research notes identify their assumptions and methods; technical records make the engineering available for inspection.</p>
        <a className="vh-home-text-link" href="/policy">Read the principles that guide our work <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-closing">
      <p className="vh-home-label">VISHN</p>
      <h2>A long-term research programme, built one question at a time.</h2>
      <a className="vh-home-text-link" href="/contact">Contact Vishn <Arrow/></a>
    </section>
  </div>;
}
