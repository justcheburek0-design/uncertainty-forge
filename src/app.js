import { DEFAULT_DECISION, SAMPLE_DECISION, createDecision, exportMarkdown, scoreDecision } from './core.js';

const STORAGE_KEY = 'uncertainty-forge:v1';
const $ = (id) => document.getElementById(id);

const fields = {
  title: $('title'),
  context: $('context'),
  confidence: $('confidence'),
  evidence: $('evidence'),
  assumptions: $('assumptions'),
  risks: $('risks'),
  tests: $('tests')
};

const splitLines = (value) => value.split('\n').map((line) => line.trim()).filter(Boolean);
const joinLines = (items) => (items || []).join('\n');

function readDecision() {
  return createDecision({
    title: fields.title.value,
    context: fields.context.value,
    confidence: Number(fields.confidence.value),
    evidence: splitLines(fields.evidence.value),
    assumptions: splitLines(fields.assumptions.value),
    risks: splitLines(fields.risks.value),
    tests: splitLines(fields.tests.value)
  });
}

function writeDecision(decision) {
  fields.title.value = decision.title || '';
  fields.context.value = decision.context || '';
  fields.confidence.value = decision.confidence ?? DEFAULT_DECISION.confidence;
  fields.evidence.value = joinLines(decision.evidence);
  fields.assumptions.value = joinLines(decision.assumptions);
  fields.risks.value = joinLines(decision.risks);
  fields.tests.value = joinLines(decision.tests);
  render();
}

function render() {
  const decision = readDecision();
  const score = scoreDecision(decision);

  $('confidenceValue').value = decision.confidence;
  $('clarityScore').textContent = score.clarity;
  $('grade').textContent = score.grade;
  $('recommendation').textContent = score.recommendation;
  $('pressure').textContent = score.pressure;
  $('missing').textContent = score.missing.length ? score.missing.join(', ') : 'nothing obvious';
  $('evidenceCount').textContent = score.counts.evidence;
  $('assumptionCount').textContent = score.counts.assumptions;
  $('riskCount').textContent = score.counts.risks;
  $('testCount').textContent = score.counts.tests;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(decision));
}

function showToast(message) {
  $('toast').textContent = message;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => ($('toast').textContent = ''), 2200);
}

async function copyBrief() {
  const markdown = exportMarkdown(readDecision());
  try {
    await navigator.clipboard.writeText(markdown);
    showToast('Brief copied. Paste it wherever you plan your next move.');
  } catch {
    showToast('Clipboard blocked by browser. Download the brief instead.');
  }
}

function downloadBrief() {
  const markdown = exportMarkdown(readDecision());
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'decision-brief.md';
  link.click();
  URL.revokeObjectURL(url);
  showToast('Markdown brief downloaded.');
}

function resetDecision() {
  if (!confirm('Reset this decision?')) return;
  localStorage.removeItem(STORAGE_KEY);
  writeDecision(createDecision({ title: '', context: '', confidence: 45 }));
  showToast('Reset done. Fresh forge.');
}

function loadInitialDecision() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return createDecision(SAMPLE_DECISION);

  try {
    return createDecision(JSON.parse(saved));
  } catch {
    return createDecision(SAMPLE_DECISION);
  }
}

for (const field of Object.values(fields)) {
  field.addEventListener('input', render);
}

$('loadSample').addEventListener('click', () => {
  writeDecision(createDecision(SAMPLE_DECISION));
  showToast('Sample loaded. Tweak it into your real decision.');
});
$('copyBrief').addEventListener('click', copyBrief);
$('downloadBrief').addEventListener('click', downloadBrief);
$('reset').addEventListener('click', resetDecision);

writeDecision(loadInitialDecision());
