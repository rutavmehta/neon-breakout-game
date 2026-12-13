import Phaser from 'phaser';
import {
  ARENA_LAYOUT,
  BALL_CONFIG,
  PADDLE_CONFIG,
  POWER_UP_CONFIG,
} from '../config/constants.js';
import Ball from '../objects/Ball.js';

export default class BallManager {
  constructor(scene, paddle, effectsManager = null) {
    this.scene = scene;
    this.paddle = paddle;
    this.effectsManager = effectsManager;
    this.balls = [];
    this.baseSpeed = BALL_CONFIG.SPEED;
    this.speedMultiplier = 1;
    this.fireBallActive = false;
    this.group = scene.physics.add.group({ allowGravity: false });
    this.createWaitingBall();
  }

  createBall(x, y) {
    const ball = new Ball(this.scene, x, y, {
      radius: BALL_CONFIG.RADIUS,
      color: BALL_CONFIG.COLOR,
      coreColor: BALL_CONFIG.CORE_COLOR,
      speed: this.getEffectiveSpeed(),
    });

    this.scene.physics.add.existing(ball);
    this.group.add(ball);
    ball.body.setCircle(BALL_CONFIG.RADIUS);
    ball.body.setAllowGravity(false);
    ball.body.setBounce(BALL_CONFIG.BOUNCE);
    ball.body.setCollideWorldBounds(true, BALL_CONFIG.BOUNCE, BALL_CONFIG.BOUNCE, true);
    this.balls.push(ball);
    ball.setFireBall(this.fireBallActive);
    this.effectsManager?.attachBall(ball);
    return ball;
  }

  createWaitingBall() {
    const y = this.paddle.y
      - PADDLE_CONFIG.HEIGHT / 2
      - BALL_CONFIG.RADIUS
      - BALL_CONFIG.PADDLE_GAP;
    const ball = this.createBall(this.paddle.x, y);
    ball.attachAbovePaddle(this.paddle);
    return ball;
  }

  getBalls() {
    return this.balls.filter((ball) => ball.active);
  }

  getEffectiveSpeed() {
    return Phaser.Math.Clamp(
      this.baseSpeed * this.speedMultiplier,
      BALL_CONFIG.MIN_SPEED,
      BALL_CONFIG.MAX_SPEED,
    );
  }

  setLevelSpeed(speed) {
    this.baseSpeed = Phaser.Math.Clamp(speed, BALL_CONFIG.MIN_SPEED, BALL_CONFIG.MAX_SPEED);
    this.applySpeed();
  }

  setSpeedMultiplier(multiplier) {
    if (!Number.isFinite(multiplier) || multiplier <= 0) {
      throw new RangeError('Ball speed multiplier must be a positive finite number.');
    }

    this.speedMultiplier = multiplier;
    this.applySpeed();
  }

  applySpeed() {
    const speed = this.getEffectiveSpeed();
    for (const ball of this.getBalls()) {
      ball.setSpeed(speed);
    }
  }

  setFireBall(active) {
    this.fireBallActive = active;
    for (const ball of this.getBalls()) {
      ball.setFireBall(active);
      this.effectsManager?.setBallFire(ball, active);
    }
  }

  launchWaitingBall() {
    const ball = this.getBalls().find((candidate) => !candidate.isLaunched);
    const launched = ball?.launch() ?? false;
    if (launched) {
      this.effectsManager?.onBallLaunched(ball);
    }
    return launched;
  }

  addExtraBalls(count) {
    const source = this.getBalls().find((ball) => ball.isLaunched);
    if (!source) {
      return 0;
    }

    const remainingSlots = Math.max(
      0,
      POWER_UP_CONFIG.MAX_ACTIVE_BALLS - this.getBalls().length,
    );
    const numberToAdd = Math.min(count, remainingSlots);
    if (numberToAdd === 0) {
      return 0;
    }

    const velocity = source.body.velocity;
    const sourceAngle = Math.atan2(velocity.y, velocity.x);

    for (let index = 0; index < numberToAdd; index += 1) {
      const direction = index % 2 === 0 ? 1 : -1;
      const angle = sourceAngle + direction * (0.28 + Math.floor(index / 2) * 0.18);
      const ball = this.createBall(source.x, source.y);
      if (ball.launchAtAngle(angle)) {
        this.effectsManager?.onBallLaunched(ball);
      }
    }

    return numberToAdd;
  }

  removeBall(ball) {
    const index = this.balls.indexOf(ball);
    if (index === -1) {
      return false;
    }

    this.balls.splice(index, 1);
    this.effectsManager?.removeBall(ball);
    if (this.group?.children?.entries) {
      this.group.remove(ball, false, false);
    }
    ball.destroy();
    return true;
  }

  resetToSingleBall() {
    for (const ball of [...this.balls]) {
      this.removeBall(ball);
    }

    return this.createWaitingBall();
  }

  freezeAll() {
    for (const ball of this.getBalls()) {
      ball.body.moves = false;
      ball.body.setVelocity(0, 0);
      this.effectsManager?.stopBallTrail(ball);
    }
  }

  update() {
    for (const ball of this.getBalls()) {
      ball.normalizeVelocity();
      if (ball.isLaunched && ball.body.bottom > ARENA_LAYOUT.BOTTOM) {
        this.removeBall(ball);
      }
    }
  }

  destroy() {
    for (const ball of [...this.balls]) {
      this.removeBall(ball);
    }

    if (this.group?.children?.entries) {
      this.group.destroy(false);
    }
    this.group = null;
    this.scene = null;
    this.paddle = null;
    this.effectsManager = null;
  }
}
