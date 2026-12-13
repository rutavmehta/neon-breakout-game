import Phaser from 'phaser';
import {
  ARENA_LAYOUT,
  BALL_CONFIG,
  BRICK_LAYOUT,
  GAME_DIMENSIONS,
  PADDLE_CONFIG,
  SCENE_KEYS,
} from '../config/constants.js';
import Ball from '../objects/Ball.js';
import Brick from '../objects/Brick.js';
import Paddle from '../objects/Paddle.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.GAME);
    this.arenaGraphics = null;
    this.paddle = null;
    this.ball = null;
    this.bricks = [];
  }

  create() {
    this.arenaGraphics = this.drawArena();
    this.bricks = this.createBricks();

    const paddleY = ARENA_LAYOUT.BOTTOM - PADDLE_CONFIG.BOTTOM_OFFSET;
    this.paddle = new Paddle(this, {
      x: GAME_DIMENSIONS.WIDTH / 2,
      y: paddleY,
      minX: ARENA_LAYOUT.LEFT,
      maxX: ARENA_LAYOUT.RIGHT,
      width: PADDLE_CONFIG.WIDTH,
      height: PADDLE_CONFIG.HEIGHT,
      speed: PADDLE_CONFIG.MOVE_SPEED,
      wallInset: PADDLE_CONFIG.WALL_INSET,
      color: PADDLE_CONFIG.COLOR,
    });

    this.ball = new Ball(
      this,
      GAME_DIMENSIONS.WIDTH / 2,
      paddleY - PADDLE_CONFIG.HEIGHT / 2 - BALL_CONFIG.RADIUS - BALL_CONFIG.PADDLE_GAP,
      {
        radius: BALL_CONFIG.RADIUS,
        color: BALL_CONFIG.COLOR,
        coreColor: BALL_CONFIG.CORE_COLOR,
      },
    );

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanup, this);
  }

  update(_time, delta) {
    this.paddle?.update(delta);
  }

  drawArena() {
    const graphics = this.add.graphics().setDepth(-10);
    const { LEFT, RIGHT, TOP, BOTTOM, CORNER_RADIUS } = ARENA_LAYOUT;
    const width = RIGHT - LEFT;
    const height = BOTTOM - TOP;

    graphics.fillStyle(0x080611, 1);
    graphics.fillRect(0, 0, GAME_DIMENSIONS.WIDTH, GAME_DIMENSIONS.HEIGHT);
    graphics.fillStyle(0x31104f, 0.18);
    graphics.fillCircle(GAME_DIMENSIONS.WIDTH / 2, TOP + 110, 270);
    graphics.fillStyle(0x111027, 0.52);
    graphics.fillRoundedRect(LEFT, TOP, width, height, CORNER_RADIUS);

    graphics.lineStyle(8, 0x8b5cf6, 0.06);
    graphics.strokeRoundedRect(LEFT, TOP, width, height, CORNER_RADIUS);
    graphics.lineStyle(1, 0x704c9f, 0.7);
    graphics.strokeRoundedRect(LEFT, TOP, width, height, CORNER_RADIUS);
    graphics.lineStyle(1, 0xec4899, 0.5);
    graphics.strokeRoundedRect(LEFT + 6, TOP + 6, width - 12, height - 12, CORNER_RADIUS - 4);

    graphics.lineStyle(6, 0xec4899, 0.08);
    graphics.lineBetween(LEFT + 2, TOP + 22, LEFT + 2, BOTTOM - 18);
    graphics.lineStyle(1.5, 0xec4899, 0.82);
    graphics.lineBetween(LEFT + 2, TOP + 22, LEFT + 2, BOTTOM - 18);
    graphics.lineStyle(6, 0x00e5ff, 0.07);
    graphics.lineBetween(RIGHT - 2, TOP + 22, RIGHT - 2, BOTTOM - 18);
    graphics.lineStyle(1.5, 0x00e5ff, 0.74);
    graphics.lineBetween(RIGHT - 2, TOP + 22, RIGHT - 2, BOTTOM - 18);

    graphics.lineStyle(1, 0x574076, 0.36);
    graphics.lineBetween(LEFT + 14, TOP + 46, RIGHT - 14, TOP + 46);
    graphics.lineStyle(1, 0x8b5cf6, 0.42);
    graphics.lineBetween(LEFT + 14, BOTTOM - 25, RIGHT - 14, BOTTOM - 25);

    return graphics;
  }

  createBricks() {
    const {
      ROWS,
      COLUMNS,
      WIDTH,
      HEIGHT,
      GAP_X,
      GAP_Y,
      TOP,
      COLORS,
    } = BRICK_LAYOUT;
    const formationWidth = COLUMNS * WIDTH + (COLUMNS - 1) * GAP_X;
    const firstCenterX = (GAME_DIMENSIONS.WIDTH - formationWidth) / 2 + WIDTH / 2;
    const bricks = [];

    for (let row = 0; row < ROWS; row += 1) {
      for (let column = 0; column < COLUMNS; column += 1) {
        bricks.push(
          new Brick(
            this,
            firstCenterX + column * (WIDTH + GAP_X),
            TOP + row * (HEIGHT + GAP_Y) + HEIGHT / 2,
            {
              row,
              column,
              width: WIDTH,
              height: HEIGHT,
              color: COLORS[row % COLORS.length],
            },
          ),
        );
      }
    }

    return bricks;
  }

  cleanup() {
    for (const brick of this.bricks) {
      brick.destroy();
    }
    this.bricks = [];

    this.paddle?.destroy();
    this.paddle = null;
    this.ball?.destroy();
    this.ball = null;
    this.arenaGraphics?.destroy();
    this.arenaGraphics = null;
  }
}
