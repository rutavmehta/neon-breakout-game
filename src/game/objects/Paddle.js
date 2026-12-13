import Phaser from 'phaser';
import { ARENA_LAYOUT, GAME_PALETTE } from '../config/constants.js';

export default class Paddle extends Phaser.GameObjects.Container {
  constructor(scene, {
    x,
    y,
    minX,
    maxX,
    width,
    height,
    speed,
    wallInset,
    color,
    effectsManager = null,
  }) {
    super(scene, x, y);

    this.setName('paddle');
    this.width = width;
    this.baseWidth = width;
    this.height = height;
    this.arenaLeft = minX;
    this.arenaRight = maxX;
    this.wallInset = wallInset;
    this.minX = minX + width / 2 + wallInset;
    this.maxX = maxX - width / 2 - wallInset;
    this.speed = speed;
    this.effectsManager = effectsManager;
    this.keyboard = scene.input.keyboard;
    this.keys = this.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      d: Phaser.Input.Keyboard.KeyCodes.D,
    });

    this.glow = scene.add.graphics();
    this.bodyGraphics = scene.add.graphics();
    this.drawAppearance(color);
    this.color = color;

    this.add([this.glow, this.bodyGraphics]);
    this.setSize(width, height);
    scene.add.existing(this);
    this.setDepth(8);
  }

  update() {
    const movingLeft = this.keys.left.isDown || this.keys.a.isDown;
    const movingRight = this.keys.right.isDown || this.keys.d.isDown;
    const direction = Number(movingRight) - Number(movingLeft);

    if (!this.body) {
      return;
    }

    const atLeftBoundary = this.body.left <= this.minX - this.width / 2;
    const atRightBoundary = this.body.right >= this.maxX + this.width / 2;

    if ((direction < 0 && atLeftBoundary) || (direction > 0 && atRightBoundary)) {
      this.body.setVelocityX(0);
      this.effectsManager?.setPaddleMoving(this, false);
      return;
    }

    this.body.setVelocityX(direction * this.speed);
    this.effectsManager?.setPaddleMoving(this, direction !== 0);
  }

  stopMovement() {
    this.body?.setVelocityX(0);
  }

  setWidth(width) {
    if (!Number.isFinite(width) || width <= 0) {
      throw new RangeError('Paddle width must be a positive finite number.');
    }

    this.width = width;
    this.minX = this.arenaLeft + width / 2 + this.wallInset;
    this.maxX = this.arenaRight - width / 2 - this.wallInset;
    this.setX(Phaser.Math.Clamp(this.x, this.minX, this.maxX));
    this.setSize(width, this.height);
    this.drawAppearance(this.color);

    if (this.body) {
      this.body.setSize(width, this.height);
      this.body.setBoundsRectangle(new Phaser.Geom.Rectangle(
        this.arenaLeft + this.wallInset,
        ARENA_LAYOUT.TOP,
        this.arenaRight - this.arenaLeft - this.wallInset * 2,
        ARENA_LAYOUT.BOTTOM - ARENA_LAYOUT.TOP,
      ));
      this.body.setVelocityX(0);
    }
  }

  resetWidth() {
    this.setWidth(this.baseWidth);
  }

  drawAppearance(color) {
    const width = this.width;
    const height = this.height;
    const wideColor = width > this.baseWidth ? GAME_PALETTE.LIME_GREEN : color;

    this.glow.clear();
    this.glow.fillStyle(wideColor, width > this.baseWidth ? 0.12 : 0.08);
    this.glow.fillRoundedRect(-width / 2 - 9, -height / 2 - 7, width + 18, height + 14, 11);
    this.glow.fillStyle(GAME_PALETTE.ELECTRIC_VIOLET, 0.1);
    this.glow.fillRoundedRect(-width / 2 - 4, -height / 2 - 3, width + 8, height + 6, 8);

    this.bodyGraphics.clear();
    this.bodyGraphics.fillStyle(GAME_PALETTE.CHARCOAL, 0.98);
    this.bodyGraphics.fillRoundedRect(-width / 2, -height / 2, width, height, 6);
    this.bodyGraphics.lineStyle(1.5, wideColor, 0.95);
    this.bodyGraphics.strokeRoundedRect(-width / 2, -height / 2, width, height, 6);
    this.bodyGraphics.lineStyle(2, GAME_PALETTE.CORE_CYAN, 0.66);
    this.bodyGraphics.beginPath();
    this.bodyGraphics.moveTo(-width / 2 + 13, -height / 2 + 2);
    this.bodyGraphics.lineTo(width / 2 - 13, -height / 2 + 2);
    this.bodyGraphics.strokePath();
    this.bodyGraphics.fillStyle(GAME_PALETTE.ELECTRIC_VIOLET, 0.72);
    this.bodyGraphics.fillRoundedRect(-width / 2 + 10, height / 2 - 4, width - 20, 2, 1);
  }

  destroy(fromScene) {
    if (this.keyboard && this.keys) {
      for (const key of Object.values(this.keys)) {
        this.keyboard.removeKey(key, true, true);
      }
    }

    this.keys = null;
    super.destroy(fromScene);
  }
}
