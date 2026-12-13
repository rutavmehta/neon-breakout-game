import Phaser from 'phaser';
import {
  GAME_DIMENSIONS,
  GAME_PALETTE,
  GAME_STATES,
  SCENE_KEYS,
} from '../config/constants.js';
import { prefersReducedMotion } from '../utils/motion.js';

export default class PauseScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.PAUSE);
    this.actions = [];
    this.selectedIndex = 0;
    this.panelObjects = [];
    this.lastAnimatedSelection = -1;
    this.reducedMotion = false;
  }

  create({ gameSceneKey = SCENE_KEYS.GAME } = {}) {
    this.gameSceneKey = gameSceneKey;
    this.reducedMotion = prefersReducedMotion();
    this.panelObjects = [];
    this.lastAnimatedSelection = -1;
    this.actions = [
      { label: 'RESUME', color: GAME_PALETTE.ELECTRIC_CYAN, run: () => this.resumeGame() },
      { label: 'RESTART', color: GAME_PALETTE.ELECTRIC_VIOLET, run: () => this.restartGame() },
      { label: 'MAIN MENU', color: GAME_PALETTE.NEON_MAGENTA, run: () => this.returnToMenu() },
    ];

    const graphics = this.add.graphics().setDepth(100);
    this.panelObjects.push(graphics);
    graphics.fillStyle(GAME_PALETTE.BACKGROUND, 0.84);
    graphics.fillRect(0, 0, GAME_DIMENSIONS.WIDTH, GAME_DIMENSIONS.HEIGHT);
    graphics.fillStyle(GAME_PALETTE.MIDNIGHT_PURPLE, 0.96);
    graphics.fillRoundedRect(310, 114, 340, 310, 14);
    graphics.lineStyle(1, GAME_PALETTE.ELECTRIC_VIOLET, 0.8);
    graphics.strokeRoundedRect(310, 114, 340, 310, 14);
    graphics.lineStyle(1, GAME_PALETTE.ELECTRIC_CYAN, 0.36);
    graphics.lineBetween(344, 178, 616, 178);

    const title = this.add.text(GAME_DIMENSIONS.WIDTH / 2, 148, 'SYSTEM PAUSED', {
      color: '#cafffb',
      fontFamily: 'Orbitron, Bahnschrift, sans-serif',
      fontSize: '25px',
      fontStyle: 'bold',
      letterSpacing: 2,
    }).setOrigin(0.5).setDepth(101);
    this.panelObjects.push(title);

    this.actions.forEach((action, index) => {
      this.createButton(action, 230 + index * 64);
    });
    this.animatePanelEntrance();

    this.input.keyboard.on('keydown', this.handleKeyDown, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanup, this);
  }

  createButton(action, y) {
    const graphics = this.add.graphics().setDepth(101);
    const label = this.add.text(GAME_DIMENSIONS.WIDTH / 2, y, action.label, {
      color: `#${action.color.toString(16).padStart(6, '0')}`,
      fontFamily: 'Orbitron, Bahnschrift, sans-serif',
      fontSize: '16px',
      fontStyle: 'bold',
      letterSpacing: 2,
    }).setOrigin(0.5).setDepth(102).setInteractive({ useHandCursor: true });

    const index = this.actions.indexOf(action);
    label.on('pointerover', () => {
      this.selectedIndex = index;
      this.updateSelection();
    });
    label.on('pointerdown', action.run);
    action.graphics = graphics;
    action.labelObject = label;
    this.panelObjects.push(graphics, label);
    this.drawButton(action, index === this.selectedIndex);
  }

  drawButton(action, selected) {
    action.graphics.clear();
    action.graphics.fillStyle(GAME_PALETTE.BACKGROUND, selected ? 0.92 : 0.64);
    action.graphics.fillRoundedRect(362, action.labelObject.y - 21, 236, 42, 6);
    action.graphics.lineStyle(1, action.color, selected ? 0.95 : 0.46);
    action.graphics.strokeRoundedRect(362, action.labelObject.y - 21, 236, 42, 6);
  }

  updateSelection() {
    this.actions.forEach((action, index) => {
      const selected = index === this.selectedIndex;
      this.drawButton(action, selected);
      if (selected && !this.reducedMotion && this.lastAnimatedSelection !== index) {
        this.lastAnimatedSelection = index;
        this.tweens.killTweensOf(action.labelObject);
        action.labelObject.setScale(1);
        this.tweens.add({
          targets: action.labelObject,
          scaleX: 1.04,
          scaleY: 1.04,
          duration: 110,
          ease: 'Quad.Out',
          yoyo: true,
        });
      }
    });
  }

  animatePanelEntrance() {
    if (this.reducedMotion) {
      return;
    }

    for (const object of this.panelObjects) {
      object.setAlpha(0);
    }

    this.tweens.add({
      targets: this.panelObjects,
      alpha: 1,
      duration: 220,
      ease: 'Quad.Out',
    });
  }

  handleKeyDown(event) {
    if (event.code === 'Escape' || event.code === 'KeyP') {
      event.preventDefault();
      this.resumeGame();
      return;
    }

    if (event.code === 'ArrowDown' || event.code === 'ArrowUp') {
      event.preventDefault();
      const direction = event.code === 'ArrowDown' ? 1 : -1;
      this.selectedIndex = (this.selectedIndex + direction + this.actions.length) % this.actions.length;
      this.updateSelection();
      return;
    }

    if (event.code === 'Enter' || event.code === 'Space') {
      event.preventDefault();
      this.actions[this.selectedIndex].run();
    }
  }

  resumeGame() {
    const gameScene = this.scene.get(this.gameSceneKey);
    if (gameScene.stateManager?.state !== GAME_STATES.PAUSED) {
      return;
    }

    gameScene.stateManager.resume();
    this.scene.stop(SCENE_KEYS.PAUSE);
    this.scene.resume(this.gameSceneKey);
  }

  restartGame() {
    this.scene.stop(SCENE_KEYS.PAUSE);
    this.scene.stop(this.gameSceneKey);
    this.scene.start(this.gameSceneKey);
  }

  returnToMenu() {
    this.scene.stop(SCENE_KEYS.PAUSE);
    this.scene.stop(this.gameSceneKey);
    this.scene.start(SCENE_KEYS.MAIN_MENU);
  }

  cleanup() {
    this.input.keyboard.off('keydown', this.handleKeyDown, this);
    this.panelObjects = [];
    this.actions = [];
    this.lastAnimatedSelection = -1;
  }
}
