import Phaser from 'phaser';
import { SCENE_KEYS } from '../config/constants.js';

// Provides the future home for loading game assets.
export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.PRELOAD);
  }

  create() {
    this.scene.start(SCENE_KEYS.MAIN_MENU);
  }
}
