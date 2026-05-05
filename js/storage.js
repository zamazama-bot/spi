const STORAGE_KEY = 'spi_progress';
const EXAM_KEY = 'spi_last_exam';

function getProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}

function getCategoryProgress(category) {
  return getProgress()[category] || { correct: 0, total: 0 };
}

function updateProgress(category, isCorrect) {
  const p = getProgress();
  if (!p[category]) p[category] = { correct: 0, total: 0 };
  p[category].total++;
  if (isCorrect) p[category].correct++;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

function getAccuracy(category) {
  const p = getCategoryProgress(category);
  return p.total === 0 ? null : Math.round(p.correct / p.total * 100);
}

function getWeakCategories(threshold = 60) {
  const p = getProgress();
  return Object.entries(p)
    .filter(([, d]) => d.total >= 3 && Math.round(d.correct / d.total * 100) < threshold)
    .map(([cat]) => cat);
}

function saveExamResult(result) {
  localStorage.setItem(EXAM_KEY, JSON.stringify({ ...result, date: new Date().toISOString() }));
}

function getLastExamResult() {
  try { return JSON.parse(localStorage.getItem(EXAM_KEY)) || null; }
  catch { return null; }
}
