import Phaser from 'phaser';
import './styles/main.css';
import gameConfig from './game/config/gameConfig.js';

let gameInstance = null;

export function initializeGame() {
  if (gameInstance) {
    return gameInstance;
  }

  const parent = document.getElementById(gameConfig.parent);

  if (!parent) {
    throw new Error(`Game container "#${gameConfig.parent}" was not found.`);
  }

  gameInstance = new Phaser.Game({
    ...gameConfig,
    parent,
  });

  return gameInstance;
}

export const game = initializeGame();
