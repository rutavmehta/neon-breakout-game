import Phaser from 'phaser';
import { BALL_CONFIG, GAME_PALETTE, PADDLE_CONFIG } from '../config/constants.js';

export default class Ball extends Phaser.GameObjects.Container {
  constructor(scene, x, y, {
    radius,
    color,
    coreColor,
    speed = BALL_CONFIG.SPEED,
  }) {
    super(scene, x, y);

    this.setName('ball');
    this.radius = radius;
    this.color = color;
    this.coreColor = coreColor;
    this.speed = speed;
    this.isFireBall = false;
    this.isLaunched = false;
    this.reducedMotion = typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.appearance = scene.add.graphics();
    this.drawAppearance();

    this.add(this.appearance);
    this.setSize(radius * 2, radius * 2);
    scene.add.existing(this);
    this.setDepth(9);
  }

  launch() {
    if (!this.body || this.isLaunched) {
      return false;
    }

    return this.launchAtAngle(Math.atan2(
      BALL_CONFIG.INITIAL_VELOCITY_Y,
      BALL_CONFIG.INITIAL_VELOCITY_X,
    ));
  }

  launchAtAngle(angle) {
    if (!this.body || this.isLaunched) {
      return false;
    }

    this.isLaunched = true;
    this.body.moves = true;
    this.body.setVelocity(Math.cos(angle) * this.speed, Math.sin(angle) * this.speed);
    this.normalizeVelocity();
    return true;
  }

  setSpeed(speed) {
    if (!Number.isFinite(speed) || speed <= 0) {
      throw new RangeError('Ball speed must be a positive finite number.');
    }

    this.speed = speed;
    this.normalizeVelocity();
  }

  setFireBall(active) {
    if (this.isFireBall === active) {
      return;
    }

    this.isFireBall = active;
    this.drawAppearance();
  }

  drawAppearance() {
    const color = this.isFireBall ? GAME_PALETTE.NEON_RED : this.color;
    this.appearance.clear();
    this.appearance.fillStyle(
      this.isFireBall ? GAME_PALETTE.NEON_MAGENTA : GAME_PALETTE.ELECTRIC_VIOLET,
      0.12,
    );
    this.appearance.fillCircle(0, 0, this.radius + 8);
    this.appearance.fillStyle(color, 0.2);
    this.appearance.fillCircle(0, 0, this.radius + 4);
    this.appearance.fillStyle(color, 0.96);
    this.appearance.fillCircle(0, 0, this.radius);
    this.appearance.fillStyle(this.coreColor, 0.96);
    this.appearance.fillCircle(-2, -2, this.radius * 0.48);
    this.appearance.fillStyle(0xffffff, 0.88);
    this.appearance.fillCircle(-3, -3, this.radius * 0.22);
  }

  attachAbovePaddle(paddle) {
    if (this.isLaunched) {
      return;
    }

    const x = paddle.x;
    const y = paddle.y
      - PADDLE_CONFIG.HEIGHT / 2
      - this.radius
      - BALL_CONFIG.PADDLE_GAP;

    this.setPosition(x, y);

    if (this.body) {
      this.body.moves = false;
      this.body.setVelocity(0, 0);
    }
  }

  resetAbovePaddle(paddle) {
    this.isLaunched = false;
    this.attachAbovePaddle(paddle);
  }

  bounceFromPaddle(paddle) {
    if (!this.body) {
      return;
    }

    const hitPosition = Phaser.Math.Clamp(
      (this.x - paddle.x) / (paddle.width / 2),
      -1,
      1,
    );
    const maxHorizontalSpeed = this.speed
      * Math.sin(BALL_CONFIG.MAX_PADDLE_BOUNCE_ANGLE);
    const velocityX = hitPosition * maxHorizontalSpeed;
    const velocityY = -Math.sqrt(
      this.speed ** 2 - velocityX ** 2,
    );

    this.body.setVelocity(velocityX, velocityY);
    this.flashOnImpact();
  }

  normalizeVelocity() {
    if (!this.body || !this.isLaunched) {
      return;
    }

    const { x, y } = this.body.velocity;
    const currentSpeed = Math.hypot(x, y);

    if (currentSpeed === 0) {
      this.body.setVelocity(0, -this.speed);
      return;
    }

    let directionX = x / currentSpeed;
    let directionY = y / currentSpeed;

    if (Math.abs(directionY) < BALL_CONFIG.MIN_VERTICAL_SPEED_RATIO) {
      directionY = Math.sign(directionY || -1)
        * BALL_CONFIG.MIN_VERTICAL_SPEED_RATIO;
      directionX = Math.sign(directionX || 1)
        * Math.sqrt(1 - BALL_CONFIG.MIN_VERTICAL_SPEED_RATIO ** 2);
    }

    this.body.setVelocity(
      directionX * this.speed,
      directionY * this.speed,
    );
  }

  flashOnImpact() {
    if (this.reducedMotion || !this.scene) {
      return;
    }

    this.scene.tweens.killTweensOf(this);
    this.setAlpha(BALL_CONFIG.IMPACT_FLASH_ALPHA);
    this.scene.tweens.add({
      targets: this,
      alpha: 1,
      duration: BALL_CONFIG.IMPACT_FLASH_DURATION,
      ease: 'Quad.Out',
    });
  }

  destroy(fromScene) {
    if (this.scene) {
      this.scene.tweens.killTweensOf(this);
    }

    super.destroy(fromScene);
  }
}
