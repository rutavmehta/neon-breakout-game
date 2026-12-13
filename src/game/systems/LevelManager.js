import { BALL_CONFIG, BRICK_SYMBOLS } from '../config/constants.js';
import { LEVELS } from '../config/levels.js';

export default class LevelManager {
  constructor(levels = LEVELS) {
    if (!Array.isArray(levels) || levels.length === 0) {
      throw new Error('At least one level must be configured.');
    }

    levels.forEach((level) => this.validateLevel(level));
    this.levels = levels;
    this.currentIndex = 0;
  }

  validateLevel(level) {
    if (!Number.isInteger(level.number) || level.number < 1
      || !Number.isInteger(level.columns) || level.columns < 1
      || !Array.isArray(level.layout) || level.layout.length === 0
      || !Number.isFinite(level.initialBallSpeed)
      || level.initialBallSpeed < BALL_CONFIG.MIN_SPEED
      || level.initialBallSpeed > BALL_CONFIG.MAX_SPEED
      || !Number.isFinite(level.powerUpDropChance)
      || level.powerUpDropChance < 0
      || level.powerUpDropChance > 1) {
      throw new Error(`Invalid configuration for level ${level.number ?? 'unknown'}.`);
    }

    for (const row of level.layout) {
      if (typeof row !== 'string' || row.length !== level.columns) {
        throw new Error(`Level ${level.number} rows must contain exactly ${level.columns} columns.`);
      }

      for (const symbol of row) {
        if (symbol !== '.' && !BRICK_SYMBOLS[symbol]) {
          throw new Error(`Level ${level.number} contains unknown brick symbol "${symbol}".`);
        }
      }
    }
  }

  getCurrentLevel() {
    return this.levels[this.currentIndex];
  }

  getCurrentNumber() {
    return this.getCurrentLevel().number;
  }

  hasNextLevel() {
    return this.currentIndex < this.levels.length - 1;
  }

  isFinalLevel() {
    return !this.hasNextLevel();
  }

  advance() {
    if (!this.hasNextLevel()) {
      return null;
    }

    this.currentIndex += 1;
    return this.getCurrentLevel();
  }

  reset() {
    this.currentIndex = 0;
    return this.getCurrentLevel();
  }
}
