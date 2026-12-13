import assert from 'node:assert/strict';
import test from 'node:test';
import { GAME_STATES, LIVES_CONFIG, SCORING_CONFIG } from '../../src/game/config/constants.js';
import GameStateManager from '../../src/game/systems/GameStateManager.js';
import LivesManager from '../../src/game/systems/LivesManager.js';
import ScoreManager from '../../src/game/systems/ScoreManager.js';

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
