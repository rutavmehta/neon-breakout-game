import Phaser from 'phaser';
import { SCENE_KEYS } from '../config/constants.js';

// Placeholder scene for the future paused-game state.
export default class PauseScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.PAUSE);
  }
}
