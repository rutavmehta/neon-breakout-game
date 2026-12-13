import Phaser from 'phaser';
import { SCENE_KEYS } from '../config/constants.js';

// Initializes the game flow and hands off to asset preparation.
export default class BootScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.BOOT);
  }

  create() {
    this.scene.start(SCENE_KEYS.PRELOAD);
  }
}
