import {
  ARENA_LAYOUT,
  POWER_UP_CONFIG,
} from '../config/constants.js';
import PowerUp from '../objects/PowerUp.js';

export default class PowerUpManager {
  constructor(scene, {
    paddle,
    ballManager,
    livesManager,
    hud,
    effectsManager = null,
    random = Math.random,
  }) {
    this.scene = scene;
    this.paddle = paddle;
    this.ballManager = ballManager;
    this.livesManager = livesManager;
    this.hud = hud;
    this.effectsManager = effectsManager;
    this.random = random;
    this.group = scene.physics.add.group({ allowGravity: false });
    this.effects = new Map();
  }

  spawnAt(x, y, dropChance) {
    if (!Number.isFinite(dropChance) || dropChance < 0 || dropChance > 1) {
      throw new RangeError('Power-up drop chance must be between zero and one.');
    }

    if (this.random() >= dropChance) {
      return null;
    }

    const types = POWER_UP_CONFIG.TYPES;
    const typeIndex = Math.min(types.length - 1, Math.floor(this.random() * types.length));
    const powerUp = new PowerUp(this.scene, x, y, types[typeIndex]);
    this.scene.physics.add.existing(powerUp);
    this.group.add(powerUp);
    powerUp.body.setCircle(15);
    powerUp.body.setAllowGravity(false);
    powerUp.body.setVelocity(0, POWER_UP_CONFIG.FALL_SPEED);
    this.effectsManager?.attachPowerUp(powerUp);
    return powerUp;
  }

  collect(powerUp) {
    if (!powerUp?.active || powerUp.collected) {
      return false;
    }

    const { id, color } = powerUp;
    powerUp.collected = true;
    this.removeDrop(powerUp, true);

    switch (id) {
      case 'wide-paddle':
        this.activateTimedEffect(id);
        break;
      case 'slow-ball':
        this.activateTimedEffect(id);
        break;
      case 'multi-ball': {
        const addedBalls = this.ballManager.addExtraBalls(POWER_UP_CONFIG.MULTI_BALL_COUNT);
        this.hud.showMessage(
          addedBalls > 0 ? 'MULTI BALL!' : 'MAX BALLS ACTIVE',
          color,
          1800,
          'top',
        );
        break;
      }
      case 'extra-life':
        this.hud.showMessage(
          this.livesManager.gainLife() ? 'EXTRA LIFE' : 'MAX LIVES',
          color,
          1800,
          'top',
        );
        break;
      case 'fire-ball':
        this.activateTimedEffect(id);
        break;
      default:
        throw new Error(`Unsupported power-up "${id}".`);
    }

    if (id === 'wide-paddle' || id === 'slow-ball' || id === 'fire-ball') {
      const type = POWER_UP_CONFIG.TYPES.find((powerUpType) => powerUpType.id === id);
      this.hud.showMessage(`${type.name} ACTIVATED`, type.color, 1800, 'top');
    }

    return true;
  }

  activateTimedEffect(id) {
    const type = POWER_UP_CONFIG.TYPES.find((powerUp) => powerUp.id === id);
    if (!type || type.durationMs <= 0) {
      throw new Error(`Timed effect "${id}" is not configured.`);
    }

    const currentEffect = this.effects.get(id);
    currentEffect?.timer.remove(false);
    const expiresAt = this.scene.time.now + type.durationMs;
    const timer = this.scene.time.delayedCall(type.durationMs, () => this.expireEffect(id));
    this.effects.set(id, { type, expiresAt, timer });
    this.applyEffect(id, true);
    this.refreshHUD();
  }

  applyEffect(id, active) {
    switch (id) {
      case 'wide-paddle':
        this.paddle.setWidth(active
          ? this.paddle.baseWidth * POWER_UP_CONFIG.PADDLE_WIDTH_MULTIPLIER
          : this.paddle.baseWidth);
        break;
      case 'slow-ball':
        this.ballManager.setSpeedMultiplier(active
          ? POWER_UP_CONFIG.SLOW_BALL_SPEED_MULTIPLIER
          : 1);
        break;
      case 'fire-ball':
        this.ballManager.setFireBall(active);
        break;
      default:
        throw new Error(`Unsupported timed effect "${id}".`);
    }
  }

  expireEffect(id) {
    const effect = this.effects.get(id);
    if (!effect) {
      return;
    }

    this.effects.delete(id);
    this.applyEffect(id, false);
    this.effectsManager?.powerUpExpired(this.paddle, effect.type.color);
    this.hud.showMessage(`${effect.type.name} EXPIRED`, effect.type.color, 1800, 'top');
    this.refreshHUD();
  }

  update() {
    for (const powerUp of [...this.group.getChildren()]) {
      if (powerUp.y - 15 > ARENA_LAYOUT.BOTTOM) {
        this.removeDrop(powerUp);
      }
    }

    this.refreshHUD();
  }

  refreshHUD() {
    const now = this.scene.time.now;
    const activeEffects = [...this.effects.values()].map(({ type, expiresAt }) => ({
      name: type.name,
      color: type.color,
      remainingSeconds: Math.max(0, Math.ceil((expiresAt - now) / 1000)),
    }));
    this.hud.updatePowerUps(activeEffects);
  }

  clearDrops() {
    if (!this.group?.children?.entries) {
      return;
    }

    for (const powerUp of [...this.group.getChildren()]) {
      this.removeDrop(powerUp);
    }
  }

  removeDrop(powerUp, collected = false) {
    this.group.remove(powerUp, false, false);
    if (collected) {
      this.effectsManager?.powerUpCollected(powerUp);
    } else {
      this.effectsManager?.detachPowerUp(powerUp);
    }
    powerUp.destroy();
  }

  clearAll() {
    for (const [id, effect] of this.effects) {
      effect.timer.remove(false);
      this.applyEffect(id, false);
    }

    this.effects.clear();
    this.clearDrops();
    this.hud.updatePowerUps([]);
  }

  destroy() {
    this.clearAll();
    if (this.group?.children?.entries) {
      this.group.destroy(false);
    }
    this.group = null;
    this.scene = null;
    this.paddle = null;
    this.ballManager = null;
    this.livesManager = null;
    this.hud = null;
    this.effectsManager = null;
  }
}
