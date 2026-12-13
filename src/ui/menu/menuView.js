import { ARCADE_ENVIRONMENT_MARKUP } from './arcadeEnvironment.js';

const MENU_MARKUP = `
  ${ARCADE_ENVIRONMENT_MARKUP}
  <div class="menu-vignette" aria-hidden="true"></div>
  <div class="neon-menu__layout">
    <aside class="menu-sidebar" aria-label="Neon Breakout navigation">
      <header class="menu-brand">
        <p class="menu-brand__eyebrow">UNDERGROUND ARCADE</p>
        <h1 class="menu-title" aria-label="Neon Breakout">
          <span class="menu-title__neon">NEON</span>
          <span class="menu-title__breakout">BREAKOUT</span>
        </h1>
      </header>

      <nav class="menu-actions" aria-label="Main menu">
        <button class="ui-button menu-choice menu-choice--selected" type="button" data-action="play" data-nav-item>
          <span>NEW GAME</span><span class="menu-choice__arrow" aria-hidden="true">›</span>
        </button>
        <button class="ui-button menu-choice" type="button" disabled aria-describedby="unavailable-note" data-nav-item>
          <span>CONTINUE</span><span class="menu-choice__status">UNAVAILABLE</span>
        </button>
        <button class="ui-button menu-choice" type="button" disabled aria-describedby="unavailable-note" data-nav-item>
          <span>LEVELS</span><span class="menu-choice__status">UNAVAILABLE</span>
        </button>
        <button class="ui-button menu-choice" type="button" disabled aria-describedby="unavailable-note" data-nav-item>
          <span>HIGH SCORES</span><span class="menu-choice__status">UNAVAILABLE</span>
        </button>
        <button class="ui-button menu-choice" type="button" disabled aria-describedby="unavailable-note" data-nav-item>
          <span>ACHIEVEMENTS</span><span class="menu-choice__status">UNAVAILABLE</span>
        </button>
        <button class="ui-button menu-choice" type="button" data-action="settings" data-nav-item>
          <span>OPTIONS</span><span class="menu-choice__arrow" aria-hidden="true">›</span>
        </button>
        <button class="ui-button menu-choice" type="button" disabled aria-describedby="unavailable-note" data-nav-item>
          <span>CREDITS</span><span class="menu-choice__status">UNAVAILABLE</span>
        </button>
      </nav>

      <div class="menu-sidebar__footer">
        <button class="menu-shortcut" type="button" data-action="how-to" data-nav-item>
          <span class="menu-shortcut__icon" aria-hidden="true">?</span>
          <span>HOW TO PLAY</span>
        </button>
        <p class="menu-version"><span class="menu-version__indicator" aria-hidden="true"></span> BUILD 1.0.0</p>
      </div>
    </aside>

    <div class="menu-content">
      <section class="menu-screen menu-screen--main menu-screen--active" data-screen="main" aria-labelledby="menu-heading">
        <div class="menu-main-copy">
          <p class="menu-eyebrow"><span class="menu-eyebrow__line"></span> SECTOR 01 / AFTER DARK</p>
          <h2 class="menu-main-heading" id="menu-heading">THE ARCADE<br><span>IS YOURS.</span></h2>
          <p class="menu-main-intro">Step into the glow. Make every rally count.</p>
        </div>
        <p class="menu-status" data-status role="status" aria-live="polite"></p>
        <div class="menu-world-label" aria-hidden="true">
          <span>NEON DISTRICT</span><span>01 — 07</span>
        </div>
      </section>

      <section class="menu-screen menu-screen--content" data-screen="how-to" aria-labelledby="how-to-title" hidden>
        <header class="menu-screen__header">
          <p class="menu-eyebrow">FIELD GUIDE / 001</p>
          <h2 class="menu-screen__title" id="how-to-title" tabindex="-1" data-screen-focus>HOW TO PLAY</h2>
          <p class="menu-screen__intro">A quick briefing before your first run.</p>
        </header>
        <div class="instruction-grid">
          <article class="ui-card menu-info-card">
            <span class="menu-info-card__index" aria-hidden="true">01</span>
            <h3>LAUNCH</h3>
            <p>Your ball waits above the paddle. Press <kbd>SPACE</kbd> to launch, or relaunch after it falls below the arena.</p>
          </article>
          <article class="ui-card menu-info-card">
            <span class="menu-info-card__index" aria-hidden="true">02</span>
            <h3>MOVE</h3>
            <p>Use <kbd>←</kbd> <kbd>→</kbd> or <kbd>A</kbd> <kbd>D</kbd> to move the paddle along the arena.</p>
          </article>
          <article class="ui-card menu-info-card">
            <span class="menu-info-card__index" aria-hidden="true">03</span>
            <h3>AIM YOUR RETURN</h3>
            <p>The point where the ball hits the paddle influences its direction. Center hits travel mostly upward.</p>
          </article>
          <article class="ui-card menu-info-card">
            <span class="menu-info-card__index" aria-hidden="true">04</span>
            <h3>POWER UP</h3>
            <p>Collect falling drops for a wider paddle, slower or fire ball, extra balls, or another life. Clear each level to face the next layout.</p>
          </article>
        </div>
        <p class="menu-scope-note"><span class="ui-badge ui-badge--accent">QUICK TIP</span> Keep the rally going: a missed ball costs one life. Press <kbd>ESC</kbd> or <kbd>P</kbd> to pause.</p>
        <footer class="menu-screen__footer">
          <button class="ui-button ui-button--secondary menu-action" type="button" data-action="main-menu">BACK TO ARCADE</button>
        </footer>
      </section>

      <section class="menu-screen menu-screen--content" data-screen="settings" aria-labelledby="settings-title" hidden>
        <header class="menu-screen__header">
          <p class="menu-eyebrow">SYSTEM / PERSONALIZE</p>
          <h2 class="menu-screen__title" id="settings-title" tabindex="-1" data-screen-focus>OPTIONS</h2>
          <p class="menu-screen__intro">Your audio preferences are saved on this device.</p>
        </header>
        <div class="settings-layout">
          <ul class="settings-categories" aria-label="Settings categories">
            <li class="settings-category settings-category--active" aria-current="page"><span>AUDIO</span><span>ACTIVE</span></li>
            <li class="settings-category" aria-disabled="true"><span>CONTROLS</span><span>UNAVAILABLE</span></li>
            <li class="settings-category" aria-disabled="true"><span>DISPLAY</span><span>UNAVAILABLE</span></li>
            <li class="settings-category" aria-disabled="true"><span>GAMEPLAY</span><span>UNAVAILABLE</span></li>
            <li class="settings-category" aria-disabled="true"><span>ACCESSIBILITY</span><span>UNAVAILABLE</span></li>
          </ul>
          <div class="settings-panel ui-panel">
            <h3 class="settings-panel__title">AUDIO</h3>
            <label class="setting-control" for="music-volume">
              <span class="setting-control__heading">
                <span class="setting-control__label">Music volume</span>
                <output class="setting-control__value" for="music-volume" data-volume-output="musicVolume">60%</output>
              </span>
              <input id="music-volume" name="musicVolume" type="range" min="0" max="1" step="0.01" value="0.6">
            </label>
            <label class="setting-control" for="effects-volume">
              <span class="setting-control__heading">
                <span class="setting-control__label">Sound effects volume</span>
                <output class="setting-control__value" for="effects-volume" data-volume-output="effectsVolume">80%</output>
              </span>
              <input id="effects-volume" name="effectsVolume" type="range" min="0" max="1" step="0.01" value="0.8">
            </label>
            <label class="setting-toggle" for="audio-muted">
              <span class="setting-toggle__copy">
                <span class="setting-control__label">Mute all audio</span>
                <span class="setting-toggle__hint">Volume levels are kept when muted.</span>
              </span>
              <input id="audio-muted" name="muted" type="checkbox" role="switch">
            </label>
          </div>
        </div>
        <p class="menu-status menu-status--settings" data-status role="status" aria-live="polite"></p>
        <footer class="menu-screen__footer">
          <button class="ui-button ui-button--secondary menu-action" type="button" data-action="main-menu">BACK TO ARCADE</button>
        </footer>
      </section>
    </div>
  </div>
  <div class="menu-input-hints" role="group" aria-label="Keyboard controls">
    <span><kbd>↑</kbd><kbd>↓</kbd> NAVIGATE</span>
    <span><kbd>ENTER</kbd> SELECT</span>
    <span><kbd>ESC</kbd><kbd>BACKSPACE</kbd> BACK</span>
  </div>
  <span class="menu-sr-only" id="unavailable-note">This feature is unavailable in the current build.</span>
`;

function readSettings(root) {
  return {
    musicVolume: Number(root.querySelector('[name="musicVolume"]').value),
    effectsVolume: Number(root.querySelector('[name="effectsVolume"]').value),
    muted: root.querySelector('[name="muted"]').checked,
  };
}

export function createMenuView(parent, { onAction, onSettingsChange }) {
  const root = document.createElement('main');
  root.className = 'neon-menu app-background';
  root.setAttribute('aria-label', 'Neon Breakout');
  root.innerHTML = MENU_MARKUP;
  parent.append(root);

  const screens = [...root.querySelectorAll('[data-screen]')];

  function showScreen(screenName, shouldFocus = true) {
    const activeScreen = screens.find((screen) => screen.dataset.screen === screenName);

    if (!activeScreen) {
      throw new Error(`Unknown menu screen "${screenName}".`);
    }

    for (const screen of screens) {
      const isActive = screen === activeScreen;
      screen.hidden = !isActive;
      screen.classList.toggle('menu-screen--active', isActive);
    }

    root.querySelectorAll('[data-status]').forEach((status) => {
      status.textContent = '';
    });

    if (shouldFocus) {
      const target = screenName === 'main'
        ? root.querySelector('.menu-choice--selected:not(:disabled)')
        : activeScreen.querySelector('[data-screen-focus], button:not(:disabled), input:not(:disabled)');
      target?.focus({ preventScroll: true });
    }
  }

  function updateSettings(settings) {
    root.querySelector('[name="musicVolume"]').value = String(settings.musicVolume);
    root.querySelector('[name="effectsVolume"]').value = String(settings.effectsVolume);
    root.querySelector('[name="muted"]').checked = settings.muted;

    for (const [name, value] of Object.entries(settings)) {
      if (name !== 'muted') {
        root.querySelector(`[data-volume-output="${name}"]`).value = `${Math.round(value * 100)}%`;
      }
    }
  }

  function setStatus(message, screenName = 'settings') {
    const status = root.querySelector(`[data-screen="${screenName}"] [data-status]`);
    if (status) {
      status.textContent = message;
    }
  }

  function handleClick(event) {
    const button = event.target.closest('[data-action]:not(:disabled)');
    if (button && root.contains(button)) {
      onAction(button.dataset.action);
    }
  }

  function handleFocusIn(event) {
    const choice = event.target.closest('.menu-choice');
    if (!choice) {
      return;
    }

    root.querySelectorAll('.menu-choice').forEach((menuChoice) => {
      menuChoice.classList.toggle('menu-choice--selected', menuChoice === choice);
    });
  }

  function handlePointerOver(event) {
    const choice = event.target.closest('.menu-choice:not(:disabled)');
    if (choice && root.contains(choice)) {
      root.querySelectorAll('.menu-choice').forEach((menuChoice) => {
        menuChoice.classList.toggle('menu-choice--selected', menuChoice === choice);
      });
    }
  }

  function handleInput(event) {
    if (event.target.matches('[name="musicVolume"], [name="effectsVolume"]')) {
      const output = root.querySelector(`[data-volume-output="${event.target.name}"]`);
      output.value = `${Math.round(Number(event.target.value) * 100)}%`;
      onSettingsChange(readSettings(root));
    }
  }

  function handleChange(event) {
    if (event.target.matches('[name="muted"]')) {
      onSettingsChange(readSettings(root));
    }
  }

  function handleKeydown(event) {
    const mainScreen = root.querySelector('[data-screen="main"]');

    if (event.key === 'Escape' || event.key === 'Backspace') {
      const activeScreen = screens.find((screen) => !screen.hidden);
      if (activeScreen && activeScreen !== mainScreen) {
        event.preventDefault();
        onAction('main-menu');
      } else if (event.key === 'Escape') {
        event.preventDefault();
        onAction('exit');
      } else {
        event.preventDefault();
      }
      return;
    }

    if (!mainScreen.hidden && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      const items = [...root.querySelectorAll('[data-nav-item]:not(:disabled)')];
      const focusedIndex = items.indexOf(document.activeElement);
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const currentIndex = focusedIndex < 0
        ? (direction > 0 ? -1 : 0)
        : focusedIndex;
      const nextIndex = (currentIndex + direction + items.length) % items.length;

      event.preventDefault();
      items[nextIndex].focus();
    }
  }

  root.addEventListener('click', handleClick);
  root.addEventListener('focusin', handleFocusIn);
  root.addEventListener('pointerover', handlePointerOver);
  root.addEventListener('input', handleInput);
  root.addEventListener('change', handleChange);
  root.addEventListener('keydown', handleKeydown);

  return {
    root,
    setStatus,
    showScreen,
    updateSettings,
    destroy() {
      root.removeEventListener('click', handleClick);
      root.removeEventListener('focusin', handleFocusIn);
      root.removeEventListener('pointerover', handlePointerOver);
      root.removeEventListener('input', handleInput);
      root.removeEventListener('change', handleChange);
      root.removeEventListener('keydown', handleKeydown);
      root.remove();
    },
  };
}
