class CountdownTimer {
  constructor({ seconds, onTick, onExpire }) {
    this.total = seconds;
    this.remaining = seconds;
    this.onTick = onTick;
    this.onExpire = onExpire;
    this._id = null;
  }

  start() {
    if (this._id) return;
    this._id = setInterval(() => {
      this.remaining = Math.max(0, this.remaining - 1);
      this.onTick(this.remaining);
      if (this.remaining === 0) {
        this.stop();
        this.onExpire();
      }
    }, 1000);
  }

  stop() {
    clearInterval(this._id);
    this._id = null;
  }

  getElapsed() { return this.total - this.remaining; }

  static format(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
}
