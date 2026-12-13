const MENU_MARKUP = `
  <div class="menu-atmosphere" aria-hidden="true">
    <svg class="menu-atmosphere__art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="presentation" focusable="false">
      <defs>
        <linearGradient id="menu-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#080611" />
          <stop offset="0.62" stop-color="#100923" />
          <stop offset="1" stop-color="#07050f" />
        </linearGradient>
        <radialGradient id="menu-depth" cx="50%" cy="59%" r="56%">
          <stop offset="0" stop-color="#4c1688" stop-opacity=".72" />
          <stop offset=".48" stop-color="#241044" stop-opacity=".54" />
          <stop offset="1" stop-color="#090612" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="menu-floor-glow" cx="50%" cy="0%" r="90%">
          <stop offset="0" stop-color="#7626cb" stop-opacity=".34" />
          <stop offset="1" stop-color="#140a25" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="menu-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#100b20" />
          <stop offset=".52" stop-color="#1b1031" />
          <stop offset="1" stop-color="#090714" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#menu-night)" />
      <rect width="1600" height="900" fill="url(#menu-depth)" />
      <path d="M0 0h470l126 230v494H0zM1600 0h-470l-126 230v494h596z" fill="#090713" />
      <path d="M0 84h360l114 169v455H0zM1600 84h-360l-114 169v455h474z" fill="url(#menu-wall)" opacity=".78" />
      <path d="M0 168h270l104 116v426H0zM1600 168h-270l-104 116v426h374z" fill="#100b20" opacity=".8" />
      <path d="M487 235 585 210h430l98 25v482H487z" fill="#10091e" opacity=".74" />
      <path d="M620 262h360v405H620z" fill="#0b0816" stroke="#291642" stroke-width="2" stroke-opacity=".38" />
      <path d="M658 293h284v342H658z" fill="#110a21" stroke="#24133b" stroke-width="2" stroke-opacity=".24" />
      <path d="M707 325h186v310H707z" fill="#0c0818" stroke="#211437" stroke-width="2" stroke-opacity=".16" />
      <path d="M735 375h130v260H735z" fill="#120b23" opacity=".84" />
      <path d="M0 120h272v28H0zM1328 120h272v28h-272zM0 682h486v17H0zM1114 682h486v17h-486z" fill="#070610" />
      <g fill="#17102a" opacity=".78">
        <path d="M76 0h82v644H76zM180 94h22v550h-22zM302 130h44v514h-44z" />
        <path d="M1524 0h-82v644h82zM1420 94h-22v550h22zM1298 130h-44v514h44z" />
      </g>
      <g fill="none" stroke="#33204c" stroke-width="2" opacity=".55">
        <path d="M35 220h320M35 228h320M1245 220h320M1245 228h320" />
        <path d="M66 340h322M66 348h322M1212 340h322M1212 348h322" />
        <path d="M93 500h352M93 508h352M1155 500h352M1155 508h352" />
        <path d="M133 0v180m24-180v180m24-180v180m1260-180v180m24-180v180m24-180v180" />
      </g>
      <g fill="none" stroke-linecap="round">
        <path d="M506 302v420" stroke="#f43ec6" stroke-width="4" opacity=".72" />
        <path d="M1094 302v420" stroke="#f43ec6" stroke-width="4" opacity=".72" />
        <path d="M536 370v310" stroke="#b53df5" stroke-width="2" opacity=".48" />
        <path d="M1064 370v310" stroke="#b53df5" stroke-width="2" opacity=".48" />
        <path d="M594 410v264M1006 410v264" stroke="#5b35bd" stroke-width="2" opacity=".52" />
        <path d="M506 302v420M1094 302v420" stroke="#ff56d7" stroke-width="12" opacity=".12" />
      </g>
      <path d="M0 727 800 630l800 97v173H0z" fill="#080610" />
      <path d="M0 727 800 630l800 97v173H0z" fill="url(#menu-floor-glow)" />
      <g fill="none" stroke="#25153b" stroke-width="2" opacity=".5">
        <path d="m800 640-610 260m610-260-360 260m360-260-130 260m130-260 130 260m-130-260 360 260m-360-260 610 260" />
        <path d="M0 760h1600M0 800h1600M0 846h1600M0 882h1600" />
      </g>
      <g fill="#06050d">
        <path d="M0 900v-58q8-30 30-42l17-41q14-17 30 0l17 43q23 10 30 40v58z" />
        <path d="M82 900v-48q6-27 26-36l14-52q18-20 36 0l14 52q24 12 27 38v46z" />
        <path d="M184 900v-62q7-33 32-42l19-57q20-22 41 0l20 57q27 13 32 45v59z" />
        <path d="M308 900v-45q6-29 27-40l17-69q19-22 39 0l17 69q24 12 28 43v42z" />
        <path d="M420 900v-58q8-33 33-43l18-77q22-25 45 0l18 77q29 14 33 49v52z" />
        <path d="M547 900v-47q5-28 25-39l15-60q18-21 37 0l15 60q24 12 28 43v43z" />
        <path d="M645 900v-68q8-39 39-50l22-89q26-30 53 0l22 89q34 15 39 58v60z" />
        <path d="M769 900v-48q6-29 27-39l16-67q19-22 39 0l16 67q24 12 28 42v45z" />
        <path d="M878 900v-58q7-34 34-45l19-82q23-26 46 0l19 82q29 13 34 49v54z" />
        <path d="M1014 900v-48q5-29 25-39l15-60q18-21 37 0l15 60q24 12 28 43v44z" />
        <path d="M1117 900v-68q8-39 39-50l22-89q26-30 53 0l22 89q34 15 39 58v60z" />
        <path d="M1250 900v-49q6-29 27-40l17-69q19-22 39 0l17 69q24 12 28 43v46z" />
        <path d="M1362 900v-62q7-33 32-42l19-57q20-22 41 0l20 57q27 13 32 45v59z" />
        <path d="M1488 900v-53q6-30 28-40l16-58q18-21 37 0l16 58q24 12 28 44v49z" />
      </g>
      <g fill="#0c0915" opacity=".85">
        <circle cx="240" cy="854" r="52" /><circle cx="422" cy="858" r="47" />
        <circle cx="592" cy="866" r="42" /><circle cx="805" cy="852" r="49" />
        <circle cx="1001" cy="860" r="48" /><circle cx="1195" cy="850" r="54" />
        <circle cx="1380" cy="860" r="48" />
      </g>
    </svg>
    <span class="menu-particle" style="--particle-x: 15%; --particle-y: 26%; --particle-delay: -2s; --particle-duration: 9s"></span>
    <span class="menu-particle" style="--particle-x: 28%; --particle-y: 61%; --particle-delay: -6s; --particle-duration: 12s"></span>
    <span class="menu-particle" style="--particle-x: 38%; --particle-y: 37%; --particle-delay: -4s; --particle-duration: 10s"></span>
    <span class="menu-particle" style="--particle-x: 57%; --particle-y: 28%; --particle-delay: -8s; --particle-duration: 13s"></span>
    <span class="menu-particle" style="--particle-x: 68%; --particle-y: 56%; --particle-delay: -1s; --particle-duration: 11s"></span>
    <span class="menu-particle" style="--particle-x: 79%; --particle-y: 33%; --particle-delay: -5s; --particle-duration: 14s"></span>
    <span class="menu-particle" style="--particle-x: 87%; --particle-y: 67%; --particle-delay: -9s; --particle-duration: 12s"></span>
    <span class="menu-particle" style="--particle-x: 48%; --particle-y: 72%; --particle-delay: -3s; --particle-duration: 10s"></span>
  </div>
  <div class="menu-vignette" aria-hidden="true"></div>
  <div class="neon-menu__viewport">
    <section class="menu-screen menu-screen--main menu-screen--active" data-screen="main" aria-labelledby="menu-title">
      <header class="menu-brand">
        <h1 class="menu-title" id="menu-title" aria-label="Neon Breakout">
          <span class="menu-title__neon" aria-hidden="true"><span>N</span><span>E</span><span class="menu-title__o">O</span><span>N</span></span>
          <span class="menu-title__breakout" aria-hidden="true">BREAKOUT</span>
        </h1>
      </header>
      <nav class="menu-actions" aria-label="Main menu">
        <button class="ui-button menu-choice menu-choice--selected" type="button" data-action="play">NEW GAME</button>
        <button class="ui-button menu-choice" type="button" data-action="how-to">HOW TO PLAY</button>
        <button class="ui-button menu-choice" type="button" data-action="settings">OPTIONS</button>
      </nav>
      <p class="menu-status" data-status role="status" aria-live="polite"></p>
      <p class="menu-version">BUILD <span>1.0.0</span></p>
    </section>

    <section class="menu-screen menu-screen--content" data-screen="how-to" aria-labelledby="how-to-title" hidden>
      <header class="menu-screen__header">
        <p class="menu-eyebrow">YOUR FIRST RUN</p>
        <h2 class="menu-screen__title" id="how-to-title">HOW TO PLAY</h2>
        <p class="menu-screen__intro">Keep the rally alive, clear the field, and chase a new high score.</p>
      </header>
      <div class="instruction-grid">
        <article class="ui-card menu-info-card">
          <span class="menu-info-card__index" aria-hidden="true">01</span>
          <h3>THE OBJECTIVE</h3>
          <p>Break every brick by returning the ball with your paddle.</p>
        </article>
        <article class="ui-card menu-info-card">
          <span class="menu-info-card__index" aria-hidden="true">02</span>
          <h3>MOVE YOUR PADDLE</h3>
          <p>Use the left and right arrow keys, A and D, or move your mouse.</p>
        </article>
        <article class="ui-card menu-info-card">
          <span class="menu-info-card__index" aria-hidden="true">03</span>
          <h3>KEEP THE BALL IN PLAY</h3>
          <p>The ball bounces off your paddle, the arena walls, and the bricks. Return it to keep going.</p>
        </article>
        <article class="ui-card menu-info-card">
          <span class="menu-info-card__index" aria-hidden="true">04</span>
          <h3>BREAK THE BRICKS</h3>
          <p>Each brick you clear adds to your score. Keep an eye out for tougher bricks.</p>
        </article>
        <article class="ui-card menu-info-card">
          <span class="menu-info-card__index" aria-hidden="true">05</span>
          <h3>PROTECT YOUR LIVES</h3>
          <p>If the ball slips past your paddle, you lose a life. The run ends when none remain.</p>
        </article>
        <article class="ui-card menu-info-card">
          <span class="menu-info-card__index" aria-hidden="true">06</span>
          <h3>BUILD YOUR SCORE</h3>
          <p>Bricks reward points. Clear the field and aim to beat your best run.</p>
        </article>
      </div>
      <footer class="menu-screen__footer">
        <button class="ui-button ui-button--secondary menu-action" type="button" data-action="main-menu">BACK</button>
      </footer>
    </section>

    <section class="menu-screen menu-screen--content" data-screen="settings" aria-labelledby="settings-title" hidden>
      <header class="menu-screen__header">
        <p class="menu-eyebrow">MAKE IT YOURS</p>
        <h2 class="menu-screen__title" id="settings-title">SETTINGS</h2>
        <p class="menu-screen__intro">Your preferences are saved on this device.</p>
      </header>
      <div class="settings-panel ui-panel">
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
      <p class="menu-status menu-status--settings" data-status role="status" aria-live="polite"></p>
      <footer class="menu-screen__footer">
        <button class="ui-button ui-button--secondary menu-action" type="button" data-action="main-menu">BACK</button>
      </footer>
    </section>
  </div>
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
  root.className = 'neon-menu app-background app-background--ambient';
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
      activeScreen.querySelector('button')?.focus({ preventScroll: true });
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
    const button = event.target.closest('[data-action]');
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
    if (event.key === 'Escape') {
      event.preventDefault();
      onAction(root.querySelector('[data-screen="main"]').hidden ? 'main-menu' : 'exit');
      return;
    }

    const mainScreen = root.querySelector('[data-screen="main"]');
    if (
      !mainScreen.hidden &&
      root.querySelector('.menu-actions').contains(event.target) &&
      (event.key === 'ArrowDown' || event.key === 'ArrowUp')
    ) {
      event.preventDefault();
      const choices = [...mainScreen.querySelectorAll('.menu-choice')];
      const focusedIndex = choices.indexOf(document.activeElement);
      const currentIndex = focusedIndex < 0 ? 0 : focusedIndex;
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = (currentIndex + direction + choices.length) % choices.length;
      choices[nextIndex].focus();
    }
  }

  root.addEventListener('click', handleClick);
  root.addEventListener('focusin', handleFocusIn);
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
      root.removeEventListener('input', handleInput);
      root.removeEventListener('change', handleChange);
      root.removeEventListener('keydown', handleKeydown);
      root.remove();
    },
  };
}
