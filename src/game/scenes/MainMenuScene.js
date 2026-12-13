import Phaser from 'phaser';
import { SCENE_KEYS } from '../config/constants.js';
import { createMenuView } from '../../ui/menu/menuView.js';
import {
  DEFAULT_MENU_SETTINGS,
  loadMenuSettings,
  saveMenuSettings,
} from '../../ui/menu/settingsStore.js';

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.MAIN_MENU);
    this.menuView = null;
    this.settings = { ...DEFAULT_MENU_SETTINGS };
    this.previousCanvasAriaHidden = null;
  }

  create() {
    const canvas = this.game.canvas;
    this.previousCanvasAriaHidden = canvas.getAttribute('aria-hidden');
    canvas.setAttribute('aria-hidden', 'true');

    this.menuView = createMenuView(canvas.parentElement, {
      onAction: (action) => this.handleAction(action),
      onSettingsChange: (settings) => this.handleSettingsChange(settings),
    });
    this.menuView.showScreen('main', false);

    try {
      this.settings = loadMenuSettings();
    } catch (error) {
      console.error('Unable to load saved menu settings.', error);
      this.menuView.setStatus('Saved settings could not be loaded. Defaults restored.');
    }

    this.menuView.updateSettings(this.settings);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanup, this);
    this.events.once(Phaser.Scenes.Events.DESTROY, this.cleanup, this);
  }

  handleAction(action) {
    switch (action) {
      case 'play':
        this.scene.start(SCENE_KEYS.GAME);
        break;
      case 'how-to':
        this.menuView.showScreen('how-to');
        break;
      case 'settings':
        this.menuView.updateSettings(this.settings);
        this.menuView.showScreen('settings');
        break;
      case 'main-menu':
        this.menuView.showScreen('main');
        break;
      case 'exit':
        if (window.history.length > 1) {
          window.history.back();
        } else {
          this.menuView.setStatus('To exit, close this browser tab or window.', 'main');
        }
        break;
      default:
        throw new Error(`Unsupported menu action "${action}".`);
    }
  }

  handleSettingsChange(settings) {
    this.settings = settings;

    try {
      saveMenuSettings(settings);
      this.menuView.setStatus('Settings saved on this device.');
    } catch (error) {
      console.error('Unable to save menu settings.', error);
      this.menuView.setStatus('Settings could not be saved in this browser.');
    }
  }

  cleanup() {
    if (!this.menuView) {
      return;
    }

    this.menuView.destroy();
    this.menuView = null;

    if (this.previousCanvasAriaHidden === null) {
      this.game.canvas.removeAttribute('aria-hidden');
    } else {
      this.game.canvas.setAttribute('aria-hidden', this.previousCanvasAriaHidden);
    }
  }
}
