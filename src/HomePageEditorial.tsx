import { useEffect } from 'react';

const Arrow = () => <svg className="vh-arrow-mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h14M10 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>;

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
        stage.style.setProperty('--wave-lift', `${(progress * 76).toFixed(1)}px`);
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
      <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/The_Great_Wave_off_Kanagawa.png" alt="The Great Wave off Kanagawa by Katsushika Hokusai, with Mount Fuji in the distance." fetchPriority="high" decoding="async"/>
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
        <p className="vh-home-eyebrow">VISHN <span>—</span> INDEPENDENT RESEARCH & ENGINEERING</p>
        <h1>Building intelligent systems from mathematical and computational foundations.</h1>
        <p>Vishn is an independent research and engineering company developing the ideas, methods and software behind intelligent systems.</p>
        <div className="vh-home-actions">
          <a className="vh-home-primary" href="/systems">Explore our systems <Arrow/></a>
          <a className="vh-home-secondary" href="/company">About Vishn <Arrow/></a>
        </div>
      </div>
    </header>

    <WaveArtwork/>

    <section className="vh-home-institute">
      <div className="vh-home-section-label">
        <p className="vh-home-label">THE INSTITUTE</p>
        <span>Mathematics · Computation · Engineering</span>
      </div>
      <div className="vh-home-institute-copy">
        <h2>Ideas are only the beginning. The work is to make them precise, testable and useful.</h2>
        <p>Vishn brings mathematical investigation, computational experiments and software engineering into one programme. We develop foundations, build on them, and carry the strongest results into working systems.</p>
        <a className="vh-home-text-link" href="/company">The company and its purpose <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-systems">
      <div className="vh-home-systems-art">
        <img src="https://commons.wikimedia.org/wiki/Special:FilePath/John_Constable_-_Cloud_Study_-_Google_Art_Project.jpg?width=1800" alt="Cloud Study, an oil study of the sky by John Constable, circa 1822." loading="lazy" decoding="async"/>
        <span className="vh-home-art-credit">JOHN CONSTABLE · CLOUD STUDY · c. 1822</span>
      </div>
      <div className="vh-home-systems-copy">
        <p className="vh-home-label">THE SYSTEMS</p>
        <h2>From foundational work to systems that do useful work.</h2>
        <p>Our engineering programme brings together persistent state, task execution, specialist workflows and verification. The systems record describes what is implemented today, how it is evaluated and what remains in development.</p>
        <a className="vh-home-text-link" href="/systems">Explore the engineering programme <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-principles">
      <div>
        <p className="vh-home-label">THE VISHN STANDARD</p>
        <h2>Care in the claim. Rigour in the method. Responsibility in the result.</h2>
      </div>
      <div>
        <p>We define the question, assumptions and evaluation before drawing conclusions. We distinguish a proposal from a working implementation, and a working implementation from a result established by testing. Access and oversight are part of system design, not additions made after deployment.</p>
        <a className="vh-home-text-link" href="/policy">Read our principles <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-responsibility">
      <div className="vh-home-responsibility-art" role="img" aria-label="A classical astronomical engraving showing instruments used to observe and measure the natural world." />
      <div className="vh-home-responsibility-copy">
        <p className="vh-home-label">RESPONSIBLE DEVELOPMENT</p>
        <h2>Capability should grow with evidence.</h2>
        <p>As systems take on more consequential work, evaluation, permissions and human oversight must become more demanding. We develop within defined limits and expand those limits only when the relevant tests support it.</p>
        <a className="vh-home-text-link" href="/policy">How we approach responsibility <Arrow/></a>
      </div>
    </section>

    <section className="vh-home-closing">
      <p className="vh-home-label">VISHN</p>
      <h2>A research and engineering company working toward more capable, dependable intelligent systems.</h2>
      <a className="vh-home-text-link" href="/contact">Correspond with Vishn <Arrow/></a>
    </section>
  </div>;
}
