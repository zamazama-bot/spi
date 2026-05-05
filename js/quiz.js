class Quiz {
  constructor(questions) {
    this.all = questions;
    this.questions = [];
    this.current = 0;
    this.answers = [];
  }

  setup(questions) {
    this.questions = [...questions];
    this.current = 0;
    this.answers = [];
  }

  setupRandom(categoryKey, n) {
    const pool = SPI_QUESTIONS[categoryKey] || [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    this.setup(shuffled.slice(0, n));
  }

  setupExam(sections) {
    // sections: [{categoryKey, count}, ...]
    const qs = [];
    for (const { categoryKey, count } of sections) {
      const pool = SPI_QUESTIONS[categoryKey] || [];
      const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
      qs.push(...picked);
    }
    this.setup(qs);
  }

  getCurrentQuestion() {
    return this.questions[this.current] || null;
  }

  totalCount() { return this.questions.length; }
  currentIndex() { return this.current; }
  isLast() { return this.current >= this.questions.length - 1; }
  isDone() { return this.current >= this.questions.length; }

  recordAnswer(userAnswerIndex) {
    const q = this.questions[this.current];
    if (!q) return null;
    const correct = userAnswerIndex === q.answer;
    this.answers.push({ id: q.id, userAnswer: userAnswerIndex, correct });
    updateProgress(q.category, correct);
    return correct;
  }

  advance() { this.current++; }

  getScore() {
    const correct = this.answers.filter(a => a.correct).length;
    return { correct, total: this.answers.length };
  }

  getCategoryScores() {
    const map = {};
    for (const a of this.answers) {
      const q = this.questions.find(q => q.id === a.id);
      if (!q) continue;
      if (!map[q.category]) map[q.category] = { correct: 0, total: 0, label: q.category };
      map[q.category].total++;
      if (a.correct) map[q.category].correct++;
    }
    return map;
  }

  getMissed() {
    return this.answers
      .filter(a => !a.correct)
      .map(a => ({
        ...this.questions.find(q => q.id === a.id),
        userAnswer: a.userAnswer
      }));
  }
}
