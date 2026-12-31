import { ReferenceArtwork } from './ReferenceArtwork';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

export function AnthropicStyleHome() {
  return (
    <div className="vh-reference-home">
      <section className="vh-reference-hero">
        <div className="vh-reference-kicker">
          <span>VISHN</span>
          <span>RESEARCH · MATHEMATICS · COMPUTATION</span>
        </div>
        <div className="vh-reference-hero-grid">
          <div className="vh-reference-hero-copy">
            <Label>AN INDEPENDENT RESEARCH EFFORT</Label>
            <h1>Building a deeper understanding of intelligence.</h1>
            <p className="vh-reference-deck">We study how intelligent systems represent the world, reason from evidence, learn, and act.</p>
            <p className="vh-reference-body">Vishn brings mathematical inquiry, controlled experiments and systems engineering to questions about intelligence. We publish methods, evidence and limitations—not claims that outrun the work.</p>
            <div className="vh-reference-actions">
              <a href="/research" className="vh-reference-primary-link">Explore our research <Arrow /></a>
              <a href="/systems">Explore our systems <Arrow /></a>
            </div>
          </div>
          <ReferenceArtwork variant="observatory" className="vh-home-artwork" />
        </div>
      </section>

      <section className="vh-reference-feature">
        <div className="vh-reference-feature-heading">
          <Label>FEATURED RESEARCH · 30 DECEMBER 2026</Label>
          <span>FORMAL WORKING PAPER / EXP-005</span>
        </div>
        <div className="vh-reference-feature-grid">
          <div className="vh-reference-feature-copy">
            <h2>When a decision is no longer valid at the moment of action.</h2>
            <p>A system may verify its assumptions, then act after the underlying state has changed. EXP-005 formalises this validation-to-effect gap and examines the conditions needed for safe delegated execution.</p>
            <p className="vh-reference-evidence-note">The current record contains a formal model and propositions. Confirmatory interleaving experiments remain pending.</p>
            <a className="vh-reference-text-link" href="/research/exp-005">Read the working paper <Arrow /></a>
          </div>
          <ReferenceArtwork variant="instrument" className="vh-feature-artwork" />
        </div>
      </section>

      <section className="vh-reference-programme">
        <div className="vh-reference-section-head">
          <div><Label>SELECTED RESEARCH</Label><h2>Questions about evidence, learning and action.</h2></div>
          <a href="/research">View all research <Arrow /></a>
        </div>
        <div className="vh-reference-paper-grid">
          <a className="vh-reference-paper" href="/research/exp-002">
            <ReferenceArtwork variant="evidence" className="vh-card-artwork" showSources={false} />
            <div className="vh-reference-paper-meta"><span>EXP-002</span><span>SYNTHETIC STUDY</span></div>
            <h3>Decisions under delayed evidence</h3>
            <p>How should a system respond when evidence changes after a decision has been formed?</p>
            <span className="vh-reference-paper-link">Read the study <Arrow /></span>
          </a>
          <a className="vh-reference-paper" href="/research/exp-004">
            <ReferenceArtwork variant="correlation" className="vh-card-artwork" showSources={false} />
            <div className="vh-reference-paper-meta"><span>EXP-004</span><span>SYNTHETIC STUDY</span></div>
            <h3>When evidence is not independent</h3>
            <p>How should reports be combined when several sources share the same origin?</p>
            <span className="vh-reference-paper-link">Read the study <Arrow /></span>
          </a>
          <a className="vh-reference-paper" href="/research/comp-001">
            <ReferenceArtwork variant="cosmos" className="vh-card-artwork" showSources={false} />
            <div className="vh-reference-paper-meta"><span>COMP-001</span><span>BOUNDED EXPERIMENT</span></div>
            <h3>Learning hidden program transformations</h3>
            <p>A bounded test of whether inferred primitives can be composed on held-out programs.</p>
            <span className="vh-reference-paper-link">Read the experiment <Arrow /></span>
          </a>
        </div>
      </section>

      <section className="vh-reference-method">
        <div><Label>OUR APPROACH</Label><h2>Make the question precise. Make the evidence inspectable.</h2></div>
        <div className="vh-reference-method-copy">
          <p>We define the problem before selecting a method. We state assumptions, compare against baselines and report what failed as well as what worked.</p>
          <p>Formal results, synthetic measurements and deployed behaviour are different kinds of evidence. We do not present one as another.</p>
          <a href="/policy">Read our research standards <Arrow /></a>
        </div>
      </section>

      <section className="vh-reference-closing">
        <div><Label>FROM RESEARCH TO SYSTEMS</Label><h2>Ideas matter when they survive contact with reality.</h2></div>
        <div><p>Our engineering work turns research questions into inspectable software and bounded experiments. Each system has a documented scope, a testable claim and known limitations.</p><a href="/systems">Explore the systems work <Arrow /></a></div>
      </section>
    </div>
  );
}
