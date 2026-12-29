/**
 * NCGA-101 Certificate Studio Browser UI Controller
 * Strictly CSP-safe: zero innerHTML, zero inline style mutations, zero external calls.
 */

import {
  EMBEDDED_PRACTICE_QUESTIONS,
  PASS_THRESHOLD_PCT,
  validateExamBank,
  computeBankDigest,
  sampleQuestions,
  gradeExamSubmission,
  buildVerificationReceipt,
  generateCertificateSvg
} from './cert-core.mjs';

const state = {
  fullBank: EMBEDDED_PRACTICE_QUESTIONS.slice(),
  bankSource: 'Embedded 12-question offline fallback',
  bankDigest: computeBankDigest(EMBEDDED_PRACTICE_QUESTIONS),
  activeQuestions: [],
  answers: {},
  lastResult: null,
  lastSvg: '',
  lastReceipt: null
};

const el = {
  bankStatusBadge: document.getElementById('bank-status-badge'),
  examModeSelect: document.getElementById('exam-mode-select'),
  examSeedInput: document.getElementById('exam-seed-input'),
  loadFullBankBtn: document.getElementById('load-full-bank-btn'),
  bankFileInput: document.getElementById('bank-file-input'),
  startExamBtn: document.getElementById('start-exam-btn'),
  loadPassingDemoBtn: document.getElementById('load-passing-demo-btn'),
  examProgressText: document.getElementById('exam-progress-text'),
  examQuestionsContainer: document.getElementById('exam-questions-container'),
  submitExamBtn: document.getElementById('submit-exam-btn'),
  resetExamBtn: document.getElementById('reset-exam-btn'),
  gradingSummaryPanel: document.getElementById('grading-summary-panel'),
  scoreBanner: document.getElementById('score-banner'),
  scoreHeadline: document.getElementById('score-headline'),
  scoreStatusPill: document.getElementById('score-status-pill'),
  domainBreakdownBody: document.getElementById('domain-breakdown-body'),
  questionReviewList: document.getElementById('question-review-list'),
  certGateNotice: document.getElementById('cert-gate-notice'),
  certForm: document.getElementById('cert-form'),
  candidateNameInput: document.getElementById('candidate-name-input'),
  candidateOrgInput: document.getElementById('candidate-org-input'),
  candidateGithubInput: document.getElementById('candidate-github-input'),
  issueDateInput: document.getElementById('issue-date-input'),
  generateCertBtn: document.getElementById('generate-cert-btn'),
  certOutputSection: document.getElementById('cert-output-section'),
  credentialIdDisplay: document.getElementById('credential-id-display'),
  credentialSha256Display: document.getElementById('credential-sha256-display'),
  certPreviewImg: document.getElementById('cert-preview-img'),
  downloadSvgBtn: document.getElementById('download-svg-btn'),
  downloadJsonBtn: document.getElementById('download-json-btn'),
  printCertBtn: document.getElementById('print-cert-btn')
};

function clearChildren(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function updateBankBadge() {
  el.bankStatusBadge.textContent = `${state.fullBank.length} Questions Loaded (${state.bankSource})`;
}

function updateProgressLabel() {
  const total = state.activeQuestions.length;
  const answered = Object.keys(state.answers).length;
  el.examProgressText.textContent = `${answered} / ${total} answered`;
}

function renderQuestions() {
  clearChildren(el.examQuestionsContainer);
  const letters = ['A', 'B', 'C', 'D'];

  state.activeQuestions.forEach((q, idx) => {
    const card = document.createElement('article');
    card.className = 'question-card';

    const meta = document.createElement('div');
    meta.className = 'question-meta';

    const leftMeta = document.createElement('span');
    leftMeta.textContent = `Q${idx + 1} · ${q.id} · ${q.difficulty.toUpperCase()}`;

    const domainChip = document.createElement('span');
    domainChip.className = 'domain-chip';
    domainChip.textContent = q.domain;

    meta.appendChild(leftMeta);
    meta.appendChild(domainChip);

    const prompt = document.createElement('p');
    prompt.className = 'question-text';
    prompt.textContent = q.question;

    const opts = document.createElement('div');
    opts.className = 'options-list';

    q.options.forEach((optText, optIdx) => {
      const label = document.createElement('label');
      label.className = 'option-row';

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `q-${q.id}`;
      radio.value = String(optIdx);
      radio.className = 'option-radio';
      radio.checked = state.answers[q.id] === optIdx;
      radio.addEventListener('change', () => {
        state.answers[q.id] = optIdx;
        updateProgressLabel();
      });

      const span = document.createElement('span');
      span.textContent = `${letters[optIdx]}. ${optText}`;

      label.appendChild(radio);
      label.appendChild(span);
      opts.appendChild(label);
    });

    card.appendChild(meta);
    card.appendChild(prompt);
    card.appendChild(opts);
    el.examQuestionsContainer.appendChild(card);
  });

  updateProgressLabel();
}

function startNewExamSession() {
  const requested = Number(el.examModeSelect.value) || 40;
  const seed = Number(el.examSeedInput.value) || 20261229;
  state.activeQuestions = sampleQuestions(state.fullBank, requested, seed);
  state.answers = {};
  state.lastResult = null;
  state.lastSvg = '';
  state.lastReceipt = null;

  el.gradingSummaryPanel.classList.add('is-hidden');
  el.certForm.classList.add('is-hidden');
  el.certOutputSection.classList.add('is-hidden');
  el.certGateNotice.classList.remove('is-hidden');
  el.certGateNotice.textContent = `Complete and grade the assessment with a score of ${PASS_THRESHOLD_PCT}.0% or higher to unlock deterministic NCGA-101 SVG certificate generation.`;

  renderQuestions();
}

function renderGradingResult(result) {
  el.gradingSummaryPanel.classList.remove('is-hidden');
  el.scoreBanner.classList.remove('is-passed', 'is-failed');
  el.scoreBanner.classList.add(result.passed ? 'is-passed' : 'is-failed');

  el.scoreHeadline.textContent = `Score: ${result.scorePct.toFixed(1)}% (${result.correctCount} / ${result.totalQuestions} correct)`;
  el.scoreStatusPill.textContent = result.passed ? 'PASSED (>= 80%)' : 'NOT PASSED (< 80%)';

  clearChildren(el.domainBreakdownBody);
  for (const dom of result.domainBreakdown) {
    const tr = document.createElement('tr');
    const cells = [dom.code, dom.fullTitle, `${dom.correct} / ${dom.total}`, `${dom.pct.toFixed(1)}%`];
    for (const val of cells) {
      const td = document.createElement('td');
      td.textContent = val;
      tr.appendChild(td);
    }
    el.domainBreakdownBody.appendChild(tr);
  }

  clearChildren(el.questionReviewList);
  const letters = ['A', 'B', 'C', 'D'];
  for (const item of result.items) {
    const box = document.createElement('div');
    box.className = `review-item ${item.isCorrect ? 'is-correct' : 'is-wrong'}`;

    const head = document.createElement('strong');
    const chosen = item.selectedIndex === null ? 'Unanswered' : letters[item.selectedIndex];
    head.textContent = `${item.id} (${item.domain}) — ${item.isCorrect ? 'CORRECT' : 'INCORRECT'} | Your choice: ${chosen} | Key: ${letters[item.correctIndex]}`;

    const explain = document.createElement('p');
    explain.className = 'review-explain';
    explain.textContent = item.explanation;

    const ref = document.createElement('div');
    ref.className = 'review-ref';
    ref.textContent = `Reference Module: ${item.referenceModule}`;

    box.appendChild(head);
    box.appendChild(explain);
    box.appendChild(ref);
    el.questionReviewList.appendChild(box);
  }

  if (result.passed) {
    el.certGateNotice.classList.add('is-hidden');
    el.certForm.classList.remove('is-hidden');
    renderCertificateFromForm();
  } else {
    el.certGateNotice.classList.remove('is-hidden');
    el.certGateNotice.textContent = `Current score is ${result.scorePct.toFixed(1)}%. Reach at least ${PASS_THRESHOLD_PCT}.0% to unlock NCGA-101 SVG certificate issuance.`;
    el.certForm.classList.add('is-hidden');
    el.certOutputSection.classList.add('is-hidden');
  }
}

function renderCertificateFromForm() {
  if (!state.lastResult || !state.lastResult.passed) {
    return;
  }

  const payload = {
    candidateName: el.candidateNameInput.value,
    organization: el.candidateOrgInput.value,
    githubHandle: el.candidateGithubInput.value,
    issueDate: el.issueDateInput.value,
    scorePct: state.lastResult.scorePct,
    correctCount: state.lastResult.correctCount,
    totalQuestions: state.lastResult.totalQuestions,
    bankDigest: state.bankDigest,
    domainBreakdown: state.lastResult.domainBreakdown
  };

  const receipt = buildVerificationReceipt(payload);
  const svg = generateCertificateSvg(payload);

  state.lastReceipt = receipt;
  state.lastSvg = svg;

  el.credentialIdDisplay.textContent = receipt.credentialId;
  el.credentialSha256Display.textContent = receipt.sha256Digest;
  el.certPreviewImg.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  el.certOutputSection.classList.remove('is-hidden');
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function tryFetchFullExamBank() {
  try {
    const resp = await fetch('../ncga-101-exam-bank.json', { cache: 'no-store' });
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const parsed = await resp.json();
    const check = validateExamBank(parsed);
    if (!check.valid) {
      throw new Error(check.errors.join('; '));
    }
    state.fullBank = parsed;
    state.bankSource = 'Full ncga-101-exam-bank.json';
    state.bankDigest = computeBankDigest(parsed);
    updateBankBadge();
    startNewExamSession();
  } catch {
    state.fullBank = EMBEDDED_PRACTICE_QUESTIONS.slice();
    state.bankSource = 'Offline 12-question fallback (use file import for all 40)';
    state.bankDigest = computeBankDigest(state.fullBank);
    updateBankBadge();
    startNewExamSession();
  }
}

function handleLocalBankUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      const check = validateExamBank(parsed);
      if (!check.valid) {
        el.bankStatusBadge.textContent = `Invalid JSON bank: ${check.errors[0]}`;
        return;
      }
      state.fullBank = parsed;
      state.bankSource = `Imported ${file.name}`;
      state.bankDigest = computeBankDigest(parsed);
      updateBankBadge();
      startNewExamSession();
    } catch {
      el.bankStatusBadge.textContent = 'Failed to parse uploaded JSON exam bank.';
    }
  };
  reader.readAsText(file);
}

function loadPassingDemoAttempt() {
  if (state.activeQuestions.length === 0) {
    startNewExamSession();
  }
  state.answers = {};
  state.activeQuestions.forEach((q, idx) => {
    // Achieve ~90%+ passing score while keeping 1 realistic miss for domain chart realism
    if (idx === state.activeQuestions.length - 1 && state.activeQuestions.length >= 10) {
      state.answers[q.id] = (q.correctIndex + 1) % 4;
    } else {
      state.answers[q.id] = q.correctIndex;
    }
  });
  renderQuestions();
  state.lastResult = gradeExamSubmission(state.activeQuestions, state.answers);
  renderGradingResult(state.lastResult);
}

/* Bind UI Event Listeners */
el.startExamBtn.addEventListener('click', startNewExamSession);
el.loadFullBankBtn.addEventListener('click', tryFetchFullExamBank);
el.bankFileInput.addEventListener('change', handleLocalBankUpload);
el.loadPassingDemoBtn.addEventListener('click', loadPassingDemoAttempt);

el.submitExamBtn.addEventListener('click', () => {
  state.lastResult = gradeExamSubmission(state.activeQuestions, state.answers);
  renderGradingResult(state.lastResult);
});

el.resetExamBtn.addEventListener('click', () => {
  state.answers = {};
  state.lastResult = null;
  el.gradingSummaryPanel.classList.add('is-hidden');
  el.certForm.classList.add('is-hidden');
  el.certOutputSection.classList.add('is-hidden');
  el.certGateNotice.classList.remove('is-hidden');
  renderQuestions();
});

el.certForm.addEventListener('submit', (event) => {
  event.preventDefault();
  renderCertificateFromForm();
});

el.downloadSvgBtn.addEventListener('click', () => {
  if (!state.lastSvg || !state.lastReceipt) return;
  triggerDownload(`${state.lastReceipt.credentialId}.svg`, state.lastSvg, 'image/svg+xml;charset=utf-8');
});

el.downloadJsonBtn.addEventListener('click', () => {
  if (!state.lastReceipt) return;
  triggerDownload(
    `${state.lastReceipt.credentialId}.json`,
    `${JSON.stringify(state.lastReceipt, null, 2)}\n`,
    'application/json;charset=utf-8'
  );
});

el.printCertBtn.addEventListener('click', () => {
  window.print();
});

/* Initialize Studio */
tryFetchFullExamBank();
