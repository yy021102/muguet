import type { UserPersona } from '../types';
import { readStoredValue } from './localStorage';
import { SETTINGS_KEYS } from './settings';

export function readCurrentPersonaIdentity() {
  const collection = readStoredValue<{ activeProfileId?: string; profiles?: UserPersona[] }>(SETTINGS_KEYS.personas, {}, (value): value is { activeProfileId?: string; profiles?: UserPersona[] } => !!value && typeof value === 'object');
  const profile = Array.isArray(collection.profiles) ? collection.profiles.find(item => item?.id === collection.activeProfileId) : undefined;
  return { id: profile?.id || 'persona-default', name: profile?.nickname?.trim() || '我', avatarUrl: profile?.avatarUrl || '' };
}

/** Older personas stored the player's name in `name`; new personas use it as the preset label. */
export const getUserRealName = (persona: UserPersona): string => {
  if (persona.realName !== undefined) return persona.realName.trim();
  const legacyName = persona.name.trim();
  return legacyName === '默认人设' || legacyName === '未命名人设' ? '' : legacyName;
};
