import test from 'node:test';
import assert from 'node:assert/strict';
import { createDecision, exportMarkdown, gradeFor, scoreDecision } from '../src/core.js';

test('createDecision trims empty list items and clamps confidence', () => {
  const decision = createDecision({ confidence: 140, evidence: [' proof ', '', '  '] });
  assert.equal(decision.confidence, 100);
  assert.deepEqual(decision.evidence, ['proof']);
});

test('scoreDecision rewards evidence and tests', () => {
  const weak = scoreDecision({ title: 'x', evidence: [], assumptions: ['maybe'], risks: [], tests: [], confidence: 90 });
  const strong = scoreDecision({
    title: 'x',
    context: 'A concrete decision with enough surrounding detail to be judged responsibly.',
    evidence: ['one', 'two', 'three'],
    assumptions: ['one'],
    risks: ['risk'],
    tests: ['test one', 'test two'],
    confidence: 60
  });

  assert.ok(strong.clarity > weak.clarity);
  assert.equal(strong.grade, 'clear');
});

test('scoreDecision warns when assumptions outrun proof', () => {
  const score = scoreDecision({
    evidence: ['one observation'],
    assumptions: ['a', 'b', 'c'],
    risks: [],
    tests: [],
    confidence: 50
  });

  assert.match(score.recommendation, /assumption/i);
});

test('gradeFor maps scores into expected bands', () => {
  assert.equal(gradeFor(10), 'too vague');
  assert.equal(gradeFor(40), 'foggy');
  assert.equal(gradeFor(70), 'testable');
  assert.equal(gradeFor(95), 'clear');
});

test('exportMarkdown includes score and all sections', () => {
  const markdown = exportMarkdown({ title: 'Launch?', evidence: ['Users asked'], tests: ['Landing page'] });
  assert.match(markdown, /Decision brief: Launch\?/);
  assert.match(markdown, /## Evidence/);
  assert.match(markdown, /Clarity:/);
});
