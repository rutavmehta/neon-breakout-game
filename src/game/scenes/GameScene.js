import Phaser from 'phaser';
import {
  ARENA_LAYOUT,
  BRICK_LAYOUT,
  BRICK_SYMBOLS,
  GAME_DIMENSIONS,
  GAME_PALETTE,
  GAME_STATES,
  LEVEL_TRANSITION_DURATION_MS,
  LIVES_CONFIG,
  PADDLE_CONFIG,
  SCENE_KEYS,
} from '../config/constants.js';
import Brick from '../objects/Brick.js';
import Paddle from '../objects/Paddle.js';
import BallManager from '../systems/BallManager.js';
import EffectsManager from '../systems/EffectsManager.js';
import GameStateManager from '../systems/GameStateManager.js';
import HUD from '../systems/HUD.js';
import LevelManager from '../systems/LevelManager.js';
import LivesManager from '../systems/LivesManager.js';
import PowerUpManager from '../systems/PowerUpManager.js';
import ScoreManager from '../systems/ScoreManager.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.GAME);
    this.arenaGraphics = null;
    this.paddle = null;
    this.ball = null;
    this.ballManager = null;
    this.effectsManager = null;
    this.bricks = [];
    this.brickGroup = null;
    this.paddleCollider = null;
    this.brickCollider = null;
    this.fireBallOverlap = null;
    this.powerUpCollider = null;
    this.scoreManager = null;
    this.livesManager = null;
    this.stateManager = null;
    this.levelManager = null;
    this.powerUpManager = null;
    this.hud = null;
    this.keyboard = null;
    this.levelTransitionTimer = null;
    this.isLevelTransitioning = false;
  }

  create() {
    this.scoreManager = new ScoreManager();
    this.livesManager = new LivesManager(
      LIVES_CONFIG.STARTING_LIVES,
      LIVES_CONFIG.MAX_LIVES,
    );
    this.stateManager = new GameStateManager();
    this.levelManager = new LevelManager();
    this.isLevelTransitioning = false;
    this.effectsManager = new EffectsManager(this);

    this.physics.world.setBounds(
      ARENA_LAYOUT.LEFT,
      ARENA_LAYOUT.TOP,
      ARENA_LAYOUT.RIGHT - ARENA_LAYOUT.LEFT,
      ARENA_LAYOUT.BOTTOM - ARENA_LAYOUT.TOP,
    );
    this.physics.world.setBoundsCollision(true, true, true, false);

    this.arenaGraphics = this.drawArena();
    this.brickGroup = this.physics.add.staticGroup();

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
      effectsManager: this.effectsManager,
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

    this.ballManager = new BallManager(this, this.paddle, this.effectsManager);
    this.ball = this.ballManager.getBalls()[0];
    this.hud = new HUD(
      this,
      this.scoreManager,
      this.livesManager,
      this.levelManager,
    );
    this.powerUpManager = new PowerUpManager(this, {
      paddle: this.paddle,
      ballManager: this.ballManager,
      livesManager: this.livesManager,
      hud: this.hud,
      effectsManager: this.effectsManager,
    });

    this.loadBricks(this.levelManager.getCurrentLevel());
    this.paddleCollider = this.physics.add.collider(
      this.ballManager.group,
      this.paddle,
      this.handlePaddleCollision,
      undefined,
      this,
    );
    this.brickCollider = this.physics.add.collider(
      this.ballManager.group,
      this.brickGroup,
      this.handleBrickCollision,
      this.shouldResolveBrickCollision,
      this,
    );
    this.fireBallOverlap = this.physics.add.overlap(
      this.ballManager.group,
      this.brickGroup,
      this.handleFireBallBrickOverlap,
      this.shouldFireBallOverlap,
      this,
    );
    this.powerUpCollider = this.physics.add.overlap(
      this.powerUpManager.group,
      this.paddle,
      this.handlePowerUpCollection,
      undefined,
      this,
    );
    this.physics.world.on('worldbounds', this.handleWorldBounds, this);

    this.keyboard = this.input.keyboard;
    this.keyboard.on('keydown', this.handleKeyDown, this);
    this.events.on(Phaser.Scenes.Events.POST_UPDATE, this.syncAttachedBalls, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanup, this);
    this.hud.showMessage(
      `LEVEL 01 · ${this.levelManager.getCurrentLevel().name} · PRESS SPACE`,
      GAME_PALETTE.ELECTRIC_CYAN,
      2400,
    );
  }

  update() {
    if (this.stateManager?.state === GAME_STATES.PAUSED) {
      return;
    }

    this.paddle?.update();
    this.powerUpManager?.update();

    if (this.stateManager?.state === GAME_STATES.PLAYING) {
      this.ballManager?.update();
      this.ball = this.ballManager?.getBalls()[0] ?? null;

      if (this.ballManager.getBalls().length === 0) {
        this.handleAllBallsLost();
      }
    }
  }

  syncAttachedBalls() {
    if (!this.paddle || !this.ballManager) {
      return;
    }

    for (const ball of this.ballManager.getBalls()) {
      if (!ball.isLaunched) {
        ball.attachAbovePaddle(this.paddle);
      }
    }
  }

  handlePaddleCollision(paddle, ball) {
    if (this.stateManager.state === GAME_STATES.PLAYING) {
      ball.bounceFromPaddle(paddle);
      this.effectsManager?.paddleHit(ball, paddle);
    }
  }

  handleWorldBounds(body, up, down, left, right) {
    const ball = body.gameObject;
    if (this.ballManager?.getBalls().includes(ball) && (up || left || right)) {
      this.effectsManager?.wallHit(ball);
    }
  }

  shouldResolveBrickCollision(ball, brick) {
    return this.stateManager.state === GAME_STATES.PLAYING
      && !this.isLevelTransitioning
      && !ball.isFireBall
      && !brick.isDestroyed;
  }

  shouldFireBallOverlap(ball, brick) {
    return this.stateManager.state === GAME_STATES.PLAYING
      && !this.isLevelTransitioning
      && ball.isFireBall
      && !brick.isDestroyed;
  }

  handleBrickCollision(ball, brick) {
    this.destroyBrick(ball, brick);
  }

  handleFireBallBrickOverlap(ball, brick) {
    this.destroyBrick(ball, brick);
  }

  destroyBrick(ball, brick) {
    if (this.isLevelTransitioning || !brick.destroyOnImpact(this.brickGroup)) {
      return;
    }

    ball.flashOnImpact();
    this.effectsManager?.brickDestroyed(brick.x, brick.y, brick.color, brick.type);
    this.bricks = this.bricks.filter((remainingBrick) => remainingBrick !== brick);
    this.scoreManager.registerBrick(brick);
    this.powerUpManager.spawnAt(
      brick.x,
      brick.y,
      this.levelManager.getCurrentLevel().powerUpDropChance,
    );

    if (this.bricks.length === 0) {
      this.beginLevelTransition();
    }
  }

  handlePowerUpCollection(paddle, powerUp) {
    this.powerUpManager.collect(powerUp);
  }

  handleKeyDown(event) {
    if (event.code === 'Space' || event.key === ' ') {
      event.preventDefault();
      if (this.stateManager.state === GAME_STATES.READY
        && this.ballManager.launchWaitingBall()) {
        this.stateManager.transition(GAME_STATES.PLAYING);
      }
      return;
    }

    if (event.code === 'Escape' || event.code === 'KeyP') {
      event.preventDefault();
      this.pauseGame();
    }
  }

  handleAllBallsLost() {
    if (!this.stateManager.transition(GAME_STATES.BALL_LOST)) {
      return;
    }

    this.livesManager.loseLife();
    if (this.livesManager.remainingLives === 0) {
      this.stateManager.transition(GAME_STATES.GAME_OVER);
      this.showResult('game-over');
      return;
    }

    this.ball = this.ballManager.resetToSingleBall();
    this.stateManager.transition(GAME_STATES.READY);
    this.hud.showMessage('BALL LOST · PRESS SPACE TO RELAUNCH', GAME_PALETTE.NEON_MAGENTA);
  }

  beginLevelTransition() {
    if (this.isLevelTransitioning || this.stateManager.state !== GAME_STATES.PLAYING) {
      return;
    }

    if (!this.stateManager.transition(GAME_STATES.LEVEL_TRANSITION)) {
      return;
    }

    this.isLevelTransitioning = true;
    this.effectsManager?.levelTransition();
    this.powerUpManager.clearDrops();
    this.ballManager.freezeAll();
    this.hud.showMessage(
      `LEVEL ${String(this.levelManager.getCurrentNumber()).padStart(2, '0')} CLEARED`,
      GAME_PALETTE.ELECTRIC_VIOLET,
      LEVEL_TRANSITION_DURATION_MS,
    );
    this.levelTransitionTimer = this.time.delayedCall(
      LEVEL_TRANSITION_DURATION_MS,
      this.completeLevelTransition,
      [],
      this,
    );
  }

  completeLevelTransition() {
    this.levelTransitionTimer = null;
    if (this.stateManager.state !== GAME_STATES.LEVEL_TRANSITION) {
      return;
    }

    if (this.levelManager.isFinalLevel()) {
      this.isLevelTransitioning = false;
      this.stateManager.transition(GAME_STATES.VICTORY);
      this.showResult('victory');
      return;
    }

    const nextLevel = this.levelManager.advance();
    this.ball = this.ballManager.resetToSingleBall();
    this.ballManager.setLevelSpeed(nextLevel.initialBallSpeed);
    this.loadBricks(nextLevel);
    this.hud.updateLevel(nextLevel);
    this.isLevelTransitioning = false;
    this.stateManager.transition(GAME_STATES.READY);
    this.ball = this.ballManager.getBalls()[0];
    this.hud.showMessage(
      `LEVEL ${String(nextLevel.number).padStart(2, '0')} · ${nextLevel.name} · PRESS SPACE`,
      GAME_PALETTE.ELECTRIC_CYAN,
      2400,
    );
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
    this.powerUpManager.clearAll();
    this.scene.start(SCENE_KEYS.GAME_OVER, {
      outcome,
      score: this.scoreManager.score,
      lives: this.livesManager.remainingLives,
    });
  }

  loadBricks(level) {
    for (const brick of this.bricks) {
      if (brick.active) {
        this.brickGroup.remove(brick, false, false);
        brick.destroy();
      }
    }

    this.bricks = this.createBricks(level);
    for (const brick of this.bricks) {
      this.brickGroup.add(brick);
    }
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

  createBricks(level) {
    const { columns, layout } = level;
    const { WIDTH, HEIGHT, GAP_X, GAP_Y, TOP } = BRICK_LAYOUT;
    const formationWidth = columns * WIDTH + (columns - 1) * GAP_X;
    const firstCenterX = (GAME_DIMENSIONS.WIDTH - formationWidth) / 2 + WIDTH / 2;
    const bricks = [];

    layout.forEach((rowPattern, row) => {
      [...rowPattern].forEach((symbol, column) => {
        if (symbol === '.') {
          return;
        }

        const type = BRICK_SYMBOLS[symbol];
        bricks.push(new Brick(
          this,
          firstCenterX + column * (WIDTH + GAP_X),
          TOP + row * (HEIGHT + GAP_Y) + HEIGHT / 2,
          {
            row,
            column,
            type: type.id,
            width: WIDTH,
            height: HEIGHT,
            color: type.color,
          },
        ));
      });
    });

    return bricks;
  }

  cleanup() {
    this.events.off(Phaser.Scenes.Events.POST_UPDATE, this.syncAttachedBalls, this);
    this.physics?.world?.off('worldbounds', this.handleWorldBounds, this);
    this.keyboard?.off('keydown', this.handleKeyDown, this);
    this.keyboard = null;
    this.levelTransitionTimer?.remove(false);
    this.levelTransitionTimer = null;
    this.paddleCollider?.destroy();
    this.brickCollider?.destroy();
    this.fireBallOverlap?.destroy();
    this.powerUpCollider?.destroy();
    this.paddleCollider = null;
    this.brickCollider = null;
    this.fireBallOverlap = null;
    this.powerUpCollider = null;

    this.powerUpManager?.destroy();
    this.powerUpManager = null;
    this.ballManager?.destroy();
    this.ballManager = null;
    this.effectsManager?.destroy();
    this.effectsManager = null;
    this.ball = null;

    for (const brick of this.bricks) {
      if (brick.active) {
        this.brickGroup?.remove(brick, false, false);
        brick.destroy();
      }
    }
    this.bricks = [];
    this.brickGroup?.destroy(false);
    this.brickGroup = null;

    this.paddle?.destroy();
    this.paddle = null;
    this.hud?.destroy();
    this.hud = null;
    this.scoreManager = null;
    this.livesManager = null;
    this.stateManager = null;
    this.levelManager = null;
    this.arenaGraphics?.destroy();
    this.arenaGraphics = null;
  }
}
