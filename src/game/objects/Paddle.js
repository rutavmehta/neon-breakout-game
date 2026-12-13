import Phaser from 'phaser';

export default class Paddle extends Phaser.GameObjects.Container {
  constructor(scene, { x, y, minX, maxX, width, height, speed, wallInset, color }) {
    super(scene, x, y);

    this.setName('paddle');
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
    glow.fillStyle(0x8b5cf6, 0.12);
    glow.fillRoundedRect(-width / 2 - 4, -height / 2 - 3, width + 8, height + 6, 8);

    const body = scene.add.graphics();
    body.fillStyle(0x111027, 0.98);
    body.fillRoundedRect(-width / 2, -height / 2, width, height, 6);
    body.lineStyle(1.5, color, 0.95);
    body.strokeRoundedRect(-width / 2, -height / 2, width, height, 6);
    body.lineStyle(2, 0xa6faff, 0.66);
    body.beginPath();
    body.moveTo(-width / 2 + 13, -height / 2 + 2);
    body.lineTo(width / 2 - 13, -height / 2 + 2);
    body.strokePath();
    body.fillStyle(0x8b5cf6, 0.72);
    body.fillRoundedRect(-width / 2 + 10, height / 2 - 4, width - 20, 2, 1);

    this.add([glow, body]);
    scene.add.existing(this);
    this.setDepth(8);
  }

  update(delta) {
    const movingLeft = this.keys.left.isDown || this.keys.a.isDown;
    const movingRight = this.keys.right.isDown || this.keys.d.isDown;
    const direction = Number(movingRight) - Number(movingLeft);
    const elapsedSeconds = Math.min(Math.max(delta, 0), 50) / 1000;

    this.x = Phaser.Math.Clamp(
      this.x + direction * this.speed * elapsedSeconds,
      this.minX,
      this.maxX,
    );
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
