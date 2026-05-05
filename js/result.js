/* 試験結果ページ */
const CATEGORY_LABELS = {
  verbal: '言語', nonverbal: '非言語', figure: '図形・数列', logic: '論理推論'
};
const MODE_LABELS = { spi3: 'SPI3形式', cubic: 'CUBIC形式' };
const OPT_LABELS = ['A', 'B', 'C', 'D'];

function renderResult() {
  const r = getLastExamResult();

  if (!r) {
    document.getElementById('no-result').style.display = '';
    document.getElementById('result-content').style.display = 'none';
    return;
  }

  document.getElementById('no-result').style.display = 'none';
  document.getElementById('result-content').style.display = '';

  const pct = Math.round(r.correct / r.total * 100);
  document.getElementById('result-score-big').textContent = pct + '%';
  document.getElementById('result-score-label').textContent =
    `${r.correct} / ${r.total} 問正解　${MODE_LABELS[r.mode] || r.mode}`;

  /* カテゴリ別集計 */
  const catMap = {};
  (r.answers || []).forEach(a => {
    if (!catMap[a.category]) catMap[a.category] = { correct: 0, total: 0 };
    catMap[a.category].total++;
    if (a.correct) catMap[a.category].correct++;
  });

  const breakdown = document.getElementById('result-breakdown');
  breakdown.innerHTML = Object.entries(catMap).map(([cat, d]) => {
    const p = Math.round(d.correct / d.total * 100);
    const cls = p >= 70 ? 'high' : p >= 50 ? 'mid' : 'low';
    return `
      <div class="breakdown-item ${cls}">
        <div class="bv">${p}%</div>
        <div class="bl">${CATEGORY_LABELS[cat] || cat}</div>
        <div class="bl" style="margin-top:2px">${d.correct}/${d.total}問</div>
      </div>`;
  }).join('');

  /* 間違えた問題 */
  const missed = (r.answers || []).filter(a => !a.correct);
  const missedWrap = document.getElementById('missed-questions');

  if (missed.length === 0) {
    missedWrap.innerHTML = '<div class="empty-state"><div class="ei">🎉</div><p>全問正解！素晴らしい！</p></div>';
    return;
  }

  missedWrap.innerHTML = missed.map((a, i) => {
    const yourOpt = a.userAnswer >= 0 ? OPT_LABELS[a.userAnswer] + '. ' + (a.options[a.userAnswer] || '未回答') : '（時間切れ・未回答）';
    const corrOpt = OPT_LABELS[a.answer] + '. ' + a.options[a.answer];
    return `
      <div class="missed-question">
        <div class="q-subcategory" style="margin-bottom:8px">${a.subcategory || ''}</div>
        <div class="missed-q-text">Q${i + 1}. ${a.question}</div>
        <div class="missed-answers">
          <span class="your-answer">あなたの答え: ${yourOpt}</span>
          <span class="correct-answer">正解: ${corrOpt}</span>
        </div>
        ${a.explanation ? `<div class="missed-explanation">💡 ${a.explanation}</div>` : ''}
      </div>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderResult();
  document.getElementById('btn-retry-exam').addEventListener('click', () => {
    location.href = 'exam.html';
  });
});
