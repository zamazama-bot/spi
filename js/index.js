/* ダッシュボード */
const CATEGORIES = [
  { key: 'verbal',    label: '言語',   icon: '📝', desc: '二語関係・語句・文章' },
  { key: 'nonverbal', label: '非言語', icon: '🔢', desc: '計算・確率・推論' },
  { key: 'figure',    label: '図形・数列', icon: '📐', desc: 'パターン・数列' },
  { key: 'logic',     label: '論理推論', icon: '🧩', desc: '命題・対応・順序' }
];

const CATEGORY_LABELS = {
  verbal: '言語', nonverbal: '非言語', figure: '図形・数列', logic: '論理推論'
};

function pct(cat) {
  const p = getCategoryProgress(cat);
  return p.total === 0 ? null : Math.round(p.correct / p.total * 100);
}

function fillClass(v) {
  if (v === null) return '';
  if (v >= 70) return 'good';
  if (v < 60) return 'weak';
  return '';
}

function renderProgress() {
  const wrap = document.getElementById('progress-bars');
  wrap.innerHTML = CATEGORIES.map(c => {
    const v = pct(c.key);
    const p = getCategoryProgress(c.key);
    const pctStr = v === null ? '--' : v + '%';
    const fillW = v === null ? 0 : v;
    const cls = fillClass(v);
    return `
      <div class="prog-row">
        <span class="prog-label">${c.icon} ${c.label}</span>
        <div class="prog-bar-wrap">
          <div class="prog-bar-fill ${cls}" style="width:${fillW}%"></div>
        </div>
        <span class="prog-pct ${cls}">${pctStr}</span>
        <span style="font-size:.75rem;color:var(--text-muted);min-width:50px">${p.total > 0 ? p.correct+'/'+p.total : '未実施'}</span>
      </div>`;
  }).join('');
}

function renderCategoryGrid() {
  const weak = getWeakCategories();
  const grid = document.getElementById('category-grid');
  grid.innerHTML = CATEGORIES.map(c => {
    const isWeak = weak.includes(c.key);
    return `
      <a href="practice.html?category=${c.key}" class="cat-btn ${isWeak ? 'weak' : ''}">
        ${isWeak ? '<span class="weak-badge">要復習</span>' : ''}
        <span class="icon">${c.icon}</span>
        <strong>${c.label}</strong>
        <span class="cat-meta">${c.desc}</span>
        <span class="cat-meta">${SPI_QUESTIONS[c.key].length}問</span>
      </a>`;
  }).join('');
}

function renderRecentResult() {
  const r = getLastExamResult();
  const wrap = document.getElementById('recent-result');
  if (!r) { wrap.innerHTML = '<p style="color:var(--text-muted);font-size:.9rem">模擬試験をまだ受けていません。</p>'; return; }
  const dt = new Date(r.date).toLocaleDateString('ja-JP');
  const pctVal = Math.round(r.correct / r.total * 100);
  wrap.innerHTML = `
    <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">
      <div style="text-align:center">
        <div style="font-size:2rem;font-weight:700;color:var(--primary)">${pctVal}%</div>
        <div style="font-size:.78rem;color:var(--text-muted)">${r.correct}/${r.total}問正解</div>
      </div>
      <div>
        <div style="font-size:.85rem;font-weight:600">${r.mode === 'cubic' ? 'CUBIC形式' : 'SPI3形式'}</div>
        <div style="font-size:.78rem;color:var(--text-muted)">${dt}</div>
      </div>
      <a href="result.html" class="btn btn-secondary btn-sm" style="margin-left:auto">詳細を見る</a>
    </div>`;
}

function handleReset() {
  if (confirm('全進捗データをリセットしますか？この操作は元に戻せません。')) {
    resetProgress();
    localStorage.removeItem('spi_last_exam');
    location.reload();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProgress();
  renderCategoryGrid();
  renderRecentResult();
  document.getElementById('btn-reset').addEventListener('click', handleReset);
});
