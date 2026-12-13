import { SCORING_CONFIG } from '../config/constants.js';

export default class ScoreManager {
  constructor() {
    this.score = 0;
    this.registeredBricks = new WeakSet();
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  registerBrick(brick) {
    if (!brick || this.registeredBricks.has(brick)) {
      return false;
    }

    const points = SCORING_CONFIG.BRICK_POINTS[brick.type];
    if (points === undefined) {
      throw new Error(`No score value configured for brick type "${brick.type}".`);
    }

    this.registeredBricks.add(brick);
    this.score += points;
    this.notify();
    return true;
  }

  reset() {
    this.score = 0;
    this.registeredBricks = new WeakSet();
    this.notify();
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.score);
    }
  }
}
