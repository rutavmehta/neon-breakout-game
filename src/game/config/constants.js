export const GAME_DIMENSIONS = Object.freeze({
  WIDTH: 960,
  HEIGHT: 540,
});

export const GAME_STATES = Object.freeze({
  BOOT: 'boot',
  MENU: 'menu',
  READY: 'ready',
  PLAYING: 'playing',
  PAUSED: 'paused',
  GAME_OVER: 'game-over',
});

export const SCENE_KEYS = Object.freeze({
  BOOT: 'boot',
  PRELOAD: 'preload',
  MAIN_MENU: 'main-menu',
  GAME: 'game',
  PAUSE: 'pause',
  GAME_OVER: 'game-over',
});

export const PHYSICS_SETTINGS = Object.freeze({
  DEFAULT: 'arcade',
  DEBUG: false,
  GRAVITY: Object.freeze({
    x: 0,
    y: 0,
  }),
});

export const GAMEPLAY_DEFAULTS = Object.freeze({
  INITIAL_STATE: GAME_STATES.MENU,
});

export const UI_CONSTANTS = Object.freeze({
  BACKGROUND_COLOR: '#090b1a',
});
