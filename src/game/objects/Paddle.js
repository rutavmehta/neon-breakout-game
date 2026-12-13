import Phaser from 'phaser';
import { GAME_PALETTE } from '../config/constants.js';

export default class Paddle extends Phaser.GameObjects.Container {
  constructor(scene, { x, y, minX, maxX, width, height, speed, wallInset, color }) {
    super(scene, x, y);

    this.setName('paddle');
    this.width = width;
    this.height = height;
    this.minX = minX + width / 2 + wallInset;
    this.maxX = maxX - width / 2 - wallInset;
    this.speed = speed;
    this.keyboard = scene.input.keyboard;
    this.keys = this.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      d: Phaser.Input.Keyboard.KeyCodes.D,
    });

    const glow = scene.add.graphics();
    glow.fillStyle(color, 0.08);
    glow.fillRoundedRect(-width / 2 - 9, -height / 2 - 7, width + 18, height + 14, 11);
    glow.fillStyle(GAME_PALETTE.ELECTRIC_VIOLET, 0.1);
    glow.fillRoundedRect(-width / 2 - 4, -height / 2 - 3, width + 8, height + 6, 8);

    const body = scene.add.graphics();
    body.fillStyle(GAME_PALETTE.CHARCOAL, 0.98);
    body.fillRoundedRect(-width / 2, -height / 2, width, height, 6);
    body.lineStyle(1.5, color, 0.95);
    body.strokeRoundedRect(-width / 2, -height / 2, width, height, 6);
    body.lineStyle(2, GAME_PALETTE.CORE_CYAN, 0.66);
    body.beginPath();
    body.moveTo(-width / 2 + 13, -height / 2 + 2);
    body.lineTo(width / 2 - 13, -height / 2 + 2);
    body.strokePath();
    body.fillStyle(GAME_PALETTE.ELECTRIC_VIOLET, 0.72);
    body.fillRoundedRect(-width / 2 + 10, height / 2 - 4, width - 20, 2, 1);

    this.add([glow, body]);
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
      return;
    }

    this.body.setVelocityX(direction * this.speed);
  }

  stopMovement() {
    this.body?.setVelocityX(0);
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
