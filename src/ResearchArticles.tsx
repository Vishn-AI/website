import type React from 'react';
import { ReferenceArtwork } from './ReferenceArtwork';

type SectionProps = { n: string; title: string; id?: string; children: React.ReactNode };
const Section = ({ n, title, id, children }: SectionProps) => (
  <section className="rp-section" id={id}>
    <div className="rp-section-no">{n}</div>
    <div><h2>{title}</h2>{children}</div>
  </section>
);
const Arrow = () => <span aria-hidden="true">↗</span>;
const RepoLink = ({ path, children }: { path: string; children: React.ReactNode }) => (
  <a href={`https://github.com/Vishn-AI/VishnAI/blob/main/${path}`} target="_blank" rel="noreferrer">{children} <Arrow/></a>
);

function ArticleFrame({ code, title, abstract, date, status, image, imageAlt, figureCaption, children }: {
  code: string; title: string; abstract: string; date: string; status: string; image: string; imageAlt: string; figureCaption: string; children: React.ReactNode
}) {
  const artworkVariant = code.includes('COMP') ? 'correlation' : code.includes('R001') ? 'evidence' : 'instrument';
  return <article className="research-paper-page"><title>{code} / Vishn</title>
    <header className="rp-header">
      <a className="rp-back" href="/research">← Research index</a>
      <p className="rp-kicker">VISHN RESEARCH / {code}</p>
      <h1>{title}</h1>
      <p className="rp-abstract">{abstract}</p>
      <div className="rp-meta"><span>VERSION 0.1</span><span>PUBLISHED {date}</span><span>RESEARCH NOTE</span><span>VISHN / RESEARCH</span></div>
    </header>
    <div className="rp-figure-pair"><ReferenceArtwork variant={artworkVariant} className="rp-reference-artwork"/><figure className="rp-hero-figure"><img src={image} alt={imageAlt}/><figcaption><span>{code} / FIGURE 01</span><span>{figureCaption}</span></figcaption></figure></div>
    <div className="rp-status"><strong>Evidence status</strong><span>{status}</span></div>
    <div className="rp-body">{children}</div>
    <footer className="rp-footer">
      <span>VISHN RESEARCH / {code} / VERSION 0.1</span>
      <a href="/research">Return to research index →</a>
      <a href="https://github.com/Vishn-AI/VishnAI" target="_blank" rel="noreferrer">Inspect source repository</a>
    </footer>
  </article>;
}

function Comp001() {
  return <ArticleFrame code="COMP-001" title="Compositional program induction in a finite transformation language"
    image="/artwork/comp-001-composition.svg" imageAlt="Four-stage diagram from labelled demonstrations to primitive identification, composition and held-out testing." figureCaption="METHOD OVERVIEW · NOT A PERFORMANCE RESULT"
    date="30 DECEMBER 2026"
    abstract="A bounded experiment asks whether a learner can identify hidden primitive transformations from labelled demonstrations and compose them into correct programs on unseen inputs. The benchmark isolates one narrow form of compositional generalisation in a finite symbolic domain."
    status="The benchmark and learner are implemented. The repository documentation requires reproducible CI execution before results are treated as tested. This publication reports the design and its limits; it does not claim a measured performance advantage.">
    <Section n="01" title="Research question" id="question">
      <p>Can a system infer the identities of hidden primitive transformations from demonstrations, then compose those primitives to execute unseen multi-step programs on unseen inputs?</p>
      <p>The question is deliberately narrower than open-ended program synthesis. It isolates the transition from identifying reusable operations to applying their composition beyond the exact examples shown during training.</p>
    </Section>
    <Section n="02" title="Task definition" id="task">
      <p>The benchmark defines a finite language of eight byte-to-byte transformations. Each run randomly permutes the correspondence between the transformations and opaque symbols. The learner receives labelled input/output demonstrations and must identify which hidden transformation each symbol denotes.</p>
      <p>After identification, the learner applies sequences of two to five symbols to held-out inputs. The held-out input values and program compositions are generated independently of the demonstrations.</p>
      <div className="rp-equation">Observed demonstrations → primitive identification → composition → held-out execution → exact comparison</div>
      <p>The experiment therefore tests whether a recovered primitive mapping can be reused compositionally. It does not test whether the system can invent a useful language, choose its own ontology or discover arbitrary abstractions.</p>
    </Section>
    <Section n="03" title="Method and implementation" id="method">
      <p>The learner compares each symbol's demonstrations with a fixed hypothesis library of candidate transformations. Once a primitive mapping is identified, the system evaluates a program by applying the mapped transformations in sequence.</p>
      <p>The implementation separates the demonstration set from held-out program/input generation. This is essential: if the evaluation reuses the same input/output pairs or compositions, the benchmark would reward memorisation rather than composition.</p>
      <p>The runtime record describes eight primitives, 16 examples per primitive and 500 held-out programs. The exact experiment parameters and cycle-derived seed are retained by the research runtime.</p>
      <p><RepoLink path="docs/research/COMP-001-compositional-program-induction.md">Read the experiment specification</RepoLink>. <RepoLink path="docs/research/compositional-generalization.md">Read the methodological note</RepoLink>.</p>
    </Section>
    <Section n="04" title="Baseline and metrics" id="evaluation">
      <p>The documented baseline is exact-example lookup: it stores training input/output pairs but has no compositional rule for answering unseen multi-step programs. The baseline receives the same held-out queries.</p>
      <div className="rp-table-wrap"><table className="rp-table"><thead><tr><th>Measure</th><th>What it tests</th></tr></thead><tbody>
        <tr><td>Primitive identification</td><td>Whether each opaque symbol is mapped to the correct transformation.</td></tr>
        <tr><td>Exact program accuracy</td><td>Whether the composed output matches the benchmark's generated ground truth.</td></tr>
        <tr><td>Baseline accuracy</td><td>How often exact-example lookup answers the same held-out queries.</td></tr>
        <tr><td>Accuracy difference</td><td>The absolute difference between the learner and the documented baseline.</td></tr>
        <tr><td>Work performed</td><td>Primitive applications and hypothesis tests required by the method.</td></tr>
      </tbody></table></div>
      <p>A positive result against this baseline would be a first diagnostic, not a strong claim of general program induction. The baseline is intentionally limited and must be supplemented by search-based synthesis and learned baselines under equal compute budgets.</p>
    </Section>
    <Section n="05" title="Reproduction" id="reproduction">
      <p>Use Node.js 20 or later. The repository documents the following test command:</p>
      <div className="rp-equation">node --test tests/compositional-generalization.test.js</div>
      <p>The experiment entry point and parameters are recorded in the source repository. A publishable result should include the exact commit, runtime version, seed schedule, raw output, analysis script and the CI run that produced it.</p>
      <p><RepoLink path="engine/compositional-generalization.js">Inspect the implementation</RepoLink>. <RepoLink path="tests/compositional-generalization.test.js">Inspect the test suite</RepoLink>.</p>
    </Section>
    <Section n="06" title="Limitations and failure modes" id="limitations">
      <ul>
        <li>The transformation language is finite, symbolic and deliberately small.</li>
        <li>The learner selects from a known hypothesis library; the benchmark does not require inventing new primitives.</li>
        <li>Demonstrations are labelled and generated by the benchmark. Noisy, contradictory or incomplete demonstrations are not yet covered by the documented baseline.</li>
        <li>The exact-example lookup baseline is weak for compositional tasks. Beating it would not establish superiority over modern synthesis or learned methods.</li>
        <li>Success in an 8-bit transformation DSL does not establish natural-language reasoning, causal discovery, real-world transfer or general intelligence.</li>
      </ul>
    </Section>
    <Section n="07" title="Next experiments" id="next">
      <ol>
        <li>Increase compositional depth beyond the training distribution.</li>
        <li>Introduce noisy and incomplete demonstrations and measure calibrated abstention.</li>
        <li>Compare against search-based program synthesis under equal compute.</li>
        <li>Hold out primitive families, not only input values and program instances.</li>
        <li>Repeat across independent seeds and report uncertainty intervals.</li>
      </ol>
      <p className="rp-final-line">The narrow claim worth testing is whether explicit primitive identification supports reliable composition beyond the examples used to identify those primitives.</p>
    </Section>
  </ArticleFrame>;
}

function R001() {
  return <ArticleFrame code="VISHN-R001" title="Temporal outcome verification under incomplete evidence"
    image="/artwork/r001-evidence-timeline.svg" imageAlt="Simulated evidence obligations arriving over time before a closure decision, with a possible reversal or conflict."
    figureCaption="SYNTHETIC SCENARIO STRUCTURE · NOT MEASURED DATA"
    date="30 DECEMBER 2026"
    abstract="A synthetic benchmark compares five policies for deciding when an operation has enough evidence to be marked complete. It separates incorrect closure, false non-closure, verification latency and computational cost, then independently recomputes the reported aggregate metrics."
    status="The benchmark and an independently implemented evaluator are present in the repository. The default configuration describes 2,500 generated scenarios across five seeds. No policy winner or confirmatory performance result is claimed on this page because a versioned run artifact is not included in this publication.">
    <Section n="01" title="Problem statement" id="question">
      <p>Operational systems often treat a successful request, an acknowledgement or the arrival of one supporting record as evidence that work is complete. These signals can be insufficient. Evidence may arrive late, remain invalid, conflict with other records or be reversed after an initial observation.</p>
      <p>This study asks how different closure policies trade off premature completion, unnecessary delay and computational effort when evidence is incomplete or changes over time.</p>
    </Section>
    <Section n="02" title="Synthetic environment" id="environment">
      <p>The benchmark generates scenarios with an underlying operation outcome, one to three evidence obligations, evidence arrival times, validity flags, possible reversals and possible conflicts. Policies observe only the evidence available at a given simulated time. The evaluator retains the generated scenario truth.</p>
      <p>The default configuration uses five deterministic seeds, 500 scenarios per seed and a maximum observation horizon of eight time units: 2,500 scenarios in total. These are simulator parameters, not observations from customers or production systems.</p>
      <div className="rp-equation">Scenario = outcome + evidence obligations + arrival times + validity + reversal + conflict</div>
    </Section>
    <Section n="03" title="Policies compared" id="policies">
      <div className="rp-table-wrap"><table className="rp-table"><thead><tr><th>Policy</th><th>Decision rule</th><th>Purpose</th></tr></thead><tbody>
        <tr><td>Immediate</td><td>Closes as soon as the operation reports success.</td><td>Low-latency reference; exposes premature closure.</td></tr>
        <tr><td>Fixed delay</td><td>Waits for a fixed interval, then checks available evidence.</td><td>Tests whether a simple delay is sufficient.</td></tr>
        <tr><td>Event-driven</td><td>Checks when all named evidence has arrived or the horizon is reached.</td><td>Uses evidence arrival rather than a fixed timer.</td></tr>
        <tr><td>Model-based</td><td>Checks on evidence completion, a detected reversal or the horizon.</td><td>Responds to selected state changes.</td></tr>
        <tr><td>Evidence obligation</td><td>Requires all obligations to resolve and a defined observation window to elapse.</td><td>Tests a more conservative closure rule.</td></tr>
      </tbody></table></div>
      <p>The policy names describe benchmark implementations. They should not be read as complete implementations of the corresponding ideas in distributed systems or production workflow engines.</p>
    </Section>
    <Section n="04" title="Metrics and independent evaluation" id="metrics">
      <p>The benchmark reports four operational dimensions:</p>
      <ul>
        <li><strong>Incorrect closure rate:</strong> the share of scenarios closed when the generated ground truth does not satisfy the benchmark's completion condition.</li>
        <li><strong>False non-closure rate:</strong> the share of scenarios left open when the generated completion condition is satisfied.</li>
        <li><strong>Mean verification latency:</strong> the average simulated time at which a policy makes its closure decision.</li>
        <li><strong>Computational cost units:</strong> a fixed per-policy accounting convention used to compare relative work in this simulator.</li>
      </ul>
      <p>The separate evaluator reconstructs scenarios from the registered seeds and configuration, independently reimplements policy scoring, checks that all registered policies are present and recomputes aggregate metrics and Wilson intervals. It verifies metric integrity; it does not establish that the simulator is realistic or that one policy is operationally superior.</p>
      <p><RepoLink path="research/r001-temporal-verification/benchmark.js">Inspect the benchmark</RepoLink>. <RepoLink path="research/r001-temporal-verification/independent-evaluator.js">Inspect the independent evaluator</RepoLink>. <RepoLink path="tests/r001-temporal-verification.test.js">Inspect the tests</RepoLink>.</p>
    </Section>
    <Section n="05" title="What this design can and cannot establish" id="limits">
      <p>The design can expose how the five coded policies behave under the generated combinations of evidence arrival, invalid evidence, reversals and conflicts. It can also detect disagreement between the benchmark's aggregate output and a separate implementation of the same scoring rules.</p>
      <p>It cannot establish that the scenario generator captures real business processes, that its event probabilities are calibrated, that the policy ranking transfers to other domains or that independent metric recomputation validates the underlying model. Both implementations still share the written benchmark specification and scenario assumptions.</p>
      <p>In particular, the computational cost units are an ordinal accounting convention, not measured CPU time, cloud spend or wall-clock latency.</p>
    </Section>
    <Section n="06" title="Required next work" id="next">
      <ol>
        <li>Publish a versioned raw run artifact with the exact commit, seed schedule and configuration.</li>
        <li>Inspect generated scenarios and test edge cases, including empty or contradictory obligations and reversals at boundary times.</li>
        <li>Report policy metrics with uncertainty intervals and per-seed breakdowns, not only pooled averages.</li>
        <li>Vary the scenario generator and perform sensitivity analysis instead of treating one set of arbitrary probabilities as representative.</li>
        <li>Compare with stronger domain-specific closure policies and a human-reviewed reference process.</li>
        <li>Invite an independent rerun using the published code and configuration.</li>
      </ol>
      <p className="rp-final-line">The benchmark is a test harness for a question about evidence and completion. It is not evidence that the question has been solved.</p>
    </Section>
  </ArticleFrame>;
}

function EvidenceGatedEvolution() {
  return <ArticleFrame code="RESEARCH NOTE / 002" title="Evidence-gated evolution of operational decision policies"
    image="/artwork/evolution-gate.svg" imageAlt="Verified outcomes feed bounded candidate search, holdout evaluation and a separate authorised promotion decision."
    figureCaption="PROPOSED CONTROL FLOW · NOT AN AUTONOMOUS DEPLOYMENT"
    date="30 DECEMBER 2026"
    abstract="This engineering research note describes a bounded prototype for proposing policy-threshold changes from verified operational outcomes. It separates candidate search from live-policy promotion and identifies the evaluation needed before any improvement claim is justified."
    status="Prototype implementation. The documented system can search a bounded threshold neighbourhood and archive candidates, but it has not established a validated improvement on a preregistered operational dataset. It does not rewrite its own source code, train a new model or autonomously promote a candidate.">
    <Section n="01" title="Research question" id="question">
      <p>Can a business-operations system improve a bounded decision policy from verified outcomes while preventing the learner from certifying its own improvement or silently changing deployed behaviour?</p>
      <p>The question separates two problems that are often conflated: generating a candidate that appears better on recorded data, and establishing that the candidate generalises well enough to justify promotion.</p>
    </Section>
    <Section n="02" title="Prototype boundary" id="prototype">
      <p>The current module accepts operational outcome records only when attribution, provenance and verification are explicit. It searches a bounded neighbourhood of policy thresholds and can include archived parent policies as candidate starting points.</p>
      <p>Candidates are scored using balanced accuracy subject to a false-positive-rate constraint. The prototype checks that training and holdout evidence references are disjoint. It returns a candidate and an archive record tagged with the evaluator version; it does not mutate the live policy or grant execution authority.</p>
      <p>This is bounded policy search. It is not source-code rewriting, neural-network training, open-ended self-modification or continuous online learning.</p>
      <p><RepoLink path="docs/research/evidence-gated-operational-evolution.md">Read the implementation and research record</RepoLink>.</p>
    </Section>
    <Section n="03" title="Falsifiable hypothesis" id="hypothesis">
      <blockquote>On a preregistered, temporally separated operational dataset, bounded archive-based threshold evolution improves holdout balanced accuracy over the incumbent policy while respecting a predeclared false-positive-rate ceiling.</blockquote>
      <p>The hypothesis must be rejected if the effect threshold is missed, the false-positive ceiling is exceeded, gains disappear under temporal or customer-level splits, or the result cannot be reproduced from the recorded data, evaluator version and candidate archive.</p>
      <p>The current prototype does not establish this hypothesis. The statement is a proposed test, not a result.</p>
    </Section>
    <Section n="04" title="Evaluation protocol" id="protocol">
      <ol>
        <li>Freeze the schema, outcome definitions, evaluator version and metric thresholds before examining holdout results.</li>
        <li>Split by time and, where applicable, customer or workspace to reduce leakage.</li>
        <li>Compare the incumbent policy, random search, local grid search and archive-seeded search under equal evaluation budgets.</li>
        <li>Report balanced accuracy, precision, recall, false-positive rate, calibration, coverage, subgroup performance, latency and compute cost.</li>
        <li>Ablate archive seeding, mutation radius, verification filtering and evidence-reference disjointness.</li>
        <li>Repeat across seeds and report uncertainty intervals.</li>
        <li>Preserve every candidate, rejection, input hash, evaluator version and test result.</li>
      </ol>
    </Section>
    <Section n="05" title="Related work and novelty boundary" id="prior-work">
      <p>Evolutionary search, candidate archives, holdout evaluation and guarded promotion are established ideas. The current implementation is an engineering adaptation, not a claim of a novel algorithm.</p>
      <ul className="rp-references">
        <li>Zhang et al., <a href="https://arxiv.org/abs/2505.22954" target="_blank" rel="noreferrer">Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents</a>.</li>
        <li>Novikov et al., <a href="https://arxiv.org/abs/2506.13131" target="_blank" rel="noreferrer">AlphaEvolve: A coding agent for scientific and algorithmic discovery</a>.</li>
        <li>Iacob et al., <a href="https://arxiv.org/abs/2606.26294" target="_blank" rel="noreferrer">The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators</a>.</li>
      </ul>
      <p>These works are precedents, not results reproduced by Vishn. Any future novelty claim must identify a specific mechanism that adds measurable value beyond relevant baselines.</p>
    </Section>
    <Section n="06" title="Limitations and safeguards" id="limitations">
      <ul>
        <li>Reference disjointness does not prove that the upstream holdout-generation process is independent.</li>
        <li>Historical operational labels may be biased, delayed, incomplete or inconsistently verified.</li>
        <li>A fixed evaluator can be gamed or become stale as operating conditions change.</li>
        <li>Threshold improvements may not transfer across customers, time periods or changing base rates.</li>
        <li>Candidate promotion remains separate, externally authorised and reversible.</li>
        <li>No continuous scheduler, production business connector or autonomous source-code modification is implied.</li>
      </ul>
    </Section>
    <Section n="07" title="Conclusion" id="conclusion">
      <p>The useful contribution at this stage is an explicit separation between verified feedback, bounded candidate search, independent evaluation and authorised promotion. The prototype creates a place to test that separation; it does not yet demonstrate that the resulting policy is better.</p>
      <p className="rp-final-line">A system should be allowed to propose its improvement. It should not be allowed to certify that improvement by itself.</p>
    </Section>
  </ArticleFrame>;
}

export function ResearchArticlePage({ slug }: { slug: string }) {
  if (slug === 'comp-001') return <Comp001/>;
  if (slug === 'r001') return <R001/>;
  if (slug === 'evidence-gated-evolution') return <EvidenceGatedEvolution/>;
  return null;
}  const artworkVariant = code.includes('COMP') ? 'correlation' : code.includes('R001') ? 'evidence' : 'instrument';

