import Phaser from 'phaser';
import {
  GAME_DIMENSIONS,
  GAME_PALETTE,
  SCENE_KEYS,
} from '../config/constants.js';
import EffectsManager from '../systems/EffectsManager.js';
import { prefersReducedMotion } from '../utils/motion.js';

export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.GAME_OVER);
    this.actions = [];
    this.selectedIndex = 0;
    this.effectsManager = null;
    this.panelObjects = [];
    this.lastAnimatedSelection = -1;
    this.reducedMotion = false;
  }

  create({ outcome = 'game-over', score = 0, lives = 0 } = {}) {
    this.reducedMotion = prefersReducedMotion();
    this.effectsManager = new EffectsManager(this);
    if (!this.reducedMotion) {
      this.cameras.main.fadeIn(350, 8, 7, 13);
    }
    this.panelObjects = [];
    this.lastAnimatedSelection = -1;
    const victory = outcome === 'victory';
    const accent = victory ? GAME_PALETTE.ELECTRIC_CYAN : GAME_PALETTE.NEON_RED;
    const title = victory ? 'LEVEL COMPLETED' : 'GAME OVER';
    const replayLabel = victory ? 'REPLAY' : 'RESTART';

    this.actions = [
      { label: replayLabel, color: accent, run: () => this.restartGame() },
      { label: 'MAIN MENU', color: GAME_PALETTE.ELECTRIC_VIOLET, run: () => this.returnToMenu() },
    ];

    const graphics = this.add.graphics().setDepth(100);
    this.panelObjects.push(graphics);
    graphics.fillStyle(GAME_PALETTE.BACKGROUND, 0.93);
    graphics.fillRect(0, 0, GAME_DIMENSIONS.WIDTH, GAME_DIMENSIONS.HEIGHT);
    graphics.fillStyle(GAME_PALETTE.MIDNIGHT_PURPLE, 0.96);
    graphics.fillRoundedRect(250, 104, 460, 340, 16);
    graphics.lineStyle(1, accent, 0.88);
    graphics.strokeRoundedRect(250, 104, 460, 340, 16);
    graphics.lineStyle(1, GAME_PALETTE.ELECTRIC_VIOLET, 0.56);
    graphics.lineBetween(292, 174, 668, 174);

    const titleText = this.add.text(GAME_DIMENSIONS.WIDTH / 2, 142, title, {
      color: `#${accent.toString(16).padStart(6, '0')}`,
      fontFamily: 'Orbitron, Bahnschrift, sans-serif',
      fontSize: victory ? '30px' : '38px',
      fontStyle: 'bold',
      letterSpacing: 2,
    }).setOrigin(0.5).setDepth(101);
    this.panelObjects.push(titleText);

    const scoreLabel = this.add.text(GAME_DIMENSIONS.WIDTH / 2, 215, 'FINAL SCORE', {
      color: '#c7bfd0',
      fontFamily: 'Orbitron, Bahnschrift, sans-serif',
      fontSize: '12px',
      letterSpacing: 2,
    }).setOrigin(0.5).setDepth(101);
    const scoreText = this.add.text(GAME_DIMENSIONS.WIDTH / 2, 249, String(score).padStart(6, '0'), {
      color: '#cafffb',
      fontFamily: 'Orbitron, Bahnschrift, sans-serif',
      fontSize: '28px',
      fontStyle: 'bold',
      letterSpacing: 3,
    }).setOrigin(0.5).setDepth(101);
    this.panelObjects.push(scoreLabel, scoreText);

    if (!victory) {
      const livesText = this.add.text(GAME_DIMENSIONS.WIDTH / 2, 283, `REMAINING LIVES: ${lives}`, {
        color: '#c7bfd0',
        fontFamily: 'Orbitron, Bahnschrift, sans-serif',
        fontSize: '12px',
        letterSpacing: 1,
      }).setOrigin(0.5).setDepth(101);
      this.panelObjects.push(livesText);
    }

    this.actions.forEach((action, index) => {
      this.createButton(action, 345 + index * 58);
    });
    this.animatePanelEntrance();
    this.effectsManager.showResult(victory);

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
    action.graphics.fillStyle(GAME_PALETTE.BACKGROUND, selected ? 0.94 : 0.68);
    action.graphics.fillRoundedRect(340, action.labelObject.y - 21, 280, 42, 6);
    action.graphics.lineStyle(1, action.color, selected ? 0.96 : 0.48);
    action.graphics.strokeRoundedRect(340, action.labelObject.y - 21, 280, 42, 6);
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
      duration: 260,
      ease: 'Quad.Out',
    });
  }

  handleKeyDown(event) {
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
    } else if (event.code === 'Escape') {
      event.preventDefault();
      this.returnToMenu();
    }
  }

  restartGame() {
    this.scene.start(SCENE_KEYS.GAME);
  }

  returnToMenu() {
    this.scene.start(SCENE_KEYS.MAIN_MENU);
  }

  cleanup() {
    this.input.keyboard.off('keydown', this.handleKeyDown, this);
    this.effectsManager?.destroy();
    this.effectsManager = null;
    this.panelObjects = [];
    this.actions = [];
    this.lastAnimatedSelection = -1;
  }
}
