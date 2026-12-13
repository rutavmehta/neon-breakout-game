import Phaser from 'phaser';
import { GAME_PALETTE } from '../config/constants.js';

export default class Brick extends Phaser.GameObjects.Container {
  constructor(scene, x, y, { row, column, type, width, height, color }) {
    super(scene, x, y);

    this.row = row;
    this.column = column;
    this.type = type;
    this.color = color;
    this.width = width;
    this.height = height;
    this.isDestroyed = false;
    this.setName(`brick-r${row + 1}-c${column + 1}`);

    const appearance = scene.add.graphics();
    appearance.fillStyle(color, 0.08);
    appearance.fillRoundedRect(-width / 2 - 3, -height / 2 - 3, width + 6, height + 6, 6);
    appearance.fillStyle(color, 0.18);
    appearance.fillRoundedRect(-width / 2, -height / 2, width, height, 4);
    appearance.lineStyle(1, color, 0.92);
    appearance.strokeRoundedRect(-width / 2, -height / 2, width, height, 4);
    appearance.fillStyle(color, 0.72);
    appearance.fillRoundedRect(-width / 2 + 3, -height / 2 + 2, width - 6, 2, 1);
    appearance.fillStyle(GAME_PALETTE.BACKGROUND, 0.22);
    appearance.fillRoundedRect(-width / 2 + 3, height / 2 - 5, width - 6, 2, 1);

    this.add(appearance);
    this.setSize(width, height);
    scene.add.existing(this);
    this.setDepth(3);
  }

  destroyOnImpact(group) {
    if (this.isDestroyed) {
      return false;
    }

    this.isDestroyed = true;
    group.remove(this, false, false);
    this.destroy();
    return true;
  }
}
