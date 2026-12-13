import Phaser from 'phaser';
import { SCENE_KEYS } from '../config/constants.js';

// Placeholder scene for the future game session.
export default class GameScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.GAME);
  }
}
