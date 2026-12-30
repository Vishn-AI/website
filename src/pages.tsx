import { ResearchPublicationIndex } from './ResearchPublicationIndex';
const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;
const Label = ({ children }: { children: string }) => <p className="eyebrow">{children}</p>;

export function ResearchPage() {
  const researchArt = {
    capabilities: '/artwork/research-capability-map.svg',
    state: '/artwork/research-state-dynamics.svg',
    kernel: '/artwork/research-kernel-loop.svg',
    intervention: '/artwork/research-intervention-study.svg',
  };
  return <div className="research-editorial">
    <section className="research-index-hero">
      <div className="research-index-hero-inner">
        <div className="research-index-copy">
          <Label>VISHN / RESEARCH</Label>
          <h1>Understanding the systems that make intelligence dependable.</h1>
          <p>We investigate how intelligent systems represent the world, learn from evidence, reason under uncertainty and act without losing track of what is true. Our work moves between mathematical questions, executable systems and controlled evaluation.</p>
          <div className="research-index-links"><a href="#programmes">Explore research <Arrow/></a><a href="#publications">Read our work <Arrow/></a></div>
        </div>
        <div className="research-index-art" aria-label="Archival scientific illustrations arranged as an editorial collage">
          <div className="research-index-art-paper research-index-art-paper-a"></div>
          <div className="research-index-art-paper research-index-art-paper-b"></div>
          <img className="research-index-art-chart" src={researchArt.capabilities} alt="" />
          <img className="research-index-art-botanical" src={researchArt.state} alt="" />
          <img className="research-index-art-shell" src={researchArt.kernel} alt="" />
          <div className="research-index-art-grid"></div>
        </div>
      </div>
      <div className="research-index-foot"><span>MATHEMATICAL FOUNDATIONS / ADAPTATION / REASONING / CONTROL</span><span>INDEPENDENT RESEARCH</span></div>
    </section>

    <section className="research-index-intro">
      <div className="research-index-intro-inner">
        <Label>OUR RESEARCH</Label>
        <div><h2>Intelligence is not one capability.</h2><p>It is a collection of interacting processes: forming representations, retaining useful information, deciding what to investigate, coordinating work and checking whether an action changed the world as expected. We study these processes separately and as parts of a larger system.</p></div>
      </div>
    </section>

    <section className="research-index-section" id="programmes">
      <div className="research-index-section-head">
        <div><Label>RESEARCH PROGRAMMES</Label><h2>Questions that guide the work.</h2></div>
        <p>Each programme defines a research direction. Projects and publications below show the current state of the work; a programme description is not a claim that every question has been solved.</p>
      </div>
      <div className="research-programme-cards">
        <article className="research-programme-card">
          <div className="research-programme-image research-programme-image--math"><img src={researchArt.capabilities} alt="Original diagram of interacting capability domains" loading="lazy"/></div>
          <div className="research-programme-card-copy"><span>PROGRAMME / VAI-GIR · AGENDA 0.1</span><h3>General intelligence</h3><p>Investigate representation, reasoning, memory, learning, planning, coordination, tool use and scientific research across task families. Progress requires held-out evaluation, competent baselines, comparable budgets and independent review.</p><a href="#directions">Read the programme <Arrow/></a></div>
        </article>
        <article className="research-programme-card">
          <div className="research-programme-image research-programme-image--formal"><img src={researchArt.state} alt="Original state transition and invariant diagram" loading="lazy"/><div className="research-geometric-plate" aria-hidden="true"><i/><i/><i/><b/><b/></div></div>
          <div className="research-programme-card-copy"><span>FORMAL SYSTEMS / CED-001 · V0.1</span><h3>Computational existence and dynamics</h3><p>A bounded declarative formalism for typed entities, relations, state, guarded transitions and invariants, with a deterministic reference interpreter and conformance tests. Its current scope is finite and executable.</p><a href="#programmes">Inspect specification and runtime <Arrow/></a></div>
        </article>
        <article className="research-programme-card">
          <div className="research-programme-image research-programme-image--kernel"><img src={researchArt.kernel} alt="Research kernel execution and verification cycle" loading="lazy"/></div>
          <div className="research-programme-card-copy"><span>RESEARCH INFRASTRUCTURE / VSK-001</span><h3>A verifiable research kernel</h3><p>An executable prototype for objective-bearing task graphs, bounded planner proposals, allowlisted capabilities, independent verification and a hash-linked evidence ledger. It does not yet write arbitrary code, deploy itself or improve without external research components.</p><a href="#programmes">Inspect the seed kernel <Arrow/></a></div>
        </article>
        <article className="research-programme-card">
          <div className="research-programme-image research-programme-image--control"><img src={researchArt.state} alt="Evidence obligations arriving over simulated time before a closure decision" loading="lazy"/></div>
          <div className="research-programme-card-copy"><span>TEMPORAL VERIFICATION / VISHN-R001</span><h3>Outcome verification under incomplete evidence</h3><p>A deterministic benchmark compares five policies for closing an operation when evidence arrives late, conflicts or may be reversed. A separate evaluator recomputes aggregate metrics. The published record makes no claim that one policy wins.</p><a href="/research/r001">Read the benchmark note <Arrow/></a></div>
        </article>
      </div>
    </section>

    <section className="research-featured-study" id="focal-study">
      <div className="research-featured-study-inner">
        <div className="research-featured-study-copy">
          <Label>CURRENT FOCAL STUDY / EXP-005</Label>
          <p className="research-featured-status"><i/> G0 · Formalisation and simulator development</p>
          <h2>When does a decision stop being safe to execute?</h2>
          <p>A decision may be correct when it is made and unsafe by the time it is executed. Evidence may be corrected, authority may be revoked and resources may change between validation and an external effect. We are formalising this interval and asking what a system can guarantee across it.</p>
          <a href="/research/exp-005">Read the working paper <Arrow/></a>
        </div>
        <figure className="research-featured-study-figure"><img src="/artwork/validation-to-effect-gap.svg" alt="Conceptual timeline of a decision, validation, an intervening change, an external effect and a later verification"/><figcaption><span>THE VALIDATION-TO-EFFECT GAP</span><span>CONCEPTUAL MODEL · NOT EXPERIMENTAL DATA</span></figcaption></figure>
      </div>
      <div className="research-featured-study-boundary"><strong>What exists today.</strong> A deterministic synthetic development simulator and unit tests exist for an earlier mechanism comparison. The harness does not yet schedule changes between final validation and effect, model target-side atomic commits or test the race described here. The proposed Decision Validity Envelope is not a novelty claim; its prior art includes transaction validation, leases, fencing tokens, capability security and time-of-check/time-of-use mitigation.</div>
    </section>

    <section className="research-index-section" id="publications">
      <div className="research-index-section-head">
        <div><Label>PUBLICATIONS &amp; RESEARCH NOTES</Label><h2>Work in progress, made inspectable.</h2></div>
        <p>We publish at the stage a project has reached. Proposals, semantic studies, working papers and executed evaluations are labelled distinctly.</p>
      </div>
      <ResearchPublicationIndex />
      
    </section>

    <section className="research-directions-band" id="directions">
      <div className="research-directions-inner">
        <div><Label>RESEARCH DIRECTIONS</Label><h2>From information to accountable action.</h2></div>
        <div className="research-direction-grid">
          <article><span>01 / REPRESENTATION</span><h3>State, memory and provenance</h3><p>Represent observations, source lineage, valid time, authority, uncertainty, commitments, decisions and outcomes. Preserve corrections and contradictions rather than flattening them into one value.</p></article>
          <article><span>02 / DECISION &amp; CONTROL</span><h3>Evidence and information acquisition</h3><p>Determine when evidence is sufficient to act, when more information is needed, when authorisation is required and when the correct decision is to defer.</p></article>
          <article><span>03 / COORDINATION</span><h3>Decomposition and specialist work</h3><p>Test whether specialist decomposition improves quality, reliability or cost against competent single-worker and deterministic baselines.</p></article>
          <article><span>04 / EXECUTION</span><h3>Partial effects and recovery</h3><p>Specify behaviour under retries, duplicate delivery, timeouts, process restarts and ambiguous receipts. An acknowledgement is not proof that external state changed.</p></article>
          <article><span>05 / VERIFICATION</span><h3>Postconditions and accountability</h3><p>Identify what independent evidence establishes that an action achieved its intended result. Preserve unknown outcomes and prevent false completion claims.</p></article>
          <article><span>06 / ADAPTATION</span><h3>Learning under constraints</h3><p>Measure improvement under changed conditions while preserving safety limits, calibration, rollback and a stable incumbent policy.</p></article>
        </div>
      </div>
    </section>

    <section className="research-index-section research-evaluation" id="evaluation">
      <div className="research-index-section-head">
        <div><Label>EVALUATION STANDARDS</Label><h2>Evidence before assertion.</h2></div>
        <p>Every claim identifies the system version, question, protocol, baseline, measured outcome and known boundary. Evaluation is designed to expose failure, not decorate a successful demonstration.</p>
      </div>
      <div className="research-evaluation-grid">
        {[
          ['G0','Specification','Define the question, prior art, assumptions, hypotheses and a frozen protocol.'],
          ['G1','Implementation','Publish executable code, tests, schemas and a reproducible environment.'],
          ['G2','Controlled evaluation','Use competent baselines, repeated trials, uncertainty estimates and error analysis.'],
          ['G3','Independent replication','Invite an independent rerun or implementation of the method.'],
          ['G4','Operational validation','Test under governed use and verify outcomes in the relevant environment.'],
          ['G5','Public claim','State only what the accumulated evidence supports.']
        ].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
      </div>
      <p className="research-evaluation-note">A passing unit test is not scientific validation. A synthetic experiment is not customer evidence. A successful demonstration is not proof of autonomy. Safety, correctness, evidence quality, recovery, latency, human burden and cost remain separately visible.</p>
    </section>

    <section className="research-index-bottom">
      <div><Label>RESEARCH INTEGRITY</Label><h2>No claim outruns its evidence.</h2></div>
      <div><p>Novelty requires comparison with the closest prior work, not a new name for a known combination. Comparative claims require competent baselines, comparable tools and budgets, held-out tasks, repeated trials and uncertainty estimates.</p><p>Vishn does not claim parity with leading AI systems, general intelligence or scientific priority. Negative findings and protocol deviations remain part of the record.</p><a href="/research#evaluation">Read the research programme and publication standards <Arrow/></a></div>
    </section>
  </div>;
}
export function CompanyPage() {
  return <><title>Company / Vishn</title>
    <section className="subhero wrap"><Label>VISHN / COMPANY</Label><h1>Independent research and engineering.</h1><p className="subhero-deck">Vishn is an independent research and engineering organisation focused on intelligent systems. Its work combines formal investigation, implementation and empirical evaluation.</p></section>
    <section className="wrap section company-grid"><div><Label>POSITION</Label><h2>Build what can be examined.</h2></div><div><p>We study how intelligent systems represent information, form decisions, coordinate work and act under changing conditions. We publish the specifications, implementations and evaluations needed to examine those claims.</p><p>The work is judged by the quality of its questions, the precision of its methods and the strength of independently inspectable evidence.</p></div></section>
    <section className="thesis-band"><div className="wrap thesis-grid"><Label>WORKING PRINCIPLES</Label><div className="principles">{[['Traceable evidence','Every result retains its assumptions, source and limitations.'],['Comparative evaluation','Claims are tested against explicit, competent baselines.'],['Verified execution','A successful call is not completion until the postcondition is checked.'],['Visible uncertainty','Failures, unknown outcomes and inconclusive results remain in the record.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
  </>;
}

export function ContactPage() {
  return <><title>Contact / Vishn</title>
    <section className="subhero wrap contact-hero">
      <Label>CONTACT / VISHN</Label>
      <h1>Good work begins with a precise question.</h1>
      <p className="subhero-deck">We welcome technical scrutiny, reproducibility reports and thoughtful collaboration. Start with the relevant research question, system or public record. Please do not send confidential material through public channels.</p>
    </section>
    <section className="wrap contact-editorial">
      <article className="contact-feature">
        <Label>RESEARCH / COLLABORATION</Label>
        <h2>Examine a claim. Reproduce a result. Challenge an assumption.</h2>
        <p>For a research discussion, identify the programme or experiment, cite the relevant version and describe the result or assumption you want to examine. Reproducibility reports, technical criticism and well-defined extensions are welcome.</p>
        <a className="contact-primary-link" href="/research#publications/issues">Discuss the research in public <Arrow/></a>
        <p className="contact-channel-note">Research issues are public. Do not include private contact details, credentials, customer records or unpublished material.</p>
      </article>
      <div className="contact-pathways">
        <article>
          <Label>01 / ENGINEERING</Label>
          <h2>Report a reproducible issue.</h2>
          <p>For implementation defects, include the affected component, version, expected behaviour and a minimal reproducible example.</p>
          <a href="https://github.com/Vishn-AI/VishnAI/issues">Vishn engineering issues <Arrow/></a>
        </article>
        <article>
          <Label>02 / SYSTEMS</Label>
          <h2>Evaluate an operational workflow.</h2>
          <p>Explore the public evaluation with synthetic records only. It is not approved for confidential company data and does not provide live business integrations or external execution.</p>
          <a href="https://vidh.pages.dev/">Open the public workspace <Arrow/></a>
          <a href="https://discord.gg/g2ZrucgvT">Report a product issue <Arrow/></a>
        </article>
        <article>
          <Label>03 / PUBLIC WORK</Label>
          <h2>Inspect the research record.</h2>
          <p>Read the research programme, inspect the implementation and compare the published claims with the available evidence.</p>
          <a href="/research#publications">Research repository <Arrow/></a>
        </article>
      </div>
    </section>
    <section className="contact-boundary"><div className="wrap boundary-grid"><div><Label>SAFE COMMUNICATION</Label><h2>Keep sensitive information out of public channels.</h2></div><div><p>GitHub issues and discussions are public. Do not submit customer records, financial data, credentials, access tokens, private correspondence or confidential commercial information. A public repository is not a secure support channel.</p><p>Commercial enquiries, agreements and customer-data arrangements must be handled by an authorised adult through an appropriate private channel. No private customer-data intake is provided here.</p></div></div></section>
  </>;
}

export function NotFoundPage() { return <><title>Not found / Vishn</title><section className="subhero wrap"><Label>404 / NOT FOUND</Label><h1>This page does not exist.</h1><a className="button button-dark" href="/">Return home <Arrow /></a></section></>; }
