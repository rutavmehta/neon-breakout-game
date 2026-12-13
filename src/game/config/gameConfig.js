import Phaser from 'phaser';
import { GAME_DIMENSIONS, PHYSICS_SETTINGS, UI_CONSTANTS } from './constants.js';
import BootScene from '../scenes/BootScene.js';
import PreloadScene from '../scenes/PreloadScene.js';
import MainMenuScene from '../scenes/MainMenuScene.js';
import GameScene from '../scenes/GameScene.js';
import PauseScene from '../scenes/PauseScene.js';
import GameOverScene from '../scenes/GameOverScene.js';

const gameConfig = {
  type: Phaser.AUTO,
  width: GAME_DIMENSIONS.WIDTH,
  height: GAME_DIMENSIONS.HEIGHT,
  parent: 'game-container',
  backgroundColor: UI_CONSTANTS.BACKGROUND_COLOR,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  render: {
    antialias: true,
    antialiasGL: true,
    pixelArt: false,
    roundPixels: false,
    transparent: false,
  },
  physics: {
    default: PHYSICS_SETTINGS.DEFAULT,
    arcade: {
      debug: PHYSICS_SETTINGS.DEBUG,
      gravity: { ...PHYSICS_SETTINGS.GRAVITY },
    },
  },
  scene: [
    BootScene,
    PreloadScene,
    MainMenuScene,
    GameScene,
    PauseScene,
    GameOverScene,
  ],
};

export default gameConfig;
