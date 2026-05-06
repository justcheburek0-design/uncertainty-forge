export const DEFAULT_DECISION = Object.freeze({
  title: 'Should I build this idea now?',
  context: '',
  confidence: 45,
  evidence: [],
  assumptions: [],
  risks: [],
  tests: []
});

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const nonEmpty = (items = []) => items.map(String).map((item) => item.trim()).filter(Boolean);

export function createDecision(overrides = {}) {
  return {
    ...DEFAULT_DECISION,
    ...overrides,
    evidence: nonEmpty(overrides.evidence ?? DEFAULT_DECISION.evidence),
    assumptions: nonEmpty(overrides.assumptions ?? DEFAULT_DECISION.assumptions),
    risks: nonEmpty(overrides.risks ?? DEFAULT_DECISION.risks),
    tests: nonEmpty(overrides.tests ?? DEFAULT_DECISION.tests),
    confidence: clamp(Number(overrides.confidence ?? DEFAULT_DECISION.confidence), 0, 100)
  };
}

export function scoreDecision(rawDecision) {
  const decision = createDecision(rawDecision);
  const evidence = decision.evidence.length;
  const assumptions = decision.assumptions.length;
  const risks = decision.risks.length;
  const tests = decision.tests.length;

  const evidenceScore = clamp(evidence * 14, 0, 42);
  const testScore = clamp(tests * 16, 0, 32);
  const riskAwarenessScore = clamp(risks * 7, 0, 14);
  const contextScore = decision.context.trim().length >= 80 ? 12 : decision.context.trim().length >= 25 ? 7 : 0;
  const assumptionPenalty = clamp(assumptions * 8, 0, 32);
  const confidencePenalty = decision.confidence > 80 && evidence < 2 ? 14 : decision.confidence < 25 && tests === 0 ? 8 : 0;

  const clarity = clamp(
    Math.round(evidenceScore + testScore + riskAwarenessScore + contextScore - assumptionPenalty - confidencePenalty),
    0,
    100
  );

  return {
    clarity,
    grade: gradeFor(clarity),
    counts: { evidence, assumptions, risks, tests },
    recommendation: recommend({ clarity, evidence, assumptions, risks, tests, confidence: decision.confidence }),
    pressure: pressureLevel({ assumptions, risks, tests, confidence: decision.confidence }),
    missing: missingPieces({ evidence, assumptions, risks, tests, context: decision.context })
  };
}

export function gradeFor(score) {
  if (score >= 80) return 'clear';
  if (score >= 55) return 'testable';
  if (score >= 30) return 'foggy';
  return 'too vague';
}

export function recommend({ clarity, evidence, assumptions, risks, tests, confidence }) {
  if (evidence === 0) return 'Find one concrete observation before deciding.';
  if (assumptions > evidence + tests) return 'Convert the biggest assumption into a small test.';
  if (risks > 0 && tests === 0) return 'Design a low-cost test that can fail safely.';
  if (confidence > 85 && clarity < 55) return 'Lower certainty or gather proof — confidence is ahead of evidence.';
  if (clarity >= 80) return 'Decide and commit to the next visible step.';
  if (clarity >= 55) return 'Run the smallest test and review the result.';
  return 'Narrow the question until one next action becomes obvious.';
}

export function pressureLevel({ assumptions, risks, tests, confidence }) {
  const pressure = assumptions * 2 + risks * 2 - tests + (confidence > 80 ? 2 : 0);
  if (pressure >= 9) return 'high';
  if (pressure >= 4) return 'medium';
  return 'low';
}

export function missingPieces({ evidence, assumptions, risks, tests, context }) {
  const missing = [];
  if (!context || context.trim().length < 25) missing.push('context');
  if (evidence === 0) missing.push('evidence');
  if (assumptions === 0) missing.push('assumptions');
  if (risks === 0) missing.push('risks');
  if (tests === 0) missing.push('tests');
  return missing;
}

export function exportMarkdown(rawDecision) {
  const decision = createDecision(rawDecision);
  const score = scoreDecision(decision);
  const list = (items) => nonEmpty(items).map((item) => `- ${item}`).join('\n') || '- —';

  return `# Decision brief: ${decision.title || 'Untitled'}

## Context
${decision.context || '—'}

## Score
- Clarity: ${score.clarity}/100 (${score.grade})
- Pressure: ${score.pressure}
- Recommendation: ${score.recommendation}

## Evidence
${list(decision.evidence)}

## Assumptions
${list(decision.assumptions)}

## Risks
${list(decision.risks)}

## Small tests
${list(decision.tests)}
`;
}

export const SAMPLE_DECISION = Object.freeze(createDecision({
  title: 'Should I spend today building a tiny product instead of planning more?',
  context: 'I have one day. The goal is to create something useful, demoable, and honest: a product that helps turn uncertainty into action without pretending to know more than it does.',
  confidence: 64,
  evidence: [
    'Small local-first tools can be finished and verified in one focused session.',
    'Decision paralysis usually improves when assumptions become explicit.'
  ],
  assumptions: [
    'A solo builder will accept a simple offline app if it feels polished.',
    'A deterministic score is useful even without AI.'
  ],
  risks: [
    'The score could feel fake if the rules are hidden.',
    'Too many fields could slow the user down.'
  ],
  tests: [
    'Build the core scoring as plain functions and test it.',
    'Use the sample decision to check whether the recommendation feels sane.'
  ]
}));
