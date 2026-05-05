/* 分野別練習モード */
const CATEGORY_META = {
  verbal:    { label: '言語',      icon: '📝' },
  nonverbal: { label: '非言語',    icon: '🔢' },
  figure:    { label: '図形・数列', icon: '📐' },
  logic:     { label: '論理推論',  icon: '🧩' }
};

const LABELS = ['A', 'B', 'C', 'D'];

let quiz;
let answered = false;
let currentCategory = 'verbal';

/* ── DOM refs ── */
const tabBtns    = () => document.querySelectorAll('.tab-btn');
const progText   = () => document.getElementById('prog-text');
const progFill   = () => document.getElementById('prog-fill');
const qNumber    = () => document.getElementById('q-number');
const qSub       = () => document.getElementById('q-sub');
const qText      = () => document.getElementById('q-text');
const optList    = () => document.getElementById('options-list');
const feedbackEl = () => document.getElementById('feedback');
const expPanel   = () => document.getElementById('explanation');
const expText    = () => document.getElementById('explanation-text');
const btnNext    = () => document.getElementById('btn-next');
const btnExp     = () => document.getElementById('btn-exp');
const doneCard   = () => document.getElementById('done-card');
const quizCard   = () => document.getElementById('quiz-card');
const doneScore  = () => document.getElementById('done-score');
const doneTotal  = () => document.getElementById('done-total');

function setupCategory(cat) {
  currentCategory = cat;
  answered = false;
  quiz = new Quiz();
  const pool = [...(SPI_QUESTIONS[cat] || [])].sort(() => Math.random() - 0.5);
  quiz.setup(pool);
  renderQuestion();
  quizCard().style.display = '';
  doneCard().style.display = 'none';

  tabBtns().forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
}

function renderQuestion() {
  const q = quiz.getCurrentQuestion();
  answered = false;

  if (!q) { showDone(); return; }

  const idx = quiz.currentIndex();
  const total = quiz.totalCount();

  progText().textContent = `${idx + 1} / ${total} 問`;
  progFill().style.width = `${(idx / total) * 100}%`;

  qNumber().textContent = `問題 ${idx + 1}`;
  qSub().textContent = q.subcategory;
  qText().textContent = q.question;

  optList().innerHTML = q.options.map((opt, i) => `
    <button class="opt-btn" data-idx="${i}">
      <span class="opt-label">${LABELS[i]}</span>
      <span>${opt}</span>
    </button>`).join('');

  feedbackEl().className = 'feedback-badge';
  feedbackEl().textContent = '';
  expPanel().classList.remove('visible');
  expText().textContent = '';
  btnNext().style.display = 'none';
  btnExp().style.display = 'none';

  optList().querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.idx)));
  });
}

function handleAnswer(chosen) {
  if (answered) return;
  answered = true;

  const q = quiz.getCurrentQuestion();
  const correct = quiz.recordAnswer(chosen);

  /* 選択肢のスタイル */
  optList().querySelectorAll('.opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add(correct && i === chosen ? 'correct' : 'show-answer');
    if (!correct && i === chosen) btn.classList.add('incorrect');
  });

  /* フィードバック */
  feedbackEl().className = `feedback-badge ${correct ? 'correct' : 'incorrect'}`;
  feedbackEl().textContent = correct ? '✓ 正解！' : '✗ 不正解';

  /* フラッシュ */
  const card = document.getElementById('quiz-card');
  card.classList.remove('flash-correct', 'flash-incorrect');
  void card.offsetWidth;
  card.classList.add(correct ? 'flash-correct' : 'flash-incorrect');

  /* 解説ボタン */
  expText().textContent = q.explanation;
  btnExp().style.display = '';
  btnNext().style.display = '';
  btnNext().textContent = quiz.isLast() ? '結果を見る' : '次の問題 →';
}

function showDone() {
  quizCard().style.display = 'none';
  doneCard().style.display = '';
  const s = quiz.getScore();
  doneScore().textContent = s.correct;
  doneTotal().textContent = s.total;
}

document.addEventListener('DOMContentLoaded', () => {
  /* タブセットアップ */
  const params = new URLSearchParams(location.search);
  const initCat = params.get('category') || 'verbal';

  tabBtns().forEach(btn => {
    btn.addEventListener('click', () => setupCategory(btn.dataset.cat));
  });

  btnExp().addEventListener('click', () => {
    expPanel().classList.toggle('visible');
    btnExp().textContent = expPanel().classList.contains('visible') ? '解説を閉じる' : '解説を見る';
  });

  btnNext().addEventListener('click', () => {
    quiz.advance();
    renderQuestion();
  });

  document.getElementById('btn-retry').addEventListener('click', () => setupCategory(currentCategory));

  setupCategory(initCat);
});
