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
  ELECTRIC_BLUE: 0x287bff,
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
  MIN_SPEED: 320,
  MAX_SPEED: 510,
  IMPACT_FLASH_ALPHA: 0.62,
  IMPACT_FLASH_DURATION: 70,
});

export const EFFECTS_CONFIG = Object.freeze({
  PARTICLE_TEXTURE_KEY: 'neon-breakout-particle',
  BURST_MAX_ALIVE_PARTICLES: 32,
  BURST_LIFESPAN_MS: 360,
  BRICK_BURST_MIN_PARTICLES: 4,
  BRICK_BURST_MAX_PARTICLES: 10,
  NORMAL_TRAIL_FREQUENCY_MS: 70,
  FIRE_TRAIL_FREQUENCY_MS: 36,
  NORMAL_TRAIL_MAX_PARTICLES: 8,
  FIRE_TRAIL_MAX_PARTICLES: 14,
});

export const BRICK_LAYOUT = Object.freeze({
  COLUMNS: 12,
  WIDTH: 64,
  HEIGHT: 18,
  GAP_X: 8,
  GAP_Y: 10,
  TOP: 123,
});

export const BRICK_SYMBOLS = Object.freeze({
  B: Object.freeze({ id: 'basic', color: GAME_PALETTE.ELECTRIC_CYAN }),
  G: Object.freeze({ id: 'green', color: GAME_PALETTE.LIME_GREEN }),
  U: Object.freeze({ id: 'blue', color: GAME_PALETTE.ELECTRIC_BLUE }),
  P: Object.freeze({ id: 'purple', color: GAME_PALETTE.ELECTRIC_VIOLET }),
  S: Object.freeze({ id: 'special', color: GAME_PALETTE.NEON_MAGENTA }),
});

export const LEVEL_TRANSITION_DURATION_MS = 1400;

export const POWER_UP_CONFIG = Object.freeze({
  FALL_SPEED: 150,
  MAX_ACTIVE_BALLS: 4,
  MULTI_BALL_COUNT: 2,
  PADDLE_WIDTH_MULTIPLIER: 1.5,
  SLOW_BALL_SPEED_MULTIPLIER: 0.78,
  TYPES: Object.freeze([
    Object.freeze({
      id: 'wide-paddle',
      name: 'WIDE PADDLE',
      symbol: 'W',
      color: GAME_PALETTE.ELECTRIC_CYAN,
      durationMs: 12000,
    }),
    Object.freeze({
      id: 'slow-ball',
      name: 'SLOW BALL',
      symbol: 'S',
      color: GAME_PALETTE.ELECTRIC_BLUE,
      durationMs: 10000,
    }),
    Object.freeze({
      id: 'multi-ball',
      name: 'MULTI BALL',
      symbol: 'M',
      color: GAME_PALETTE.NEON_MAGENTA,
      durationMs: 0,
    }),
    Object.freeze({
      id: 'extra-life',
      name: 'EXTRA LIFE',
      symbol: '+',
      color: GAME_PALETTE.LIME_GREEN,
      durationMs: 0,
    }),
    Object.freeze({
      id: 'fire-ball',
      name: 'FIRE BALL',
      symbol: 'F',
      color: GAME_PALETTE.NEON_RED,
      durationMs: 9000,
    }),
  ]),
});

export const SCORING_CONFIG = Object.freeze({
  BRICK_POINTS: Object.freeze({
    basic: 10,
    green: 20,
    blue: 30,
    purple: 40,
    special: 50,
  }),
});

export const LIVES_CONFIG = Object.freeze({
  STARTING_LIVES: 3,
  MAX_LIVES: 5,
});

export const GAME_STATES = Object.freeze({
  BOOT: 'boot',
  MENU: 'menu',
  READY: 'ready',
  PLAYING: 'playing',
  BALL_LOST: 'ball-lost',
  LEVEL_TRANSITION: 'level-transition',
  PAUSED: 'paused',
  GAME_OVER: 'game-over',
  VICTORY: 'victory',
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
