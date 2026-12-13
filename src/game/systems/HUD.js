import { GAME_DIMENSIONS, GAME_PALETTE } from '../config/constants.js';
import { prefersReducedMotion } from '../utils/motion.js';

export default class HUD {
  constructor(scene, scoreManager, livesManager, levelManager) {
    this.scene = scene;
    this.scoreManager = scoreManager;
    this.livesManager = livesManager;
    this.levelManager = levelManager;
    this.container = scene.add.container(0, 0).setDepth(20);
    this.graphics = scene.add.graphics();
    this.container.add(this.graphics);
    this.textElements = [];
    this.textScale = 1;
    this.compact = false;
    this.reducedMotion = prefersReducedMotion();
    this.lastScore = scoreManager.score;
    this.lastLives = livesManager.remainingLives;
    this.lastLevelNumber = levelManager.getCurrentLevel().number;
    this.lastPowerUpIndicator = '';

    const panels = [
      { x: 178, width: 184, label: 'SCORE', accent: GAME_PALETTE.ELECTRIC_CYAN },
      { x: GAME_DIMENSIONS.WIDTH - 178, width: 184, label: 'LIVES', accent: GAME_PALETTE.NEON_MAGENTA },
    ];

    for (const panel of panels) {
      this.graphics.fillStyle(GAME_PALETTE.BACKGROUND, 0.88);
      this.graphics.fillRoundedRect(panel.x - panel.width / 2, 29, panel.width, 34, 7);
      this.graphics.lineStyle(1, panel.accent, 0.8);
      this.graphics.strokeRoundedRect(panel.x - panel.width / 2, 29, panel.width, 34, 7);
      panel.labelText = this.addText(panel.label, panel.x, 46, panel.accent, 10);
    }
    this.scoreLabel = panels[0].labelText;
    this.livesLabel = panels[1].labelText;

    const levelCenter = GAME_DIMENSIONS.WIDTH / 2;
    this.graphics.fillStyle(GAME_PALETTE.BACKGROUND, 0.88);
    this.graphics.fillRoundedRect(levelCenter - 82, 29, 164, 34, 7);
    this.graphics.lineStyle(1, GAME_PALETTE.ELECTRIC_VIOLET, 0.8);
    this.graphics.strokeRoundedRect(levelCenter - 82, 29, 164, 34, 7);
    this.levelText = this.addText('', levelCenter, 46, GAME_PALETTE.ELECTRIC_VIOLET, 12);
    this.scoreText = this.addText('000000', 230, 46, GAME_PALETTE.CORE_CYAN, 12);
    this.livesText = this.addText('03', GAME_DIMENSIONS.WIDTH - 125, 46, GAME_PALETTE.CORE_CYAN, 12);
    this.powerUpText = this.addText('', levelCenter, 76, GAME_PALETTE.ELECTRIC_CYAN, 11);
    this.powerUpText.setVisible(false);
    this.messageGraphics = scene.add.graphics();
    this.container.add(this.messageGraphics);
    this.messageGraphics.setDepth(20);
    this.messageText = this.addText('', levelCenter, 270, GAME_PALETTE.CORE_CYAN, 22);
    this.messageText.setDepth(21);
    this.messageGraphics.setVisible(false);
    this.messageText.setVisible(false);
    this.messageTimer = null;
    this.currentMessage = null;
    this.scene.scale.on('resize', this.updateResponsiveLayout, this);
    this.updateResponsiveLayout();
    this.unsubscribeScore = scoreManager.subscribe(this.updateScore.bind(this));
    this.unsubscribeLives = livesManager.subscribe(this.updateLives.bind(this));
    this.updateScore(scoreManager.score);
    this.updateLives(livesManager.remainingLives);
    this.updateLevel(levelManager.getCurrentLevel());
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
    this.textElements.push(object);
    return object;
  }

  updateResponsiveLayout() {
    if (!this.scene) {
      return;
    }

    const displayWidth = this.scene.game.canvas.getBoundingClientRect().width
      || GAME_DIMENSIONS.WIDTH;
    const displayScale = displayWidth / GAME_DIMENSIONS.WIDTH;
    this.compact = displayScale < 0.65;
    this.textScale = this.compact
      ? Math.min(3.2, 1 / Math.max(displayScale, 0.3))
      : 1;

    for (const text of this.textElements) {
      text.setScale(this.textScale);
    }

    this.scoreLabel.setVisible(!this.compact);
    this.livesLabel.setVisible(!this.compact);
    this.scoreText.setPosition(this.compact ? 178 : 230, 46);
    this.livesText.setPosition(
      this.compact ? GAME_DIMENSIONS.WIDTH - 178 : GAME_DIMENSIONS.WIDTH - 125,
      46,
    );
    this.powerUpText.setFontSize(this.compact ? '8px' : '11px');
    this.updateLevel(this.levelManager.getCurrentLevel());

    if (this.currentMessage) {
      this.showMessage(
        this.currentMessage.message,
        this.currentMessage.color,
        this.currentMessage.durationMs,
        this.currentMessage.placement,
      );
    }
  }

  updateScore(score) {
    const changed = score !== this.lastScore;
    this.lastScore = score;
    this.scoreText?.setText(String(score).padStart(6, '0'));
    if (changed) {
      this.pulseText(this.scoreText);
    }
  }

  updateLives(lives) {
    const changed = lives !== this.lastLives;
    this.lastLives = lives;
    this.livesText?.setText(String(lives).padStart(2, '0'));
    if (changed) {
      this.pulseText(this.livesText);
    }
  }

  updateLevel(level) {
    const changed = level.number !== this.lastLevelNumber;
    this.lastLevelNumber = level.number;
    const prefix = this.compact ? 'LVL' : 'LEVEL';
    this.levelText?.setText(`${prefix} ${String(level.number).padStart(2, '0')}`);
    if (changed) {
      this.pulseText(this.levelText);
    }
  }

  pulseText(text) {
    if (this.reducedMotion || !text || !this.scene) {
      return;
    }

    this.scene.tweens.killTweensOf(text);
    this.scene.tweens.add({
      targets: text,
      scaleX: this.textScale * 1.12,
      scaleY: this.textScale * 1.12,
      duration: 90,
      ease: 'Quad.Out',
      yoyo: true,
    });
  }

  updatePowerUps(effects) {
    if (!this.powerUpText) {
      return;
    }

    const indicator = effects
      .map(({ name, remainingSeconds }) => `${name} ${remainingSeconds}s`)
      .join('  ·  ');
    if (indicator === this.lastPowerUpIndicator) {
      return;
    }

    this.lastPowerUpIndicator = indicator;
    this.powerUpText.setText(indicator);
    this.powerUpText.setVisible(Boolean(indicator));
    if (indicator) {
      this.pulseText(this.powerUpText);
    }
  }

  showMessage(
    message,
    color = GAME_PALETTE.CORE_CYAN,
    durationMs = 1800,
    placement = 'center',
  ) {
    this.messageTimer?.remove(false);
    const isTopMessage = placement === 'top';
    const messageY = isTopMessage ? 100 : 270;
    const messageWidth = isTopMessage
      ? (this.compact ? 780 : 500)
      : (this.compact ? 900 : 570);
    const messageHeight = isTopMessage ? 34 : 56;
    this.currentMessage = { message, color, durationMs, placement };
    this.scene.tweens.killTweensOf(this.messageText);
    this.scene.tweens.killTweensOf(this.messageGraphics);
    this.messageText.setText(message);
    this.messageText.setFontSize(isTopMessage
      ? (this.compact ? '8px' : '14px')
      : (this.compact ? '10px' : (message.length > 34 ? '14px' : '22px')));
    this.messageText.setScale(this.textScale);
    this.messageText.setPosition(GAME_DIMENSIONS.WIDTH / 2, messageY);
    this.messageText.setColor(`#${color.toString(16).padStart(6, '0')}`);
    this.messageText.setVisible(true);
    this.messageGraphics.clear();
    this.messageGraphics.fillStyle(GAME_PALETTE.BACKGROUND, 0.86);
    this.messageGraphics.fillRoundedRect(
      GAME_DIMENSIONS.WIDTH / 2 - messageWidth / 2,
      messageY - messageHeight / 2,
      messageWidth,
      messageHeight,
      8,
    );
    this.messageGraphics.lineStyle(1, color, 0.82);
    this.messageGraphics.strokeRoundedRect(
      GAME_DIMENSIONS.WIDTH / 2 - messageWidth / 2,
      messageY - messageHeight / 2,
      messageWidth,
      messageHeight,
      8,
    );
    this.messageGraphics.setVisible(true);
    if (!this.reducedMotion) {
      this.messageText.setAlpha(0);
      this.messageGraphics.setAlpha(0);
      this.scene.tweens.add({
        targets: [this.messageText, this.messageGraphics],
        alpha: 1,
        duration: 160,
        ease: 'Quad.Out',
      });
    } else {
      this.messageText.setAlpha(1);
      this.messageGraphics.setAlpha(1);
    }

    this.messageTimer = this.scene.time.delayedCall(durationMs, () => {
      const hideMessage = () => {
        this.messageText.setVisible(false);
        this.messageGraphics.setVisible(false);
        this.messageTimer = null;
        this.currentMessage = null;
      };

      if (this.reducedMotion) {
        hideMessage();
        return;
      }

      this.scene.tweens.add({
        targets: [this.messageText, this.messageGraphics],
        alpha: 0,
        duration: 140,
        ease: 'Quad.In',
        onComplete: hideMessage,
      });
    });
  }

  destroy() {
    this.unsubscribeScore?.();
    this.unsubscribeLives?.();
    this.scene.scale.off('resize', this.updateResponsiveLayout, this);
    this.messageTimer?.remove(false);
    this.scene.tweens.killTweensOf(this.messageText);
    this.scene.tweens.killTweensOf(this.messageGraphics);
    this.scene.tweens.killTweensOf(this.scoreText);
    this.scene.tweens.killTweensOf(this.livesText);
    this.scene.tweens.killTweensOf(this.levelText);
    this.scene.tweens.killTweensOf(this.powerUpText);
    this.container.destroy(true);
    this.scene = null;
    this.scoreManager = null;
    this.livesManager = null;
    this.levelManager = null;
  }
}
