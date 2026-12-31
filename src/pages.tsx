import { ResearchPublicationIndex } from './ResearchPublicationIndex';
import { ReferenceArtwork } from './ReferenceArtwork';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="v2-eyebrow">{children}</p>;

const questions = [
  ['01', 'Evidence and provenance', 'How should a system distinguish independent observations from repeated reports, stale records and later corrections?'],
  ['02', 'Decision validity', 'What must remain true between a decision and the moment an external system applies it?'],
  ['03', 'Verification', 'What evidence is sufficient to establish that an intended operation actually occurred?']
];

export function ResearchPage() {
  return (
    <div className="vh-reference-page vh-reference-research">
      <header className="vh-reference-page-hero">
        <div className="vh-reference-kicker"><span>VISHN / RESEARCH</span><span>MATHEMATICS · COMPUTATION · INTELLIGENCE</span></div>
        <div className="vh-reference-page-grid">
          <div>
            <Label>RESEARCH</Label>
            <h1>Reliable intelligence must answer to the world it acts in.</h1>
            <p className="vh-reference-deck">We investigate how intelligent systems represent evidence, make decisions and verify their effects.</p>
            <p className="vh-reference-body">The current programme examines three connected problems: evidence dependence, delayed corrections and the validity of actions at the point of effect. The public record is deliberately small. Each paper identifies its method, assumptions and unresolved work.</p>
          </div>
          <ReferenceArtwork variant="evidence" className="vh-reference-page-art" />
        </div>
      </header>

      <section className="vh-reference-question-section">
        <div className="vh-reference-section-head">
          <div><Label>RESEARCH QUESTIONS</Label><h2>Problems before promises.</h2></div>
          <p>These are active lines of investigation, not claims that the underlying problems have been solved.</p>
        </div>
        <div className="vh-reference-question-list">
          {questions.map(([n, title, copy]) => (
            <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div></article>
          ))}
        </div>
      </section>

      <section className="vh-reference-publications" id="publications">
        <div className="vh-reference-section-head">
          <div><Label>SELECTED PAPERS</Label><h2>Read the work.</h2></div>
          <p>One formal working paper and two controlled synthetic studies. Their evidence classes are not interchangeable.</p>
        </div>
        <ResearchPublicationIndex />
      </section>

      <section className="vh-reference-evidence">
        <div><Label>EVIDENCE STANDARD</Label><h2>A result has a boundary.</h2></div>
        <div>
          <p>EXP-005 presents a formal model and conditional propositions; its confirmatory experiment is pending. EXP-002 and EXP-004 report results from synthetic generators with declared assumptions. None establishes production reliability or broad agent capability.</p>
          <p>We publish what was tested, what was not tested and what could overturn the conclusion. A larger number of papers would not compensate for weaker evidence.</p>
          <a href="/policy">Read the research policy <Arrow /></a>
        </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  return <div className="vh-reference-page"><header className="vh-reference-page-hero"><div className="vh-reference-kicker"><span>VISHN / CONTACT</span><span>RESEARCH CORRESPONDENCE</span></div><div className="vh-reference-page-grid"><div><Label>CONTACT</Label><h1>Contact Vishn.</h1><p className="vh-reference-deck">For research correspondence and general enquiries.</p><a className="vh-reference-text-link" href="mailto:dhairytopia@gmail.com">Send an email <Arrow /></a></div><ReferenceArtwork variant="instrument" className="vh-reference-page-art"/></div></header></div>;
}

export function NotFoundPage() {
  return <section className="vh-reference-page-hero"><Label>404 / NOT FOUND</Label><h1>This page is not here.</h1><p className="vh-reference-deck">The address may have changed. Return to the homepage.</p><a className="vh-reference-text-link" href="/">Vishn home <Arrow /></a></section>;
}
