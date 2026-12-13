export const GAME_DIMENSIONS = Object.freeze({
  WIDTH: 960,
  HEIGHT: 540,
});

export const GAME_PALETTE = Object.freeze({
  BACKGROUND: 0x08070d,
  CHARCOAL: 0x111019,
  MIDNIGHT_PURPLE: 0x190b29,
  NEON_PURPLE: 0x7800d8,
  ELECTRIC_VIOLET: 0xa020f0,
  NEON_MAGENTA: 0xff36d1,
  ELECTRIC_CYAN: 0x00f5e9,
  LIME_GREEN: 0xb8ff35,
  NEON_RED: 0xff1744,
  CORE_CYAN: 0xcafffb,
});

export const ARENA_LAYOUT = Object.freeze({
  LEFT: 28,
  RIGHT: 932,
  TOP: 28,
  BOTTOM: 512,
  CORNER_RADIUS: 14,
});

export const PADDLE_CONFIG = Object.freeze({
  WIDTH: 120,
  HEIGHT: 18,
  MOVE_SPEED: 540,
  BOTTOM_OFFSET: 40,
  WALL_INSET: 10,
  COLOR: GAME_PALETTE.ELECTRIC_CYAN,
});

export const BALL_CONFIG = Object.freeze({
  RADIUS: 9,
  PADDLE_GAP: 4,
  COLOR: GAME_PALETTE.ELECTRIC_CYAN,
  CORE_COLOR: GAME_PALETTE.CORE_CYAN,
  SPEED: 420,
  INITIAL_VELOCITY_X: 120,
  INITIAL_VELOCITY_Y: -403,
  MIN_VERTICAL_SPEED_RATIO: 0.5,
  MAX_PADDLE_BOUNCE_ANGLE: Math.PI / 3,
  BOUNCE: 1,
  IMPACT_FLASH_ALPHA: 0.62,
  IMPACT_FLASH_DURATION: 70,
});

export const BRICK_LAYOUT = Object.freeze({
  ROWS: 5,
  COLUMNS: 12,
  WIDTH: 64,
  HEIGHT: 18,
  GAP_X: 8,
  GAP_Y: 10,
  TOP: 70,
  COLORS: Object.freeze([
    GAME_PALETTE.ELECTRIC_CYAN,
    GAME_PALETTE.ELECTRIC_VIOLET,
    GAME_PALETTE.NEON_PURPLE,
    GAME_PALETTE.NEON_MAGENTA,
    GAME_PALETTE.LIME_GREEN,
  ]),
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
  BACKGROUND_COLOR: '#08070d',
});
