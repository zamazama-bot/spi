/* 模擬試験モード */
const EXAM_MODES = {
  spi3: {
    label: 'SPI3形式',
    sections: [
      { categoryKey: 'verbal',    label: '言語',   count: 15, minutes: 15 },
      { categoryKey: 'nonverbal', label: '非言語', count: 15, minutes: 20 }
    ]
  },
  cubic: {
    label: 'CUBIC形式',
    sections: [
      { categoryKey: 'verbal',    label: '言語',      count: 8,  minutes: 10 },
      { categoryKey: 'nonverbal', label: '非言語',    count: 12, minutes: 22 },
      { categoryKey: 'figure',    label: '図形・数列', count: 8,  minutes: 10 },
      { categoryKey: 'logic',     label: '論理推論',  count: 10, minutes: 25 }
    ]
  }
};

const LABELS = ['A', 'B', 'C', 'D'];

let selectedMode = null;
let quiz;
let timer;
let currentSection = 0;
let sectionQuestions = [];
let sectionAnswers = [];
let sectionAllAnswers = [];
let phase = 'select'; // select | intro | running | done

/* ── Views ── */
const show = id => {
  ['view-select', 'view-intro', 'view-running', 'view-done'].forEach(v => {
    document.getElementById(v).style.display = v === id ? '' : 'none';
  });
};

/* ── Mode selection ── */
function renderModeCards() {
  Object.entries(EXAM_MODES).forEach(([key, mode]) => {
    const el = document.getElementById(`mode-${key}`);
    if (el) el.addEventListener('click', () => selectMode(key));
  });
}

function selectMode(key) {
  selectedMode = key;
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
  document.getElementById(`mode-${key}`).classList.add('selected');
  document.getElementById('btn-start-exam').disabled = false;
}

/* ── Section intro ── */
function showSectionIntro() {
  const mode = EXAM_MODES[selectedMode];
  const sec = mode.sections[currentSection];
  show('view-intro');
  document.getElementById('intro-section-name').textContent = `${sec.label}セクション`;
  document.getElementById('intro-q-count').textContent = sec.count;
  document.getElementById('intro-minutes').textContent = sec.minutes;
  document.getElementById('intro-section-num').textContent = `${currentSection + 1} / ${mode.sections.length}`;
}

/* ── Running ── */
let answered = false;
let currentQ = 0;

function startSection() {
  const mode = EXAM_MODES[selectedMode];
  const sec = mode.sections[currentSection];
  const pool = [...(SPI_QUESTIONS[sec.categoryKey] || [])].sort(() => Math.random() - 0.5);
  sectionQuestions = pool.slice(0, sec.count);
  sectionAnswers = [];
  currentQ = 0;
  answered = false;

  show('view-running');

  document.getElementById('exam-section-name').textContent = sec.label;
  document.getElementById('exam-section-num').textContent =
    `セクション ${currentSection + 1} / ${mode.sections.length}`;

  /* タイマー */
  if (timer) timer.stop();
  const totalSec = sec.minutes * 60;
  const timerEl = document.getElementById('timer-display');

  timer = new CountdownTimer({
    seconds: totalSec,
    onTick: rem => {
      timerEl.textContent = CountdownTimer.format(rem);
      timerEl.className = 'timer-display' +
        (rem <= 60 ? ' danger' : rem <= 180 ? ' warning' : '');
    },
    onExpire: () => finishSection(true)
  });
  timerEl.textContent = CountdownTimer.format(totalSec);
  timer.start();

  renderExamQuestion();
}

function renderExamQuestion() {
  const q = sectionQuestions[currentQ];
  answered = false;

  document.getElementById('exam-q-num').textContent = `問 ${currentQ + 1} / ${sectionQuestions.length}`;
  document.getElementById('exam-q-sub').textContent = q.subcategory;
  document.getElementById('exam-q-text').textContent = q.question;

  const ol = document.getElementById('exam-options');
  ol.innerHTML = q.options.map((opt, i) => `
    <button class="opt-btn" data-idx="${i}">
      <span class="opt-label">${LABELS[i]}</span>
      <span>${opt}</span>
    </button>`).join('');

  document.getElementById('exam-feedback').textContent = '';
  const expl = document.getElementById('exam-explanation');
  expl.style.display = 'none';
  expl.textContent = '';
  document.getElementById('btn-exam-next').style.display = 'none';

  ol.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => handleExamAnswer(parseInt(btn.dataset.idx)));
  });

  /* progress fill */
  document.getElementById('exam-prog-fill').style.width =
    `${(currentQ / sectionQuestions.length) * 100}%`;
}

function handleExamAnswer(chosen) {
  if (answered) return;
  answered = true;

  const q = sectionQuestions[currentQ];
  const correct = chosen === q.answer;
  sectionAnswers.push({ id: q.id, userAnswer: chosen, correct, category: q.category });

  const ol = document.getElementById('exam-options');
  ol.querySelectorAll('.opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add(correct && i === chosen ? 'correct' : 'show-answer');
    if (!correct && i === chosen) btn.classList.add('incorrect');
  });

  const fb = document.getElementById('exam-feedback');
  fb.textContent = correct ? '✓ 正解' : `✗ 正解：${LABELS[q.answer]}`;
  fb.style.color = correct ? 'var(--success)' : 'var(--error)';
  fb.style.fontWeight = '700';

  if (q.explanation) {
    const expl = document.getElementById('exam-explanation');
    expl.textContent = '💡 ' + q.explanation;
    expl.style.display = 'block';
    expl.style.borderLeftColor = correct ? 'var(--success)' : 'var(--error)';
    expl.style.background = correct ? '#f0fdf4' : '#fff1f2';
  }

  document.getElementById('btn-exam-next').style.display = '';
  const isLastQ = currentQ >= sectionQuestions.length - 1;
  document.getElementById('btn-exam-next').textContent = isLastQ ? 'セクション終了 →' : '次へ →';
}

document.getElementById('btn-exam-next').addEventListener('click', () => {
  currentQ++;
  if (currentQ >= sectionQuestions.length) {
    finishSection(false);
  } else {
    renderExamQuestion();
  }
});

function finishSection(byTimer) {
  if (timer) timer.stop();

  /* 未回答分を記録 */
  for (let i = sectionAnswers.length; i < sectionQuestions.length; i++) {
    sectionAnswers.push({ id: sectionQuestions[i].id, userAnswer: -1, correct: false, category: sectionQuestions[i].category });
  }

  /* 進捗更新 */
  const sec = EXAM_MODES[selectedMode].sections[currentSection];
  sectionAnswers.forEach(a => updateProgress(sec.categoryKey, a.correct));

  sectionAllAnswers = sectionAllAnswers.concat(
    sectionAnswers.map((a, i) => ({
      ...sectionQuestions[i],
      userAnswer: a.userAnswer,
      correct: a.correct
    }))
  );

  const mode = EXAM_MODES[selectedMode];
  if (currentSection < mode.sections.length - 1) {
    currentSection++;
    showSectionIntro();
  } else {
    finishExam();
  }
}

function finishExam() {
  const total = sectionAllAnswers.length;
  const correct = sectionAllAnswers.filter(a => a.correct).length;

  saveExamResult({
    mode: selectedMode,
    correct, total,
    answers: sectionAllAnswers.map(a => ({
      id: a.id,
      question: a.question,
      options: a.options,
      answer: a.answer,
      userAnswer: a.userAnswer,
      correct: a.correct,
      explanation: a.explanation,
      category: a.category,
      subcategory: a.subcategory
    }))
  });

  location.href = 'result.html';
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  show('view-select');
  renderModeCards();

  document.getElementById('btn-start-exam').addEventListener('click', () => {
    if (!selectedMode) return;
    currentSection = 0;
    sectionAllAnswers = [];
    showSectionIntro();
  });

  document.getElementById('btn-start-section').addEventListener('click', () => {
    startSection();
  });
});
