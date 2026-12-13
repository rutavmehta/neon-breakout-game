import { LIVES_CONFIG } from '../config/constants.js';

export default class LivesManager {
  constructor(startingLives = LIVES_CONFIG.STARTING_LIVES) {
    if (!Number.isInteger(startingLives) || startingLives < 1) {
      throw new RangeError('Starting lives must be a positive integer.');
    }

    this.startingLives = startingLives;
    this.remainingLives = startingLives;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  loseLife() {
    if (this.remainingLives === 0) {
      return false;
    }

    this.remainingLives -= 1;
    this.notify();
    return true;
  }

  reset() {
    this.remainingLives = this.startingLives;
    this.notify();
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.remainingLives);
    }
  }
}
