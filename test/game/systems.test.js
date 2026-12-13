import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BALL_CONFIG,
  GAME_STATES,
  LIVES_CONFIG,
  SCORING_CONFIG,
} from '../../src/game/config/constants.js';
import GameStateManager from '../../src/game/systems/GameStateManager.js';
import LevelManager from '../../src/game/systems/LevelManager.js';
import LivesManager from '../../src/game/systems/LivesManager.js';
import ScoreManager from '../../src/game/systems/ScoreManager.js';
import { LEVELS } from '../../src/game/config/levels.js';
import { getBrickBurstParticleCount } from '../../src/game/utils/effects.js';
import { prefersReducedMotion } from '../../src/game/utils/motion.js';

test('brick destruction feedback scales with brick value and remains bounded', () => {
  const counts = Object.keys(SCORING_CONFIG.BRICK_POINTS)
    .map((type) => getBrickBurstParticleCount(type));

  assert.ok(counts.every((count, index) => (
    count >= 4
      && count <= 10
      && (index === 0 || count > counts[index - 1])
  )));
  assert.throws(() => getBrickBurstParticleCount('unknown'), /unknown brick type/i);
});

test('reduced-motion preference is read safely and defaults to false', () => {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  try {
    delete globalThis.window;
    assert.equal(prefersReducedMotion(), false);

    globalThis.window = {
      matchMedia: (query) => ({ matches: query.includes('reduce') }),
    };
    assert.equal(prefersReducedMotion(), true);
  } finally {
    if (originalWindow) {
      Object.defineProperty(globalThis, 'window', originalWindow);
    } else {
      delete globalThis.window;
    }
  }
});

test('brick scoring uses configured values and cannot register a brick twice', () => {
  const scoreManager = new ScoreManager();
  const updates = [];
  scoreManager.subscribe((score) => updates.push(score));
  let expectedScore = 0;

  for (const [type, points] of Object.entries(SCORING_CONFIG.BRICK_POINTS)) {
    const brick = { type };
    expectedScore += points;
    assert.equal(scoreManager.registerBrick(brick), true);
    assert.equal(scoreManager.registerBrick(brick), false);
    assert.equal(scoreManager.score, expectedScore);
  }

  assert.equal(updates.length, Object.keys(SCORING_CONFIG.BRICK_POINTS).length);
  scoreManager.reset();
  assert.equal(scoreManager.score, 0);
});

test('lives start at the configured maximum, stop at zero, and reset', () => {
  const livesManager = new LivesManager();
  assert.equal(livesManager.remainingLives, LIVES_CONFIG.STARTING_LIVES);

  for (let lives = LIVES_CONFIG.STARTING_LIVES - 1; lives >= 0; lives -= 1) {
    assert.equal(livesManager.loseLife(), true);
    assert.equal(livesManager.remainingLives, lives);
  }

  assert.equal(livesManager.loseLife(), false);
  livesManager.reset();
  assert.equal(livesManager.remainingLives, LIVES_CONFIG.STARTING_LIVES);
});

test('extra lives stop at the configured cap and update subscribers', () => {
  const livesManager = new LivesManager();
  const updates = [];
  livesManager.subscribe((lives) => updates.push(lives));

  while (livesManager.gainLife()) {
    continue;
  }

  assert.equal(livesManager.remainingLives, LIVES_CONFIG.MAX_LIVES);
  assert.equal(livesManager.gainLife(), false);
  assert.deepEqual(updates, [4, 5]);
});

test('level manager loads five distinct layouts with bounded increasing speeds', () => {
  const levelManager = new LevelManager();
  const speeds = LEVELS.map(({ initialBallSpeed }) => initialBallSpeed);
  const layouts = LEVELS.map(({ layout }) => layout.join('\n'));

  assert.equal(LEVELS.length, 5);
  assert.ok(speeds.every((speed, index) => (
    speed >= BALL_CONFIG.MIN_SPEED
      && speed <= BALL_CONFIG.MAX_SPEED
      && (index === 0 || speed > speeds[index - 1])
  )));
  assert.equal(new Set(layouts).size, LEVELS.length);
  assert.equal(levelManager.getCurrentLevel(), LEVELS[0]);

  for (let index = 1; index < LEVELS.length; index += 1) {
    assert.equal(levelManager.advance(), LEVELS[index]);
  }

  assert.equal(levelManager.isFinalLevel(), true);
  assert.equal(levelManager.advance(), null);
  assert.equal(levelManager.getCurrentLevel(), LEVELS[LEVELS.length - 1]);
  assert.equal(levelManager.reset(), LEVELS[0]);
});

test('level manager rejects malformed layouts before gameplay starts', () => {
  assert.throws(() => new LevelManager([{
    number: 1,
    columns: 2,
    layout: ['B?'],
    initialBallSpeed: BALL_CONFIG.SPEED,
    powerUpDropChance: 0.1,
  }]), /unknown brick symbol/i);
});

test('game state manager rejects invalid transitions and resumes the state it paused', () => {
  const stateManager = new GameStateManager();
  assert.equal(stateManager.transition(GAME_STATES.VICTORY), false);
  assert.equal(stateManager.pause(), true);
  assert.equal(stateManager.state, GAME_STATES.PAUSED);
  assert.equal(stateManager.resume(), true);
  assert.equal(stateManager.state, GAME_STATES.READY);

  assert.equal(stateManager.transition(GAME_STATES.PLAYING), true);
  assert.equal(stateManager.pause(), true);
  assert.equal(stateManager.resume(), true);
  assert.equal(stateManager.state, GAME_STATES.PLAYING);
  assert.equal(stateManager.transition(GAME_STATES.VICTORY), true);
  assert.equal(stateManager.transition(GAME_STATES.PLAYING), false);
  assert.equal(stateManager.state, GAME_STATES.VICTORY);
});

test('game state manager pauses and resumes a level transition without changing it', () => {
  const stateManager = new GameStateManager();
  stateManager.transition(GAME_STATES.PLAYING);
  stateManager.transition(GAME_STATES.LEVEL_TRANSITION);

  assert.equal(stateManager.pause(), true);
  assert.equal(stateManager.resume(), true);
  assert.equal(stateManager.state, GAME_STATES.LEVEL_TRANSITION);
  assert.equal(stateManager.transition(GAME_STATES.READY), true);
});
