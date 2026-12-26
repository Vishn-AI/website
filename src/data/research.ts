export type StudyStatus = 'Executed' | 'Semantic study' | 'Incomplete pilot';

export interface Study {
  id: string;
  title: string;
  area: string;
  status: StudyStatus;
  question: string;
  method: string;
  result: string;
  limit: string;
}

export const studies: Study[] = [
  {
    id: 'EXP-002',
    title: 'Evidence-bound operational decisions',
    area: 'Reliable action',
    status: 'Executed',
    question: 'If a system may only act when its evidence meets an explicit threshold, how often does it act wrongly, and what does that restraint cost?',
    method: '50 deterministic seeds × 1,000 synthetic cases from a decision simulator.',
    result: 'Correct decisions: 81.428%. False authorisation: 0%. False blocking: 18.572%.',
    limit: 'The zero false-authorisation result follows from simulator assumptions. It is not a real-world safety guarantee. Conservative blocking reduces throughput.',
  },
  {
    id: 'EXP-003',
    title: 'Bitemporal authority selection',
    area: 'Representation & memory',
    status: 'Semantic study',
    question: 'When records arrive late or out of order, does tracking both when a fact was true and when it was recorded select the correct authoritative state?',
    method: 'Six constructed histories compared against latest-arrival and authority-only baselines.',
    result: 'The bitemporal authority method selected the expected state in 6 of 6 constructed histories, against 5 of 6 and 4 of 6 for the baselines.',
    limit: 'Six semantic counterexamples, not a statistical performance estimate. Bitemporal databases are established prior art; this is not a novelty claim.',
  },
  {
    id: 'EXP-004',
    title: 'Correlated evidence and false independence',
    area: 'Reasoning under uncertainty',
    status: 'Executed',
    question: 'When several reports share a common source, does grouping them by provenance prevent a system from counting the same evidence twice?',
    method: '100 seeds × 1,000 cases at each copying probability in a synthetic evidence generator.',
    result: 'Provenance grouping improved accuracy under strong copying (87.6% vs 77.9%) but reduced it when reports were independent (92.3% vs 97.2%).',
    limit: 'The result is limited to the synthetic evidence generator and its assumptions.',
  },
  {
    id: 'EXP-006',
    title: 'Temporal provenance under operational faults',
    area: 'Reliable action',
    status: 'Incomplete pilot',
    question: 'Does tracking the provenance of state over time reduce invalid actions and false completions when operational systems fail?',
    method: 'G1 pilot against a bitemporal baseline. Six planned fault types are not yet implemented.',
    result: 'The provenance-aware method matched the baseline on invalid actions (4.60%) and false completions (2.45%) but abstained on 14.95% of cases versus 0%.',
    limit: 'It underperformed once abstention is counted. The pilot is incomplete and should not be read as a finding.',
  },
];

export const areas = [
  {
    key: 'memory',
    title: 'Representation & memory',
    question: 'What does a system know, and since when?',
    body: 'Explicit state with provenance, time and uncertainty. Knowledge should remain inspectable as it changes, and a correction should never silently erase what came before.',
    image: '/images/area-memory.png',
  },
  {
    key: 'reasoning',
    title: 'Reasoning under uncertainty',
    question: 'How does it reach a conclusion?',
    body: 'Competing hypotheses, counterexamples and correlated evidence. We test whether a conclusion survives when the evidence behind it is weaker than it looks.',
    image: '/images/area-reasoning.png',
  },
  {
    key: 'coordination',
    title: 'Coordination',
    question: 'How should specialised workers divide a task?',
    body: 'Bounded roles with declared inputs, outputs and permissions. Coordination is judged by whether the combined result is checkable, not by how many agents took part.',
    image: '/images/area-coordination.png',
  },
  {
    key: 'evaluation',
    title: 'Evaluation',
    question: 'How would we know if it worked?',
    body: 'Baselines chosen before results, held-out cases and failure analysis. A passing test shows only that specified behaviour passed on tested inputs.',
    image: '/images/area-evaluation.png',
  },
];
