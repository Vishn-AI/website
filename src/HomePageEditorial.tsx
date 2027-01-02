const archivalStudies = [
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Euclid_Lueneburg_ms_13r.jpg?width=1400',
    alt: 'A medieval manuscript page of Euclid’s Elements, with geometric constructions and handwritten notes.',
    label: 'EUCLID / ELEMENTS',
    note: 'Lüneburg manuscript, thirteenth century'
  },
  {
    src: 'https://iiif.qdl.qa/iiif/images/81055/vdc_100022599883.0x000001/Add%20MS%2023387_0107.jp2/full/%2C1200/0/default.jpg',
    alt: 'A page from a historical Arabic commentary on Euclid, with geometric diagrams.',
    label: 'GEOMETRIC COMMENTARY',
    note: 'Qatar Digital Library'
  },
  {
    src: 'https://old.maa.org/sites/default/files/images/upload_library/46/Swetz_2012_Math_Treasures/British-Library/download-MS1.png',
    alt: 'A medieval manuscript page containing written mathematical arguments and geometric diagrams.',
    label: 'PRACTICA GEOMETRIAE',
    note: 'British Library manuscript'
  }
];

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-hero">
      <p className="vh-home-eyebrow">VISHN / INDEPENDENT RESEARCH</p>
      <h1 className="vh-home-truth">Intelligent systems are built on ideas we can examine.</h1>
      <p className="vh-home-introduction">Intelligence is often judged by what a system produces. We study the structures beneath those results: how a system represents the world, reasons from evidence, learns reusable methods and acts under changing conditions.</p>
      <p className="vh-home-introduction vh-home-institution">Vishn is an independent research initiative developing the mathematical and computational foundations of intelligent systems.</p>
    </header>

    <figure className="vh-home-image" aria-label="Historical mathematical manuscripts">
      <div className="vh-home-image-grid">
        {archivalStudies.map((item) => <figure className="vh-home-image-panel" key={item.label}>
          <img src={item.src} alt={item.alt} loading="eager" decoding="async" />
          <figcaption><span>{item.label}</span><span>{item.note}</span></figcaption>
        </figure>)}
      </div>
      <p className="vh-home-image-credit">HISTORICAL MATHEMATICAL SOURCES · VISUAL REFERENCES, NOT VISHN RESEARCH RESULTS</p>
    </figure>

    <section className="vh-home-statement">
      <p className="vh-home-statement-label">THE QUESTION</p>
      <div className="vh-home-statement-copy">
        <h2>What must a system understand, preserve and verify to act reliably?</h2>
        <p>A useful answer is not enough. A system must form a representation that captures the relevant structure, distinguish evidence from assumption, revise its conclusions when facts change and establish what happened after an action.</p>
      </div>
    </section>

    <section className="vh-home-research-engineering">
      <p className="vh-home-label">RESEARCH AND ENGINEERING</p>
      <div className="vh-re-grid">
        <article><span className="vh-re-number">01</span><div><h2>Study the foundations.</h2><p>We investigate representation, reasoning, evidence, memory, learning and agency through mathematical models and controlled experiments.</p><a href="/research">Explore the research <span aria-hidden="true">↗</span></a></div></article>
        <article><span className="vh-re-number">02</span><div><h2>Build to test the ideas.</h2><p>We implement bounded systems and research tools so that assumptions, behaviour and failure can be inspected rather than inferred from a description.</p><a href="/systems">Explore the systems <span aria-hidden="true">↗</span></a></div></article>
      </div>
    </section>

    <section className="vh-home-latest">
      <div className="vh-home-latest-heading"><p className="vh-home-label">CURRENT RESEARCH</p><a href="/research">All research <span aria-hidden="true">↗</span></a></div>
      <a className="vh-home-latest-item" href="/research/decision-validity"><span>FORMAL MODEL · DECEMBER 2026</span><strong>The validation-to-effect gap in delegated action</strong><span>Read paper ↗</span></a>
      <a className="vh-home-latest-item" href="/research/evidence-bound-decisions"><span>SYNTHETIC STUDY · DECEMBER 2026</span><strong>Evidence-bound decisions under delayed correction</strong><span>Read paper ↗</span></a>
      <a className="vh-home-latest-item" href="/research/correlated-evidence"><span>SYNTHETIC STUDY · DECEMBER 2026</span><strong>When many reports are only one source</strong><span>Read paper ↗</span></a>
    </section>

    <section className="vh-home-standard">
      <p className="vh-home-label">A NOTE ON EVIDENCE</p>
      <p>We distinguish a formal implication from an experimental observation, and both from a working implementation. Our current public studies are narrow. Their limitations are part of the record, not footnotes to be hidden.</p>
      <a href="/policy">Read the research standard <span aria-hidden="true">↗</span></a>
    </section>
  </div>;
}
