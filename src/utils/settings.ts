import { readStoredValue, writeStoredValue } from './localStorage';
import { clearDbStorage, removeCachedStorageItem } from './dbStorage';
import { withoutRetiredDesktopApps } from './retiredDesktopApps';

export const SETTINGS_KEYS = {
  userProfile: 'pocketos:user-profile',
  beauty: 'yyphone:beauty-settings',
  font: 'yyphone:font-settings',
  backupDateNaming: 'yyphone:backup-date-naming',
  chatRuntime: 'yyphone:chat-runtime',
  lock: 'yyphone:lock-settings',
  statusBarVisible: 'yyphone:show-status-bar',
  followSystemDark: 'yyphone:follow-system-dark',
  openingAnimation: 'yyphone:opening-animation',
  openingStyle: 'yyphone:opening-style',
  voiceModel: 'yyphone:voice-model',
  imageGeneration: 'yyphone:image-generation',
  apiPresets: 'yyphone:api-presets',
  activeApiPreset: 'yyphone:active-api-preset',
  apiConfigExpanded: 'yyphone:api-config-expanded',
  voiceConfigExpanded: 'yyphone:voice-config-expanded',
  imageConfigExpanded: 'yyphone:image-config-expanded',
  beautyPresets: 'yyphone:beauty-presets',
  personas: 'pocketos:personas',
  chatAppearance: 'yyphone:chat-appearance',
  chatContextPresets: 'yyphone:chat-context-presets',
  taobaoThemePresets: 'yyphone:taobao-theme-presets',
  taobaoActivePresetId: 'yyphone:taobao-active-preset-id',
  taobaoCurrentTheme: 'yyphone:taobao-current-theme',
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
