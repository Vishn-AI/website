type SectionData = { id: string; title: string; paragraphs: string[]; bullets?: string[] };
type RecordData = {
  code: string; kind: string; date: string; version: string; title: string;
  abstract: string; status: string; sections: SectionData[];
};

const records: Record<string, RecordData> = {
  "operational-state-integrity": {
    code: "PROGRAMME NOTE / OSI-001",
    kind: "RESEARCH PROPOSAL",
    date: "23 DECEMBER 2026",
    version: "0.1",
    title: "Operational state integrity: a research programme proposal",
    abstract: "An intelligent system acts on an internal account of the world. That account may be incomplete, delayed or inconsistent with the current external state. This proposal sets out a research programme for representing those differences, identifying when they matter to a decision and testing whether explicit state-integrity checks improve operational reliability.",
    status: "G0 · Proposal. The hypotheses and evaluation protocol have not been preregistered. No experimental findings are claimed.",
    sections: [
      { id: "question", title: "Research question", paragraphs: [
        "When can a system rely on its internal representation of an external process? The question is not whether a stored value is recent in the abstract. It is whether the information is valid for the decision being made, comes from an appropriate source and remains applicable to the current scope.",
        "A record can be accurate when observed and stale when used. Two individually valid records can also conflict because they describe different times, entities or authority boundaries."
      ]},
      { id: "model", title: "Working model", paragraphs: [
        "The programme treats an operational fact as a claim with explicit provenance: source, observation time, valid time, scope, authority and uncertainty. A decision is then evaluated against the claims it depends on, rather than against an unqualified collection of values.",
        "This is a proposed representation model. Its usefulness must be compared with simpler alternatives, including timestamped records, version checks and application-specific validation."
      ]},
      { id: "hypotheses", title: "Questions to test", bullets: [
        "Does explicit provenance reduce decisions based on superseded or out-of-scope information?",
        "Can the system detect when apparently conflicting records describe different valid-time intervals?",
        "What additional latency, storage and review burden does the representation introduce?",
        "Which classes of errors remain undetected even when provenance is complete?"
      ]},
      { id: "evaluation", title: "Evaluation plan", paragraphs: [
        "A first evaluation should use controlled datasets containing delayed observations, corrections, conflicting sources, scope changes and expired facts. Baselines should include a latest-value store, a timestamped store and a source-priority rule.",
        "Report decision accuracy, stale-state use, conflict detection, abstention quality, latency and the cost of maintaining provenance. Publish the data-generation rules, seeds, implementation and error analysis. The protocol should be fixed before confirmatory runs."
      ]},
      { id: "status", title: "Current status and limitations", paragraphs: [
        "This page records a research direction, not a completed result. The programme has not yet established that its proposed representation improves reliability. No production performance, generality or novelty claim is made.",
        "The next step is to define a narrow task, document the closest prior work and freeze a testable protocol before interpreting experimental outcomes."
      ]}
    ]
  },
  "bitemporal-evidence-projection": {
    code: "EXP-003 / SEMANTIC STUDY",
    kind: "TECHNICAL NOTE",
    date: "21 DECEMBER 2026",
    version: "0.1",
    title: "Bitemporal evidence projection: a counterexample study",
    abstract: "A fact may be recorded at one time and apply to another. Queries that ignore this distinction can select a source-authoritative value that is not valid for the business time under examination. This note describes the semantic question behind a bitemporal evidence projection and the counterexamples required to test it.",
    status: "SEMANTIC STUDY · An executable semantic test is recorded in the project. This note does not claim a novel temporal database method or a broad empirical result.",
    sections: [
      { id: "motivation", title: "Motivation", paragraphs: [
        "Operational records often arrive late and are later corrected. The time at which a system learned a fact is not necessarily the time during which that fact was true.",
        "A query asking what was valid on a past date should not automatically return the most recently recorded value. It must preserve the distinction between transaction time and valid time."
      ]},
      { id: "semantics", title: "Semantic distinction", paragraphs: [
        "Let transaction time describe when a claim entered the system, and valid time describe the interval in which the claim applies to the represented world. A correction can arrive today while describing a state that began last week.",
        "A projection must specify which time axis it queries, how intervals are interpreted and how overlapping or contradictory claims are handled. Source authority is relevant, but it does not replace temporal validity."
      ]},
      { id: "counterexamples", title: "Counterexamples", bullets: [
        "A late-arriving correction changes the value for an earlier valid-time interval.",
        "A newer source record has a later transaction time but an earlier valid-time end.",
        "Two authoritative records overlap in valid time but disagree on the value.",
        "A query omits the valid-time predicate and returns a current value for a historical question."
      ]},
      { id: "evaluation", title: "What a useful test must establish", paragraphs: [
        "The semantic test should state the expected result for each counterexample and compare the projection with a deliberately simplified latest-record baseline. It should include boundary conditions, open intervals, corrections and contradictory evidence.",
        "Passing these tests establishes conformance to the specified examples. It does not establish correctness for every temporal data model or prove that downstream decisions are reliable."
      ]},
      { id: "limits", title: "Limitations and next steps", paragraphs: [
        "The study is a bounded semantic exercise. It does not establish a new database theory, a general solution to provenance or an improvement in production outcomes.",
        "A stronger follow-up would compare the semantics with established bitemporal database approaches, expand the test suite and evaluate the effect on a defined decision task."
      ]}
    ]
  },
  "decision-validity-prior-art": {
    code: "PRIOR-ART REVIEW / EXP-005",
    kind: "TARGETED LITERATURE REVIEW",
    date: "23 DECEMBER 2026",
    version: "0.1",
    title: "Decision validity across time: a targeted prior-art map",
    abstract: "The interval between checking a condition and changing external state is not new. Distributed systems, database transactions, capability security and runtime assurance each address parts of the problem. This review maps the closest established concepts relevant to EXP-005 and defines the boundary a new contribution would need to cross.",
    status: "INITIAL TARGETED REVIEW · Not a systematic review. Search coverage and inclusion criteria are incomplete; no novelty claim is made.",
    sections: [
      { id: "scope", title: "Scope", paragraphs: [
        "The review concerns systems that make a decision from evidence and authority, then attempt an external effect after some delay. The central issue is whether the conditions that justified the decision are still enforced at the point where the effect occurs.",
        "The review is deliberately narrow. It does not attempt to survey all of distributed systems, workflow engines, agent architectures or formal methods."
      ]},
      { id: "adjacent", title: "Adjacent bodies of work", bullets: [
        "Time-of-check/time-of-use vulnerabilities study races between checking a condition and using the resource.",
        "Optimistic concurrency control validates a transaction against intervening changes before commit.",
        "Linearizability gives a correctness condition for concurrent objects and their externally visible operations.",
        "Leases and fencing tokens constrain the use of authority over time and can prevent stale actors when the target enforces the token.",
        "Capability security separates possession of a reference from the authority to perform a particular operation.",
        "Runtime verification and postcondition checking assess observed execution against specified properties."
      ]},
      { id: "boundary", title: "Potential contribution boundary", paragraphs: [
        "Combining known mechanisms is not sufficient for a research contribution. EXP-005 would need to define a precise failure model and show either a meaningful semantic distinction, a measurable improvement over competent baselines or a useful account of guarantees across targets with different enforcement capabilities.",
        "If the proposed contract reduces to established conditional transactions, leases or fencing, the correct conclusion is that the existing mechanisms already cover the case."
      ]},
      { id: "method", title: "Review method and limitations", paragraphs: [
        "This is an initial map of adjacent concepts, not a systematic literature review. It does not claim exhaustive search, complete citation coverage or independent peer review.",
        "A systematic follow-up should define databases and search terms, record inclusion and exclusion criteria, trace primary sources and ask a reviewer familiar with distributed systems to challenge the classification."
      ]},
      { id: "references", title: "Selected references", bullets: [
        "Kung and Robinson (1981), On optimistic methods for concurrency control. https://doi.org/10.1145/319566.319567",
        "Herlihy and Wing (1990), Linearizability: A correctness condition for concurrent objects. https://doi.org/10.1145/78969.78972",
        "Gray and Cheriton (1989), Leases: An efficient fault-tolerant mechanism for distributed file cache consistency. https://doi.org/10.1145/74851.74870",
        "MITRE, CWE-367: Time-of-check Time-of-use race condition. https://cwe.mitre.org/data/definitions/367.html"
      ]}
    ]
  }
};

export function ResearchRecordPage({ slug }: { slug: string }) {
  const record = records[slug];
  if (!record) return <article className="research-paper-page"><header className="rp-header"><a className="rp-back" href="/research">← Research index</a><h1>Research record not found</h1><p className="rp-abstract">The requested publication does not exist in this research index.</p></header></article>;
  return <article className="research-paper-page">
    <header className="rp-header">
      <a className="rp-back" href="/research">← Research index</a>
      <p className="rp-kicker">VISHN RESEARCH / {record.code}</p>
      <h1>{record.title}</h1>
      <p className="rp-abstract">{record.abstract}</p>
      <div className="rp-meta"><span>VERSION {record.version}</span><span>{record.date}</span><span>{record.kind}</span></div>
    </header>
    <div className="rp-status"><strong>Research status</strong><span>{record.status}</span></div>
    <nav className="rp-toc" aria-label="Contents"><strong>CONTENTS</strong>{record.sections.map(section => <a key={section.id} href={'#' + section.id}>{section.title}</a>)}</nav>
    <div className="rp-body">
      {record.sections.map((section, index) => <section className="rp-section" id={section.id} key={section.id}>
        <div className="rp-section-no">{String(index + 1).padStart(2, '0')}</div>
        <div><h2>{section.title}</h2>
          {section.paragraphs?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map((item, i) => { const urlAt = item.indexOf('https://'); return <li key={i}>{urlAt >= 0 ? <>{item.slice(0, urlAt)}<a href={item.slice(urlAt)} target="_blank" rel="noreferrer">{item.slice(urlAt)}</a></> : item}</li>; })}</ul>}
        </div>
      </section>)}
    </div>
    <footer className="rp-footer"><span>VISHN RESEARCH / {record.code} / VERSION {record.version}</span><a href="/research">Return to research index →</a></footer>
  </article>;
}
