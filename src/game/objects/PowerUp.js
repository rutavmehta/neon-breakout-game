import Phaser from 'phaser';
import { GAME_PALETTE } from '../config/constants.js';

export default class PowerUp extends Phaser.GameObjects.Container {
  constructor(scene, x, y, { id, name, symbol, color }) {
    super(scene, x, y);

    this.id = id;
    this.name = name;
    this.color = color;
    this.collected = false;
    this.setName(`power-up-${id}`);

    this.glow = scene.add.graphics();
    this.glow.fillStyle(color, 0.16);
    this.glow.fillRoundedRect(-20, -20, 40, 40, 9);
    this.glow.fillStyle(color, 0.1);
    this.glow.fillCircle(0, 0, 23);

    const appearance = scene.add.graphics();
    appearance.fillStyle(GAME_PALETTE.BACKGROUND, 0.94);
    appearance.fillRoundedRect(-15, -15, 30, 30, 7);
    appearance.lineStyle(2, color, 0.95);
    appearance.strokeRoundedRect(-15, -15, 30, 30, 7);
    appearance.fillStyle(color, 0.16);
    appearance.fillRoundedRect(-11, -11, 22, 22, 5);

    const label = scene.add.text(0, -1, symbol, {
      color: `#${color.toString(16).padStart(6, '0')}`,
      fontFamily: 'Orbitron, Bahnschrift, sans-serif',
      fontSize: '15px',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add([this.glow, appearance, label]);
    this.setSize(30, 30);
    scene.add.existing(this);
    this.setDepth(6);
  }
}
