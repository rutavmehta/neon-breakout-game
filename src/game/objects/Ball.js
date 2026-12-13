import Phaser from 'phaser';

export default class Ball extends Phaser.GameObjects.Container {
  constructor(scene, x, y, { radius, color, coreColor }) {
    super(scene, x, y);

    this.setName('ball');
    this.radius = radius;

    const appearance = scene.add.graphics();
    appearance.fillStyle(0x8b5cf6, 0.12);
    appearance.fillCircle(0, 0, radius + 8);
    appearance.fillStyle(color, 0.18);
    appearance.fillCircle(0, 0, radius + 4);
    appearance.fillStyle(color, 0.96);
    appearance.fillCircle(0, 0, radius);
    appearance.fillStyle(coreColor, 0.96);
    appearance.fillCircle(-2, -2, radius * 0.48);
    appearance.fillStyle(0xffffff, 0.88);
    appearance.fillCircle(-3, -3, radius * 0.22);

    this.add(appearance);
    scene.add.existing(this);
    this.setDepth(9);
  }
}
