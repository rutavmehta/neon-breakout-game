import Phaser from 'phaser';
import {
  EFFECTS_CONFIG,
  GAME_DIMENSIONS,
  GAME_PALETTE,
} from '../config/constants.js';
import { getBrickBurstParticleCount } from '../utils/effects.js';
import { prefersReducedMotion } from '../utils/motion.js';

export default class EffectsManager {
  constructor(scene) {
    this.scene = scene;
    this.reducedMotion = prefersReducedMotion();
    this.destroyed = false;
    this.ballTrails = new Map();
    this.burstEmitters = new Map();
    this.powerUpTweens = new Map();
    this.paddleTweens = new Map();
    this.paddleMovement = new Map();

    this.ensureParticleTexture();
  }

  ensureParticleTexture() {
    const textureKey = EFFECTS_CONFIG.PARTICLE_TEXTURE_KEY;
    if (this.scene.textures.exists(textureKey)) {
      return;
    }

    const graphics = this.scene.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(0xffffff, 1);
    graphics.fillCircle(8, 8, 8);
    graphics.generateTexture(textureKey, 16, 16);
    graphics.destroy();
  }

  createBurstEmitter(color, depth = 10) {
    const emitter = this.scene.add.particles(
      0,
      0,
      EFFECTS_CONFIG.PARTICLE_TEXTURE_KEY,
      {
        angle: { min: 0, max: 360 },
        alpha: { start: 0.82, end: 0 },
        blendMode: Phaser.BlendModes.ADD,
        frequency: -1,
        lifespan: { min: 180, max: EFFECTS_CONFIG.BURST_LIFESPAN_MS },
        maxAliveParticles: EFFECTS_CONFIG.BURST_MAX_ALIVE_PARTICLES,
        quantity: 1,
        scale: { start: 0.34, end: 0 },
        speed: { min: 55, max: 145 },
        tint: color,
      },
    );
    emitter.setDepth(depth);
    return emitter;
  }

  getBurstEmitter(color, depth = 10) {
    let emitter = this.burstEmitters.get(color);
    if (!emitter || !emitter.active) {
      emitter = this.createBurstEmitter(color, depth);
      this.burstEmitters.set(color, emitter);
    }

    if (emitter.depth !== depth) {
      emitter.setDepth(depth);
    }

    return emitter;
  }

  burst(x, y, color, count, depth = 10) {
    if (this.reducedMotion || this.destroyed || !this.scene) {
      return;
    }

    this.getBurstEmitter(color, depth).emitParticleAt(
      x,
      y,
      Math.min(count, EFFECTS_CONFIG.BURST_MAX_ALIVE_PARTICLES),
    );
  }

  createTrailEmitter(ball, color, fire = false) {
    const emitter = this.scene.add.particles(ball.x, ball.y, EFFECTS_CONFIG.PARTICLE_TEXTURE_KEY, {
      angle: { min: 0, max: 360 },
      alpha: { start: fire ? 0.72 : 0.54, end: 0 },
      blendMode: Phaser.BlendModes.ADD,
      frequency: fire
        ? EFFECTS_CONFIG.FIRE_TRAIL_FREQUENCY_MS
        : EFFECTS_CONFIG.NORMAL_TRAIL_FREQUENCY_MS,
      lifespan: fire ? 310 : 230,
      maxAliveParticles: fire
        ? EFFECTS_CONFIG.FIRE_TRAIL_MAX_PARTICLES
        : EFFECTS_CONFIG.NORMAL_TRAIL_MAX_PARTICLES,
      quantity: 1,
      scale: { start: fire ? 0.48 : 0.35, end: 0 },
      speed: fire ? { min: 8, max: 28 } : { min: 2, max: 14 },
      tint: color,
    });

    emitter.setDepth(7);
    emitter.startFollow(ball);
    emitter.stop(true);
    return emitter;
  }

  attachBall(ball) {
    if (this.reducedMotion || this.destroyed || this.ballTrails.has(ball)) {
      return;
    }

    this.ballTrails.set(ball, {
      normal: this.createTrailEmitter(ball, GAME_PALETTE.ELECTRIC_CYAN),
      fire: this.createTrailEmitter(ball, GAME_PALETTE.NEON_RED, true),
      active: null,
    });
  }

  onBallLaunched(ball) {
    const trail = this.ballTrails.get(ball);
    if (trail) {
      this.startBallTrail(ball, trail);
    }

    this.burst(ball.x, ball.y, ball.isFireBall ? GAME_PALETTE.NEON_RED : GAME_PALETTE.ELECTRIC_CYAN, 5);
  }

  startBallTrail(ball, trail = this.ballTrails.get(ball)) {
    if (!trail || this.reducedMotion || this.destroyed) {
      return;
    }

    const emitter = ball.isFireBall ? trail.fire : trail.normal;
    if (trail.active === emitter) {
      return;
    }

    trail.active?.stop(true);
    trail.active = emitter;
    emitter.start();
  }

  setBallFire(ball, active) {
    const trail = this.ballTrails.get(ball);
    if (!trail || !ball.isLaunched) {
      return;
    }

    if (active) {
      this.burst(ball.x, ball.y, GAME_PALETTE.NEON_RED, 7);
    }
    this.startBallTrail(ball, trail);
  }

  stopBallTrail(ball) {
    const trail = this.ballTrails.get(ball);
    if (!trail) {
      return;
    }

    trail.active?.stop(false);
    trail.active = null;
  }

  removeBall(ball) {
    const trail = this.ballTrails.get(ball);
    if (!trail) {
      return;
    }

    trail.normal.destroy();
    trail.fire.destroy();
    this.ballTrails.delete(ball);
  }

  brickDestroyed(x, y, color, type) {
    this.burst(x, y, color, getBrickBurstParticleCount(type));
  }

  wallHit(ball) {
    this.burst(ball.x, ball.y, GAME_PALETTE.ELECTRIC_CYAN, 2);
  }

  paddleHit(ball, paddle) {
    this.burst(ball.x, ball.y, GAME_PALETTE.ELECTRIC_CYAN, 4);
    this.pulsePaddle(paddle);
  }

  setPaddleMoving(paddle, moving) {
    const previous = this.paddleMovement.get(paddle);
    if (previous === moving) {
      return;
    }

    this.paddleMovement.set(paddle, moving);
    if (this.reducedMotion || previous === undefined || !paddle.glow || !this.scene) {
      return;
    }

    this.scene.tweens.killTweensOf(paddle.glow);
    paddle.glow.setAlpha(moving ? 0.88 : 1);
    this.addPaddleTween(paddle, moving ? 1 : 0.78, moving ? 100 : 150);
  }

  pulsePaddle(paddle) {
    if (this.reducedMotion || this.destroyed || !this.scene || !paddle?.glow) {
      return;
    }

    this.scene.tweens.killTweensOf(paddle.glow);
    paddle.glow.setAlpha(1);
    this.addPaddleTween(
      paddle,
      this.paddleMovement.get(paddle) ? 1 : 0.78,
      150,
    );
  }

  addPaddleTween(paddle, alpha, duration) {
    const tween = this.scene.tweens.add({
      targets: paddle.glow,
      alpha,
      duration,
      ease: 'Sine.Out',
      onComplete: () => this.paddleTweens.delete(paddle),
    });
    this.paddleTweens.set(paddle, tween);
  }

  attachPowerUp(powerUp) {
    if (this.reducedMotion || this.destroyed || !powerUp.glow) {
      return;
    }

    const tween = this.scene.tweens.add({
      targets: powerUp.glow,
      alpha: 0.28,
      duration: 720,
      ease: 'Sine.InOut',
      yoyo: true,
      repeat: -1,
    });
    this.powerUpTweens.set(powerUp, tween);
  }

  detachPowerUp(powerUp) {
    if (powerUp?.glow && this.scene) {
      this.scene.tweens.killTweensOf(powerUp.glow);
    }
    this.powerUpTweens.delete(powerUp);
  }

  powerUpCollected(powerUp) {
    this.detachPowerUp(powerUp);
    this.burst(powerUp.x, powerUp.y, powerUp.color, 12);
  }

  powerUpExpired(paddle, color) {
    this.burst(paddle.x, paddle.y, color, 5);
  }

  levelTransition() {
    this.burst(
      GAME_DIMENSIONS.WIDTH / 2,
      GAME_DIMENSIONS.HEIGHT / 2,
      GAME_PALETTE.ELECTRIC_VIOLET,
      12,
    );
  }

  showResult(victory) {
    if (victory) {
      this.burst(340, 210, GAME_PALETTE.ELECTRIC_CYAN, 9, 100);
      this.burst(480, 190, GAME_PALETTE.ELECTRIC_VIOLET, 9, 100);
      this.burst(620, 210, GAME_PALETTE.NEON_MAGENTA, 9, 100);
      return;
    }

    this.burst(410, 184, GAME_PALETTE.NEON_RED, 6, 100);
    this.burst(550, 184, GAME_PALETTE.NEON_MAGENTA, 6, 100);
  }

  destroy() {
    if (this.destroyed) {
      return;
    }

    this.destroyed = true;
    for (const [ball, trail] of this.ballTrails) {
      trail.normal.destroy();
      trail.fire.destroy();
      this.ballTrails.delete(ball);
    }

    for (const powerUp of this.powerUpTweens.keys()) {
      this.detachPowerUp(powerUp);
    }

    for (const paddle of this.paddleTweens.keys()) {
      if (paddle.glow) {
        this.scene.tweens.killTweensOf(paddle.glow);
      }
    }
    this.paddleTweens.clear();
    this.paddleMovement.clear();

    for (const emitter of this.burstEmitters.values()) {
      emitter.destroy();
    }
    this.burstEmitters.clear();
    this.scene = null;
  }
}
