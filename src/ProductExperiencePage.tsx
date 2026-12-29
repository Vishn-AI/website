import React from 'react';

const Arrow = () => <span aria-hidden="true">↗</span>;

export function ProductExperiencePage() {
  return <div className="product-experience">
    <section className="px-hero">
      <div className="px-hero-copy">
        <p className="px-eyebrow">A PRODUCT BY VISHN</p>
        <h1>Work that moves from question to outcome.</h1>
        <p className="px-deck">An operational workspace for thinking through complex work, examining evidence and producing useful outputs.</p>
        <p className="px-description">Bring a question and its working context together. Investigate records, develop a plan, create a document and keep the work traceable. The current public release is deliberately bounded: it supports evaluation workflows and does not claim unattended control of a business.</p>
        <div className="px-actions"><a className="px-primary" href="#workspace">Open the workspace <Arrow /></a><a className="px-secondary" href="#how-it-works">How it works <Arrow /></a></div>
      </div>
      <div className="px-hero-art" aria-label="Abstract layered paper and fine-line operational diagram">
        <div className="px-art-sheet px-art-sheet-a"></div><div className="px-art-sheet px-art-sheet-b"></div>
        <svg viewBox="0 0 620 520" role="img" aria-label="A connected sequence of operational steps">
          <g fill="none" stroke="#4e5148" strokeWidth="1.2">
            <path d="M80 262 C155 262 155 140 240 140 S325 262 405 262 S485 382 550 382" />
            <path d="M80 262 C155 262 155 382 240 382 S325 262 405 262" strokeDasharray="4 7" opacity=".48"/>
            <circle cx="80" cy="262" r="22" fill="#f5f2eb"/><circle cx="240" cy="140" r="22" fill="#f5f2eb"/><circle cx="405" cy="262" r="22" fill="#f5f2eb"/><circle cx="550" cy="382" r="22" fill="#f5f2eb"/>
            <path d="M80 252v20m-10-10h20M240 130v20m-10-10h20M405 252v20m-10-10h20M550 372v20m-10-10h20" />
            <path d="M50 80H570M50 440H570" stroke="#8c887d" opacity=".45" strokeDasharray="2 8"/>
          </g>
          <g fill="#514e45" fontFamily="monospace" fontSize="10" letterSpacing="1.5"><text x="80" y="310" textAnchor="middle">QUESTION</text><text x="240" y="98" textAnchor="middle">EVIDENCE</text><text x="405" y="310" textAnchor="middle">DECISION</text><text x="550" y="430" textAnchor="middle">OUTPUT</text></g>
          <g fill="#8b563e"><circle cx="80" cy="262" r="4"/><circle cx="240" cy="140" r="4"/><circle cx="405" cy="262" r="4"/><circle cx="550" cy="382" r="4"/></g>
        </svg>
        <span className="px-art-caption">A WORKING MODEL / NOT A CLAIM OF AUTONOMY</span>
      </div>
    </section>

    <section className="px-principles" id="how-it-works">
      <div className="px-section-label"><span>THE WORKFLOW</span><span>01 — 04</span></div>
      <div className="px-principle-grid">
        <article><span>01 / CONTEXT</span><h2>Start with the real question.</h2><p>Bring the task, relevant records and constraints into a shared working context. Keep the scope visible.</p></article>
        <article><span>02 / INVESTIGATION</span><h2>Follow the evidence.</h2><p>Compare information, identify gaps and distinguish supported findings from assumptions that still need review.</p></article>
        <article><span>03 / CREATION</span><h2>Make something useful.</h2><p>Turn the investigation into a report, structured data or a draft document that can be inspected and revised.</p></article>
        <article><span>04 / REVIEW</span><h2>Keep the work accountable.</h2><p>Track status, blockers and recorded activity. Human review remains part of the current public workflow.</p></article>
      </div>
    </section>

    <section className="px-workspace" id="workspace">
      <div className="px-workspace-heading"><div><p className="px-eyebrow">THE PRODUCT</p><h2>A workspace, not a product tour.</h2></div><p>Use the live public evaluation below. It is a working application, not a simulated interface.</p></div>
      <div className="px-live-frame">
        <div className="px-frame-bar"><span><i></i> PUBLIC EVALUATION</span><span>BOUNDED WORKFLOWS</span><a href="https://vidh.pages.dev/" target="_blank" rel="noreferrer">Open in a new tab <Arrow/></a></div>
        <iframe title="Vishn product public evaluation workspace" src="https://vidh.pages.dev/" loading="lazy" allow="clipboard-read; clipboard-write; downloads" referrerPolicy="strict-origin-when-cross-origin"/>
      </div>
      <p className="px-caption">The embedded application may open in a separate tab if browser privacy settings prevent embedding.</p>
    </section>

    <section className="px-boundaries">
      <div><p className="px-eyebrow">CURRENT SCOPE</p><h2>Specific about what it can do. Clear about what it cannot.</h2></div>
      <div><p>The public release is an evaluation environment for defined workflows. It is not yet a production business operator, and it does not connect to private company systems or take external business actions.</p><p>Use synthetic records only. Do not submit customer, employee, banking or confidential company information. Outputs are decision support and require human review.</p></div>
    </section>
  </div>;
}
