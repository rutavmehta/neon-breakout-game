export const DEFAULT_MENU_SETTINGS = Object.freeze({
  musicVolume: 0.6,
  effectsVolume: 0.8,
  muted: false,
});

const STORAGE_KEY = 'neon-breakout-settings';

function isVolume(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1;
}

export function loadMenuSettings() {
  const storedSettings = window.localStorage.getItem(STORAGE_KEY);

  if (storedSettings === null) {
    return { ...DEFAULT_MENU_SETTINGS };
  }

  const settings = JSON.parse(storedSettings);

  if (
    !settings ||
    !isVolume(settings.musicVolume) ||
    !isVolume(settings.effectsVolume) ||
    typeof settings.muted !== 'boolean'
  ) {
    throw new TypeError('Saved menu settings have an invalid format.');
  }

  return {
    musicVolume: settings.musicVolume,
    effectsVolume: settings.effectsVolume,
    muted: settings.muted,
  };
}

export function saveMenuSettings(settings) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
