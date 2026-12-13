import Phaser from 'phaser';
import {
  ARENA_LAYOUT,
  BALL_CONFIG,
  BRICK_LAYOUT,
  GAME_DIMENSIONS,
  GAME_PALETTE,
  GAME_STATES,
  LIVES_CONFIG,
  PADDLE_CONFIG,
  SCENE_KEYS,
} from '../config/constants.js';
import Ball from '../objects/Ball.js';
import Brick from '../objects/Brick.js';
import Paddle from '../objects/Paddle.js';
import GameStateManager from '../systems/GameStateManager.js';
import HUD from '../systems/HUD.js';
import LivesManager from '../systems/LivesManager.js';
import ScoreManager from '../systems/ScoreManager.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.GAME);
    this.arenaGraphics = null;
    this.paddle = null;
    this.ball = null;
    this.bricks = [];
    this.brickGroup = null;
    this.paddleCollider = null;
    this.brickCollider = null;
    this.scoreManager = null;
    this.livesManager = null;
    this.stateManager = null;
    this.hud = null;
    this.keyboard = null;
  }

  create() {
    this.scoreManager = new ScoreManager();
    this.livesManager = new LivesManager(LIVES_CONFIG.STARTING_LIVES);
    this.stateManager = new GameStateManager();

    this.physics.world.setBounds(
      ARENA_LAYOUT.LEFT,
      ARENA_LAYOUT.TOP,
      ARENA_LAYOUT.RIGHT - ARENA_LAYOUT.LEFT,
      ARENA_LAYOUT.BOTTOM - ARENA_LAYOUT.TOP,
    );
    this.physics.world.setBoundsCollision(true, true, true, false);

    this.arenaGraphics = this.drawArena();
    this.brickGroup = this.physics.add.staticGroup();
    this.bricks = this.createBricks();
    for (const brick of this.bricks) {
      this.brickGroup.add(brick);
    }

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

    this.physics.add.existing(this.paddle);
    this.paddle.body.setSize(PADDLE_CONFIG.WIDTH, PADDLE_CONFIG.HEIGHT);
    this.paddle.body.setAllowGravity(false);
    this.paddle.body.setImmovable(true);
    this.paddle.body.setBoundsRectangle(new Phaser.Geom.Rectangle(
      this.paddle.minX - PADDLE_CONFIG.WIDTH / 2,
      ARENA_LAYOUT.TOP,
      this.paddle.maxX - this.paddle.minX + PADDLE_CONFIG.WIDTH,
      ARENA_LAYOUT.BOTTOM - ARENA_LAYOUT.TOP,
    ));
    this.paddle.body.setCollideWorldBounds(true, 0, 0);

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

    this.physics.add.existing(this.ball);
    this.ball.body.setCircle(BALL_CONFIG.RADIUS);
    this.ball.body.setAllowGravity(false);
    this.ball.body.setBounce(BALL_CONFIG.BOUNCE);
    this.ball.body.setCollideWorldBounds(true, BALL_CONFIG.BOUNCE, BALL_CONFIG.BOUNCE);

    this.hud = new HUD(this, this.scoreManager, this.livesManager);
    this.keyboard = this.input.keyboard;
    this.keyboard.on('keydown', this.handleKeyDown, this);

    this.paddleCollider = this.physics.add.collider(
      this.ball,
      this.paddle,
      this.handlePaddleCollision,
      undefined,
      this,
    );
    this.brickCollider = this.physics.add.collider(
      this.ball,
      this.brickGroup,
      this.handleBrickCollision,
      undefined,
      this,
    );

    this.events.on(Phaser.Scenes.Events.POST_UPDATE, this.syncAttachedBall, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanup, this);
  }

  update() {
    if (this.stateManager?.state === GAME_STATES.PAUSED) {
      return;
    }

    this.paddle?.update();

    if (!this.ball || !this.paddle) {
      return;
    }

    if (!this.ball.isLaunched) {
      return;
    }

    if (this.ball.body.bottom >= ARENA_LAYOUT.BOTTOM) {
      this.handleBallLost();
      return;
    }

    this.ball.normalizeVelocity();
  }

  syncAttachedBall() {
    if (this.ball && this.paddle && !this.ball.isLaunched) {
      this.ball.attachAbovePaddle(this.paddle);
    }
  }

  handlePaddleCollision() {
    this.ball.bounceFromPaddle(this.paddle);
  }

  handleBrickCollision(_ball, brick) {
    if (!brick.destroyOnImpact(this.brickGroup)) {
      return;
    }

    this.ball.flashOnImpact();
    this.bricks = this.bricks.filter((remainingBrick) => remainingBrick !== brick);
    this.scoreManager.registerBrick(brick);

    if (this.bricks.length === 0 && this.stateManager.transition(GAME_STATES.VICTORY)) {
      this.showResult('victory');
    }
  }

  handleKeyDown(event) {
    if (event.code === 'Space' || event.key === ' ') {
      event.preventDefault();
      if (this.stateManager.state === GAME_STATES.READY && this.ball.launch()) {
        this.stateManager.transition(GAME_STATES.PLAYING);
      }
      return;
    }

    if (event.code === 'Escape' || event.code === 'KeyP') {
      event.preventDefault();
      this.pauseGame();
    }
  }

  handleBallLost() {
    if (!this.stateManager.transition(GAME_STATES.BALL_LOST)) {
      return;
    }

    this.ball.resetAbovePaddle(this.paddle);
    this.livesManager.loseLife();

    if (this.livesManager.remainingLives === 0) {
      this.stateManager.transition(GAME_STATES.GAME_OVER);
      this.showResult('game-over');
      return;
    }

    this.stateManager.transition(GAME_STATES.READY);
  }

  pauseGame() {
    if (!this.stateManager.pause()) {
      return;
    }

    this.paddle.stopMovement();
    this.scene.launch(SCENE_KEYS.PAUSE, { gameSceneKey: SCENE_KEYS.GAME });
    this.scene.pause(SCENE_KEYS.GAME);
  }

  showResult(outcome) {
    this.scene.start(SCENE_KEYS.GAME_OVER, {
      outcome,
      score: this.scoreManager.score,
      lives: this.livesManager.remainingLives,
    });
  }

  drawArena() {
    const graphics = this.add.graphics().setDepth(-10);
    const { LEFT, RIGHT, TOP, BOTTOM, CORNER_RADIUS } = ARENA_LAYOUT;
    const width = RIGHT - LEFT;
    const height = BOTTOM - TOP;

    graphics.fillStyle(GAME_PALETTE.BACKGROUND, 1);
    graphics.fillRect(0, 0, GAME_DIMENSIONS.WIDTH, GAME_DIMENSIONS.HEIGHT);
    graphics.fillStyle(GAME_PALETTE.ELECTRIC_VIOLET, 0.12);
    graphics.fillCircle(GAME_DIMENSIONS.WIDTH / 2, TOP + 110, 270);
    graphics.fillStyle(GAME_PALETTE.CHARCOAL, 0.8);
    graphics.fillRoundedRect(LEFT, TOP, width, height, CORNER_RADIUS);

    graphics.lineStyle(8, GAME_PALETTE.ELECTRIC_VIOLET, 0.06);
    graphics.strokeRoundedRect(LEFT, TOP, width, height, CORNER_RADIUS);
    graphics.lineStyle(1, GAME_PALETTE.ELECTRIC_VIOLET, 0.7);
    graphics.strokeRoundedRect(LEFT, TOP, width, height, CORNER_RADIUS);
    graphics.lineStyle(1, GAME_PALETTE.NEON_MAGENTA, 0.5);
    graphics.strokeRoundedRect(LEFT + 6, TOP + 6, width - 12, height - 12, CORNER_RADIUS - 4);

    graphics.lineStyle(6, GAME_PALETTE.NEON_MAGENTA, 0.08);
    graphics.lineBetween(LEFT + 2, TOP + 22, LEFT + 2, BOTTOM - 18);
    graphics.lineStyle(1.5, GAME_PALETTE.NEON_MAGENTA, 0.82);
    graphics.lineBetween(LEFT + 2, TOP + 22, LEFT + 2, BOTTOM - 18);
    graphics.lineStyle(6, GAME_PALETTE.ELECTRIC_CYAN, 0.07);
    graphics.lineBetween(RIGHT - 2, TOP + 22, RIGHT - 2, BOTTOM - 18);
    graphics.lineStyle(1.5, GAME_PALETTE.ELECTRIC_CYAN, 0.74);
    graphics.lineBetween(RIGHT - 2, TOP + 22, RIGHT - 2, BOTTOM - 18);

    graphics.lineStyle(1, GAME_PALETTE.ELECTRIC_VIOLET, 0.3);
    graphics.lineBetween(LEFT + 14, TOP + 46, RIGHT - 14, TOP + 46);
    graphics.lineStyle(1, GAME_PALETTE.NEON_PURPLE, 0.42);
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
      TYPES,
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
              type: TYPES[row % TYPES.length].id,
              width: WIDTH,
              height: HEIGHT,
              color: TYPES[row % TYPES.length].color,
            },
          ),
        );
      }
    }

    return bricks;
  }

  cleanup() {
    this.events.off(Phaser.Scenes.Events.POST_UPDATE, this.syncAttachedBall, this);
    this.keyboard?.off('keydown', this.handleKeyDown, this);
    this.keyboard = null;
    this.paddleCollider?.destroy();
    this.brickCollider?.destroy();
    this.paddleCollider = null;
    this.brickCollider = null;

    for (const brick of this.bricks) {
      brick.destroy();
    }
    this.bricks = [];
    this.brickGroup?.destroy(false);
    this.brickGroup = null;

    this.paddle?.destroy();
    this.paddle = null;
    this.ball?.destroy();
    this.ball = null;
    this.hud?.destroy();
    this.hud = null;
    this.scoreManager = null;
    this.livesManager = null;
    this.stateManager = null;
    this.arenaGraphics?.destroy();
    this.arenaGraphics = null;
  }
}
