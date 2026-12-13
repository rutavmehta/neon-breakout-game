import { GAME_STATES } from '../config/constants.js';

const TRANSITIONS = Object.freeze({
  [GAME_STATES.READY]: [GAME_STATES.PLAYING, GAME_STATES.PAUSED],
  [GAME_STATES.PLAYING]: [
    GAME_STATES.BALL_LOST,
    GAME_STATES.LEVEL_TRANSITION,
    GAME_STATES.PAUSED,
    GAME_STATES.GAME_OVER,
    GAME_STATES.VICTORY,
  ],
  [GAME_STATES.BALL_LOST]: [GAME_STATES.READY, GAME_STATES.GAME_OVER],
  [GAME_STATES.LEVEL_TRANSITION]: [GAME_STATES.READY, GAME_STATES.PAUSED, GAME_STATES.VICTORY],
  [GAME_STATES.PAUSED]: [
    GAME_STATES.READY,
    GAME_STATES.PLAYING,
    GAME_STATES.LEVEL_TRANSITION,
  ],
  [GAME_STATES.GAME_OVER]: [],
  [GAME_STATES.VICTORY]: [],
});

export default class GameStateManager {
  constructor(initialState = GAME_STATES.READY) {
    this.state = initialState;
    this.previousState = null;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  transition(nextState) {
    if (!TRANSITIONS[this.state]?.includes(nextState)) {
      return false;
    }

    const previousState = this.state;
    this.state = nextState;
    this.notify(previousState);
    return true;
  }

  pause() {
    if (this.state !== GAME_STATES.READY
      && this.state !== GAME_STATES.PLAYING
      && this.state !== GAME_STATES.LEVEL_TRANSITION) {
      return false;
    }

    this.previousState = this.state;
    return this.transition(GAME_STATES.PAUSED);
  }

  resume() {
    if (this.state !== GAME_STATES.PAUSED || !this.previousState) {
      return false;
    }

    const nextState = this.previousState;
    this.previousState = null;
    return this.transition(nextState);
  }

  notify(previousState) {
    for (const listener of this.listeners) {
      listener(this.state, previousState);
    }
  }
}
