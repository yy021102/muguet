import { readStoredValue, writeStoredValue } from './localStorage';
import { clearDbStorage, removeCachedStorageItem } from './dbStorage';
import { withoutRetiredDesktopApps } from './retiredDesktopApps';

export const SETTINGS_KEYS = {
  userProfile: 'pocketos:user-profile',
  beauty: 'muguet:beauty-settings',
  font: 'muguet:font-settings',
  backupDateNaming: 'muguet:backup-date-naming',
  chatRuntime: 'muguet:chat-runtime',
  lock: 'muguet:lock-settings',
  followSystemDark: 'muguet:follow-system-dark',
  openingAnimation: 'muguet:opening-animation',
  openingStyle: 'muguet:opening-style',
  voiceModel: 'muguet:voice-model',
  imageGeneration: 'muguet:image-generation',
  apiPresets: 'muguet:api-presets',
  activeApiPreset: 'muguet:active-api-preset',
  apiConfigExpanded: 'muguet:api-config-expanded',
  voiceConfigExpanded: 'muguet:voice-config-expanded',
  imageConfigExpanded: 'muguet:image-config-expanded',
  beautyPresets: 'muguet:beauty-presets',
  personas: 'pocketos:personas',
  chatAppearance: 'muguet:chat-appearance',
  chatContextPresets: 'muguet:chat-context-presets',
  taobaoThemePresets: 'muguet:taobao-theme-presets',
  taobaoActivePresetId: 'muguet:taobao-active-preset-id',
  taobaoCurrentTheme: 'muguet:taobao-current-theme',
} as const;

export function readSetting<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T
): T {
  if (key === SETTINGS_KEYS.beauty || key === SETTINGS_KEYS.beautyPresets) {
    const saved = readStoredValue<unknown>(key, fallback, (_value): _value is unknown => true);
    const cleaned = key === SETTINGS_KEYS.beauty ? withoutRetiredDesktopApps(saved)
      : Array.isArray(saved) ? saved.map(preset => preset && typeof preset === 'object' ? { ...preset, settings: withoutRetiredDesktopApps(preset.settings) } : preset) : saved;
    return isValid(cleaned) ? cleaned : fallback;
  }
  return readStoredValue(key, fallback, isValid);
}

export function saveSetting<T>(key: string, value: T): void {
  writeStoredValue(key, value);
}

export function removeSetting(key: string): void {
  removeCachedStorageItem(key);
}

export async function resetAllSettings(): Promise<void> {
  await clearDbStorage();
  window.sessionStorage.clear();
}
