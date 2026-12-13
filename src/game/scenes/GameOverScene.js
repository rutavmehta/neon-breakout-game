import Phaser from 'phaser';
import { SCENE_KEYS } from '../config/constants.js';

// Placeholder scene for the future end-of-game state.
export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.GAME_OVER);
  }
}
