import { GAME_DIMENSIONS, GAME_PALETTE } from '../config/constants.js';

export default class HUD {
  constructor(scene, scoreManager, livesManager) {
    this.scene = scene;
    this.scoreManager = scoreManager;
    this.livesManager = livesManager;
    this.container = scene.add.container(0, 0).setDepth(20);
    this.graphics = scene.add.graphics();
    this.container.add(this.graphics);

    const panels = [
      { x: 178, width: 184, label: 'SCORE', accent: GAME_PALETTE.ELECTRIC_CYAN },
      { x: GAME_DIMENSIONS.WIDTH / 2, width: 146, label: 'LEVEL 01', accent: GAME_PALETTE.ELECTRIC_VIOLET },
      { x: GAME_DIMENSIONS.WIDTH - 178, width: 184, label: 'LIVES', accent: GAME_PALETTE.NEON_MAGENTA },
    ];

    for (const panel of panels) {
      this.graphics.fillStyle(GAME_PALETTE.BACKGROUND, 0.88);
      this.graphics.fillRoundedRect(panel.x - panel.width / 2, 29, panel.width, 34, 7);
      this.graphics.lineStyle(1, panel.accent, 0.8);
      this.graphics.strokeRoundedRect(panel.x - panel.width / 2, 29, panel.width, 34, 7);
      this.addText(panel.label, panel.x, 46, panel.accent, panel.label === 'LEVEL 01' ? 12 : 10);
    }

    this.scoreText = this.addText('000000', 230, 46, GAME_PALETTE.CORE_CYAN, 12);
    this.livesText = this.addText('03', GAME_DIMENSIONS.WIDTH - 125, 46, GAME_PALETTE.CORE_CYAN, 12);
    this.unsubscribeScore = scoreManager.subscribe(this.updateScore.bind(this));
    this.unsubscribeLives = livesManager.subscribe(this.updateLives.bind(this));
    this.updateScore(scoreManager.score);
    this.updateLives(livesManager.remainingLives);
  }

  addText(text, x, y, color, size) {
    const object = this.scene.add.text(x, y, text, {
      color: `#${color.toString(16).padStart(6, '0')}`,
      fontFamily: 'Orbitron, Bahnschrift, sans-serif',
      fontSize: `${size}px`,
      fontStyle: 'bold',
      letterSpacing: 1,
    }).setOrigin(0.5);
    this.container.add(object);
    return object;
  }

  updateScore(score) {
    this.scoreText?.setText(String(score).padStart(6, '0'));
  }

  updateLives(lives) {
    this.livesText?.setText(String(lives).padStart(2, '0'));
  }

  destroy() {
    this.unsubscribeScore?.();
    this.unsubscribeLives?.();
    this.container.destroy(true);
    this.scene = null;
    this.scoreManager = null;
    this.livesManager = null;
  }
}
