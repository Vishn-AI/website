import { useEffect } from 'react';

const Arrow = () => <svg className="vh-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;

function WaveArtwork() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>('.vh-wave-stage');
    const image = stage?.querySelector<HTMLElement>('.vh-wave-image');
    if (!stage || !image) return;
    let frame = 0;
    const update = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = stage.getBoundingClientRect();
        const travel = Math.max(-1, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
        stage.style.setProperty('--wave-lift', (travel * 54).toFixed(1) + 'px');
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

  return <figure className="vh-wave-stage" aria-label="The Great Wave off Kanagawa">
    <div className="vh-wave-image">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/1/15/The_Great_Wave_off_Kanagawa.png"
        alt="The Great Wave off Kanagawa by Katsushika Hokusai, with Mount Fuji in the distance."
        fetchPriority="high"
        decoding="async"
      />
    </div>
    <figcaption>
      <span>KATSUSHIKA HOKUSAI</span>
      <a href="https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.png" target="_blank" rel="noreferrer">The Great Wave off Kanagawa · c. 1831</a>
    </figcaption>
  </figure>;
}

export function HomePageEditorial() {
  return <div className="vh-home-rebuilt">
    <header className="vh-home-opening">
      <div className="vh-home-opening-copy">
        <p className="vh-home-eyebrow">VISHN <span>—</span> RESEARCH & ENGINEERING</p>
        <h1>Research and engineering for intelligent systems.</h1>
        <p className="vh-home-opening-deck">Vishn is an independent company developing intelligent systems through foundational research, software and applied work.</p>
        <div className="vh-home-actions">
          <a className="vh-home-primary" href="/systems">Explore our systems <Arrow/></a>
          <a className="vh-home-secondary" href="/company">About Vishn <Arrow/></a>
        </div>
      </div>
    </header>

    <WaveArtwork/>

    <section className="vh-home-institute">
      <div className="vh-home-section-label">
        <p className="vh-home-label">01 / THE INSTITUTE</p>
        <span>Research · Engineering</span>
      </div>
      <div className="vh-home-institute-copy">
        <h2>Ideas from mathematics and computer science, developed into working systems.</h2>
        <p>Vishn brings foundational investigation and software engineering under one roof. The work ranges from formal models and computational experiments to the design of systems that can reason, retain context and carry out defined tasks.</p>
        <a className="vh-home-text-link" href="/company">The company and its purpose <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-systems">
      <div className="vh-home-systems-art">
        <img src="/editorial/clouds.svg" alt="Layered clouds in late-afternoon light, an original atmospheric study." loading="lazy" decoding="async"/>
      </div>
      <div className="vh-home-systems-copy">
        <p className="vh-home-label">02 / THE SYSTEMS</p>
        <h2>Building an independent foundation for intelligent work.</h2>
        <p>Our engineering programme develops the core runtime, persistent state, specialist workflows and verification mechanisms. The current release is deliberately bounded; its implemented capabilities and operating limits are documented in the systems record.</p>
        <a className="vh-home-text-link" href="/systems">Read the engineering record <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-principles">
      <div>
        <p className="vh-home-label">03 / THE PRINCIPLES</p>
        <h2>Rigour in research. Responsibility in engineering.</h2>
      </div>
      <div>
        <p>We publish methods and results with their assumptions and limitations. We distinguish a proposal from an implementation, and an implementation from an evaluated result. Access, authority and the scope of an action must be defined before a system acts.</p>
        <a className="vh-home-text-link" href="/policy">Read the principles <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-closing">
      <p className="vh-home-label">VISHN</p>
      <h2>A long-term undertaking in research, engineering and the making of intelligent systems.</h2>
      <a className="vh-home-text-link" href="/contact">Correspond with Vishn <Arrow/></a>
    </section>
  </div>;
}
