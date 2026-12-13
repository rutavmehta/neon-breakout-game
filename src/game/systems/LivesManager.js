import { LIVES_CONFIG } from '../config/constants.js';

export default class LivesManager {
  constructor(
    startingLives = LIVES_CONFIG.STARTING_LIVES,
    maxLives = LIVES_CONFIG.MAX_LIVES,
  ) {
    if (!Number.isInteger(startingLives) || startingLives < 1
      || !Number.isInteger(maxLives) || maxLives < startingLives) {
      throw new RangeError('Lives must be positive integers, and maximum lives cannot be below starting lives.');
    }

    this.startingLives = startingLives;
    this.maxLives = maxLives;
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

  gainLife() {
    if (this.remainingLives >= this.maxLives) {
      return false;
    }

    this.remainingLives += 1;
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
