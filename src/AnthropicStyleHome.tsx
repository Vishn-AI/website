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
            <Label>THE FOUNDATIONS OF INTELLIGENCE</Label>
            <h1>We study what makes intelligent systems reliable.</h1>
            <p className="vh-reference-deck">How systems represent evidence, reason under change, and act in the world.</p>
            <p className="vh-reference-body">Vishn is an independent research and engineering effort. We use mathematical models, controlled experiments and working systems to make difficult questions precise—and their answers open to scrutiny.</p>
            <div className="vh-reference-actions">
              <a href="/research" className="vh-reference-primary-link">Explore our research <Arrow /></a>
              <a href="/systems">Our systems <Arrow /></a>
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
            <h2>A decision can expire before it takes effect.</h2>
            <p>Between checking an operation and the moment it changes an external system, the facts that justified it may change. This paper formalises that interval and separates conditional commit, fencing, idempotency and postcondition verification.</p>
            <p className="vh-reference-evidence-note">Formal model and propositions. The confirmatory interleaving experiment remains pending.</p>
            <a className="vh-reference-text-link" href="/research/exp-005">Read the paper <Arrow /></a>
          </div>
          <ReferenceArtwork variant="instrument" className="vh-feature-artwork" />
        </div>
      </section>

      <section className="vh-reference-programme">
        <div className="vh-reference-section-head">
          <div><Label>THE RESEARCH PROGRAMME</Label><h2>Three questions. One connected problem.</h2></div>
          <a href="/research">All research <Arrow /></a>
        </div>
        <div className="vh-reference-paper-grid">
          <a className="vh-reference-paper" href="/research/exp-002">
            <ReferenceArtwork variant="evidence" className="vh-card-artwork" showSources={false} />
            <div className="vh-reference-paper-meta"><span>EXP-002</span><span>SYNTHETIC STUDY</span></div>
            <h3>Evidence-bound decisions under delayed corrections</h3>
            <p>When the evidence behind a decision changes, what should happen at execution?</p>
            <span className="vh-reference-paper-link">Read the study <Arrow /></span>
          </a>
          <a className="vh-reference-paper" href="/research/exp-004">
            <ReferenceArtwork variant="correlation" className="vh-card-artwork" showSources={false} />
            <div className="vh-reference-paper-meta"><span>EXP-004</span><span>SYNTHETIC STUDY</span></div>
            <h3>Correlated evidence and false independence</h3>
            <p>When do repeated reports add information—and when do they repeat one source?</p>
            <span className="vh-reference-paper-link">Read the study <Arrow /></span>
          </a>
        </div>
      </section>

      <section className="vh-reference-method">
        <div><Label>HOW WE WORK</Label><h2>Make the question precise. Make the result inspectable.</h2></div>
        <div className="vh-reference-method-copy">
          <p>We state assumptions before interpreting results. We compare against relevant baselines. We preserve negative findings and distinguish formal arguments from synthetic measurements and deployed behaviour.</p>
          <p>A passing test is not a scientific result. A simulation is not field evidence. A prototype is not an established capability.</p>
          <a href="/policy">Read our research standards <Arrow /></a>
        </div>
      </section>

      <section className="vh-reference-closing">
        <div><Label>VISHN / SYSTEMS</Label><h2>Research should change what we can build—and what we can prove.</h2></div>
        <div><p>Our engineering work turns research questions into inspectable software, bounded experiments and systems with explicit capability limits.</p><a href="/systems">Explore the systems work <Arrow /></a></div>
      </section>
    </div>
  );
}
