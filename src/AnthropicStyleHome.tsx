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
    <title>Home / Vishn</title>
    <section className="vh-hero">
      <div className="vh-hero-meta"><span>VISHN</span><span>INDEPENDENT RESEARCH &amp; ENGINEERING</span></div>
      <div className="vh-hero-grid">
        <div className="vh-hero-copy">
          <p className="vh-eyebrow">RESEARCH INTO INTELLIGENT SYSTEMS</p>
          <h1>We study how intelligent systems learn, reason and act.</h1>
          <p className="vh-hero-lede">Vishn is an independent research and engineering organisation examining the mechanisms behind intelligent behaviour—and building systems in which those mechanisms can be tested.</p>
          <p className="vh-hero-detail">Our work moves between mathematical models, executable software and controlled experiments. We publish the question, method, evidence and limitations. The project is early; prototypes are not presented as measured capabilities, and long-term aims are not described as achievements.</p>
          <div className="vh-actions"><a className="vh-link-primary" href="/research">Explore the research <Arrow /></a><a className="vh-link-secondary" href="/company">About Vishn <Arrow /></a></div>
        </div>
        <figure className="vh-hero-figure">
          <img src="/artwork/vishn-geometric-field.svg" alt="An original geometric study of proportional divisions, intersecting orbits and changing states." />
          <figcaption><span>GEOMETRIC STUDY 01</span><span>FORM / RELATION / CHANGE</span></figcaption>
        </figure>
      </div>
      <div className="vh-hero-bottom"><span>MATHEMATICS</span><span>COMPUTATION</span><span>EXPERIMENTS</span><span>OPEN QUESTIONS</span></div>
    </section>

    <section className="vh-statement" data-reveal>
      <p className="vh-eyebrow">THE RESEARCH QUESTION</p>
      <div><h2>Intelligence is not a single capability.</h2><p>It depends on representations, memory, learning, reasoning, planning and control working together. A system can perform well on a familiar task and still fail when its assumptions change. We study these mechanisms—and the interfaces where errors, uncertainty and changing conditions expose their limits.</p></div>
    </section>

    <section className="vh-work" data-reveal>
      <div className="vh-section-heading"><div><p className="vh-eyebrow">HOW THE WORK PROCEEDS</p><h2>Questions, systems and evidence.</h2></div><p>Research, implementation and evaluation belong together. None should be used as a substitute for the others.</p></div>
      <div className="vh-work-grid">
        <article><span>01 / RESEARCH</span><h3>Define a question that can be examined.</h3><p>Specify the problem, assumptions and relevant prior work. State what evidence would support the hypothesis—and what would count against it.</p><a href="/research">Read the research record <Arrow /></a></article>
        <article><span>02 / ENGINEERING</span><h3>Build the mechanism, not the impression.</h3><p>Turn a model into executable software with explicit inputs, interfaces and limits. Distinguish working components from proposed ones.</p><a href="/product">Inspect current systems <Arrow /></a></article>
        <article><span>03 / EVALUATION</span><h3>Test it against alternatives.</h3><p>Use relevant baselines, reproducible runs and failure analysis. Preserve negative results; do not generalise beyond the conditions tested.</p><a href="/research#recent-work">Examine the evidence <Arrow /></a></article>
      </div>
    </section>

    <section className="vh-current" data-reveal>
      <div className="vh-current-art"><img src="/artwork/vishn-research-plate.svg" alt="A classical geometric plate showing a wireframe polyhedron, intersecting orbital ellipses and measured radii." loading="lazy" /></div>
      <div className="vh-current-copy"><p className="vh-eyebrow">CURRENT POSITION</p><h2>Early research. Visible evidence.</h2><p>The public work consists of research programmes, formal working papers, bounded experiments and engineering prototypes. These are steps in a larger effort; they do not establish general intelligence, autonomous self-improvement or performance comparable to established AI laboratories.</p><p>That distinction is part of the research standard, not a disclaimer added after the claim.</p><a href="/company">How Vishn describes its work <Arrow /></a></div>
    </section>

    <section className="vh-principles" data-reveal>
      <p className="vh-eyebrow">A STANDARD FOR THE WORK</p>
      <h2>Be exact about what is known.</h2>
      <div className="vh-principle-list">
        <article><span>01</span><div><h3>Separate intention from implementation.</h3><p>A research agenda is not a result. A prototype is not a proven capability.</p></div></article>
        <article><span>02</span><div><h3>Make the evidence inspectable.</h3><p>Methods, assumptions, code and results should be open to scrutiny wherever possible.</p></div></article>
        <article><span>03</span><div><h3>Let results change the plan.</h3><p>Failed tests and inconvenient findings belong in the record.</p></div></article>
      </div>
    </section>

    <section className="vh-close" data-reveal><p className="vh-eyebrow">VISHN / RESEARCH &amp; ENGINEERING</p><h2>Read the work as it stands.</h2><p>Inspect the questions, methods, results and limits.</p><a href="/research">Go to research <Arrow /></a></section>
  </div>;
}
