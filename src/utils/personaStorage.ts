export const PERSONA_RECORDS_KEY = 'muguet:persona-record-spaces';
export const PERSONA_COLLECTION_KEY = 'pocketos:personas';
const PREFIX = 'muguet:persona-record:';
// Device preferences and creative libraries remain shared; life and relationship data do not.
const SHARED = new Set([
  PERSONA_RECORDS_KEY, PERSONA_COLLECTION_KEY, 'pocketos:user-profile',
  'muguet:world-books', 'muguet:character-npcs-library', 'muguet:memory-settings',
  'muguet:api-presets', 'muguet:active-api-preset', 'muguet:voice-model', 'muguet:image-generation',
  'muguet:image-generation-presets', 'muguet:active-image-generation-preset', 'muguet:mcp-settings',
  'muguet:image-prompt-presets', 'muguet:vision-api',
  'muguet:offline-api', 'muguet:game-api', 'muguet:offline-presets', 'muguet:offline-style', 'muguet:offline-summary-settings',
  'muguet:beauty-settings', 'muguet:beauty-presets', 'muguet:font-settings', 'muguet:font-presets', 'muguet:chat-runtime',
  'muguet:desktop-decorations',
  'muguet:home-text:left', 'muguet:home-text:right',
  'muguet:lock-settings', 'muguet:show-status-bar', 'muguet:follow-system-dark',
  'muguet:opening-animation', 'muguet:opening-style', 'muguet:chat-appearance', 'muguet:chat-regex',
  'muguet:chat-stickers', 'muguet:chat-sticker-categories', 'muguet:chat-context-presets',
  'muguet:calendar-appearance', 'muguet:music-appearance', 'muguet:music-player-appearance', 'muguet:birthday-settings',
  'muguet:backup-date-naming', 'muguet:netease-music', 'muguet:launcher-icon',
  'muguet:christmas-settings', 'muguet:christmas-reward',
]);
export function isPersonaRecordKey(key: string): boolean {
  if (key.startsWith(PREFIX) || SHARED.has(key)) return false;
  if (/^muguet:(?:first-use|access-|github-|cloud-|halloween-|.*-config-expanded)/.test(key)) return false;
  return key.startsWith('muguet:') || key === 'pocketos:wechat-contacts';
}
export function personaStorageKey(key: string, space: string): string {
  return space === 'legacy' || !isPersonaRecordKey(key) ? key : `${PREFIX}${encodeURIComponent(space)}:${encodeURIComponent(key)}`;
}
export interface PersonaRecordSpaces { version: 1; profiles: Record<string, string> }
export function parsePersonaRecordSpaces(value: unknown): PersonaRecordSpaces {
  if (!value || typeof value !== 'object' || !('version' in value) || value.version !== 1 || !('profiles' in value) || !value.profiles || typeof value.profiles !== 'object' || Array.isArray(value.profiles) ||
    !Object.entries(value.profiles).every(([id, space]) => !!id && typeof space === 'string' && !!space && space.length <= 200)) {
    return { version: 1, profiles: {} };
  }
  return value as PersonaRecordSpaces;
}
