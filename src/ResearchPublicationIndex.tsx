type Publication = {
  id: string;
  date: string;
  type: string;
  title: string;
  summary: string;
  status: string;
  href: string;
  image: string;
  alt: string;
  contribution: string;
  source: string;
};

const publications: Publication[] = [
  {
    id: 'EXP-005',
    date: '30 DECEMBER 2026',
    type: 'FORMAL WORKING PAPER · VERSION 0.2',
    title: 'Decision validity at the boundary of action',
    summary: 'A formal analysis of the interval between checking an operation and the moment an external system applies it. The paper defines a validity envelope, proves a conditional-commit guarantee under explicit assumptions, and gives a counterexample to observation-only revalidation.',
    status: 'G0 · Formal model and propositions · Confirmatory experiment pending',
    href: '/research/exp-005',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg',
    alt: 'A 1577 Ottoman miniature showing astronomers working with observational instruments.',
    contribution: 'Separates conditional commit, fencing, idempotency and postcondition verification. It does not claim a new distributed transaction primitive or a tested production guarantee.',
    source: 'https://github.com/Vishn-AI/research/tree/main/exp-005-dve'
  },
  {
    id: 'EXP-002',
    date: '22 DECEMBER 2026',
    type: 'EXPERIMENTAL REPORT · SYNTHETIC STUDY',
    title: 'Evidence-bound decisions under delayed corrections',
    summary: 'A controlled simulation compares latest-arrival, authority-only and evidence-bound decisions when records are corrected after an initial observation. It measures false authorisation alongside blocked work and execution rate.',
    status: 'G1 · 50,000 generated cases · Synthetic results',
    href: '/research/exp-002',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg',
    alt: 'Robert Hooke’s 1665 microscopic drawing of cork cells.',
    contribution: 'The evidence-bound condition reduces false authorisation in the declared generator, at the cost of fewer executed operations. The result depends on a correct, known authority register.',
    source: 'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-002-evidence-bound-decisions'
  },
  {
    id: 'EXP-004',
    date: '23 DECEMBER 2026',
    type: 'EXPERIMENTAL REPORT · SYNTHETIC STUDY',
    title: 'Correlated evidence and false independence',
    summary: 'A 300,000-case simulation studies how copied reports distort majority voting. It compares flat record-level aggregation, source-group balancing and highest-authority selection as within-group copying increases.',
    status: 'G1 · 100 seeds × 1,000 cases × 3 conditions · Synthetic results',
    href: '/research/exp-004',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg',
    alt: 'A plate from Micrographia showing the structure and texture of cork.',
    contribution: 'Group-balanced aggregation is more accurate in the fully copied condition when provenance groups are known; flat majority is stronger when reports are independent. The study does not solve source-dependency discovery.',
    source: 'https://github.com/Vishn-AI/research/tree/main/experiments/EXP-004-correlated-evidence'
  }
];

function PaperRow({ paper, featured = false }: { paper: Publication; featured?: boolean }) {
  return (
    <article className={`rv-paper-row ${featured ? 'is-featured' : ''}`}>
      <a className="rv-paper-art" href={paper.href} aria-label={paper.title} data-paper={paper.id}>
        <img src={paper.image} alt={paper.alt} loading="lazy" decoding="async" />
        <span className="rv-paper-art-stamp" aria-hidden="true">{paper.id}</span>
      </a>
      <div className="rv-paper-copy">
        <div className="rv-paper-meta"><span>{paper.id}</span><span>{paper.type}</span><span>{paper.date}</span></div>
        <h3><a href={paper.href}>{paper.title}</a></h3>
        <p className="rv-paper-summary">{paper.summary}</p>
        <p className="rv-paper-contribution">{paper.contribution}</p>
        <div className="rv-paper-bottom"><span>{paper.status}</span><a href={paper.href}>{paper.id === 'EXP-005' ? 'Read the paper' : 'Read the study'} <span aria-hidden="true">↗</span></a><a href={paper.source} target="_blank" rel="noreferrer">Code and protocol <span aria-hidden="true">↗</span></a></div>
      </div>
    </article>
  );
}

export function ResearchPublicationIndex() {
  const featured = publications[0]!;
  const remaining = publications.slice(1);
  return (
    <div className="rv-publication-browser">
      <PaperRow paper={featured} featured />
      <div className="rv-paper-secondary">
        {remaining.map(paper => <PaperRow key={paper.id} paper={paper} />)}
      </div>
      <p className="rv-paper-editorial-note">Three studies. Three distinct claims. Each record separates formal analysis, executed synthetic experiments and work that remains untested. The publication count is deliberately small; the evidential standard is not.</p>
    </div>
  );
}