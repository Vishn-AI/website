import { useEffect } from 'react';

const Arrow = () => <span aria-hidden="true">↗</span>;

export function AnthropicStyleHome() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return <div className="vhome vishn-home">
    <section className="vh-hero">
      <div className="vh-hero-meta"><span>VISHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
      <div className="vh-hero-grid">
        <div className="vh-hero-copy">
          <p className="vh-eyebrow">AN EARLY, INDEPENDENT EFFORT</p>
          <h1>Building Vishn.</h1>
          <p className="vh-hero-lede">An attempt to build an intelligent system—and to do the difficult engineering and research needed to make that attempt real.</p>
          <p className="vh-hero-detail">The work is at an early stage. We are developing foundations, testing bounded ideas and documenting what works, what fails and what remains unfinished. We will not describe an ambition as an achievement.</p>
          <div className="vh-actions"><a className="vh-link-primary" href="/research">Explore the work <Arrow /></a><a className="vh-link-secondary" href="/company">About Vishn <Arrow /></a></div>
        </div>
        <figure className="vh-hero-figure">
          <img src="/artwork/vishn-field-study.svg" alt="An original geometric study of connected structures, paths and changing states." />
          <figcaption><span>FIELD STUDY 01</span><span>STRUCTURE / STATE / CHANGE</span></figcaption>
        </figure>
      </div>
      <div className="vh-hero-bottom"><span>RESEARCH</span><span>SOFTWARE</span><span>EXPERIMENTS</span><span>OPEN QUESTIONS</span></div>
    </section>

    <section className="vh-statement" data-reveal>
      <p className="vh-eyebrow">THE PURPOSE</p>
      <div><h2>Not a claim about what exists. A record of what is being built.</h2><p>Vishn is not a finished intelligence, a frontier laboratory or a demonstrated path to superintelligence. It is an independent project working towards more capable computational systems. Its public record should make the distance between the goal and the present system easy to see.</p></div>
    </section>

    <section className="vh-work" data-reveal>
      <div className="vh-section-heading"><div><p className="vh-eyebrow">THE WORK</p><h2>Three parts of the effort.</h2></div><p>Research, implementation and evaluation belong together. None should be used as a substitute for the others.</p></div>
      <div className="vh-work-grid">
        <article><span>01 / RESEARCH</span><h3>Ask questions that can be tested.</h3><p>Define problems, examine existing ideas and develop hypotheses with clear assumptions. Publish the reasoning and the limits.</p><a href="/research">Read the research record <Arrow /></a></article>
        <article><span>02 / ENGINEERING</span><h3>Turn foundations into working systems.</h3><p>Build the software, runtime and infrastructure needed to make ideas executable. Distinguish implemented components from plans.</p><a href="/product">Inspect current systems <Arrow /></a></article>
        <article><span>03 / EVALUATION</span><h3>Find out where they fail.</h3><p>Use bounded tests, explicit baselines and reproducible runs. Preserve negative results; do not generalise beyond the conditions tested.</p><a href="/research#recent-work">Examine the evidence <Arrow /></a></article>
      </div>
    </section>

    <section className="vh-current" data-reveal>
      <div className="vh-current-art"><img src="/artwork/vishn-field-study.svg" alt="" loading="lazy" /></div>
      <div className="vh-current-copy"><p className="vh-eyebrow">CURRENT POSITION</p><h2>The beginning, not the conclusion.</h2><p>The public work consists of research records, software foundations and bounded experiments. These are useful steps, but they do not establish general intelligence, autonomous self-improvement or performance comparable to established AI laboratories.</p><p>That distinction is not a disclaimer buried in fine print. It is the standard by which the work should be judged.</p><a href="/company">How Vishn describes its work <Arrow /></a></div>
    </section>

    <section className="vh-principles" data-reveal>
      <p className="vh-eyebrow">A STANDARD FOR THE WORK</p>
      <h2>Be exact about what is known.</h2>
      <div className="vh-principle-list">
        <article><span>01</span><div><h3>Separate intention from implementation.</h3><p>A roadmap is not a working system. A prototype is not a proven capability.</p></div></article>
        <article><span>02</span><div><h3>Make evidence inspectable.</h3><p>Methods, assumptions, code and results should be open to scrutiny wherever possible.</p></div></article>
        <article><span>03</span><div><h3>Let results change the plan.</h3><p>Failed tests and inconvenient findings are part of the research, not material to hide.</p></div></article>
      </div>
    </section>

    <section className="vh-close" data-reveal><p className="vh-eyebrow">VISHN / RESEARCH &amp; ENGINEERING</p><h2>Follow the work as it is.</h2><p>Read the records. Inspect the software. Question the claims.</p><a href="/research">Go to research <Arrow /></a></section>
  </div>;
}
