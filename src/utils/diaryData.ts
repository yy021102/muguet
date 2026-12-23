import type { CharacterPhoneData, PhoneIcityDiary } from '../apps/PhoneExplorerApp';
import { collectPastDiaries } from './phoneDiaryArchive';
import { CHECK_PHONE_STORAGE_KEY } from './phoneData';
import { readStorageString, writeStorageString } from './localStorage';

export const DIARY_STORAGE_KEY = 'muguet:diary-data';
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const readMap = (key: string): Record<string, unknown> => {
  const value: unknown = JSON.parse(readStorageString(key) ?? '{}');
  if (!record(value)) throw new Error('日记数据格式异常，原数据已保留。');
  return value;
};
const validDiary = (value: unknown): value is PhoneIcityDiary => record(value) &&
  ['id', 'dateStr', 'timeStr', 'weather', 'mood', 'content'].every(key => typeof value[key] === 'string');
const diaries = (value: unknown): PhoneIcityDiary[] => Array.isArray(value) ? value.filter(validDiary) : [];

/** Copy each character's old current and past diaries once, before phone resets can remove them. */
export function migratePhoneDiaries(): void {
  const migrated = readMap(DIARY_STORAGE_KEY);
  const phones = readMap(CHECK_PHONE_STORAGE_KEY);
  let changed = false;
  for (const [id, phone] of Object.entries(phones)) {
    if (Object.hasOwn(migrated, id) || !record(phone)) continue;
    const deleted = Array.isArray(phone.deletedDiaryIds) ? phone.deletedDiaryIds : [];
    migrated[id] = collectPastDiaries(diaries(phone.diaryArchive), diaries(phone.icityDiaries))
      .filter(diary => !deleted.includes(diary.id) && !/^ic-\d$/.test(diary.id));
    changed = true;
  }
  if (changed) writeStorageString(DIARY_STORAGE_KEY, JSON.stringify(migrated));
}

export function readCharacterDiaries(charId: string): PhoneIcityDiary[] {
  migratePhoneDiaries();
  return diaries(readMap(DIARY_STORAGE_KEY)[charId]);
}

export function appendCharacterDiary(charId: string, generated: PhoneIcityDiary[]): PhoneIcityDiary[] {
  const existing = readCharacterDiaries(charId);
  const next = collectPastDiaries(existing, generated);
  // Read again at write time so another character's diary is never overwritten by a stale screen.
  writeStorageString(DIARY_STORAGE_KEY, JSON.stringify({ ...readMap(DIARY_STORAGE_KEY), [charId]: next }));
  return next;
}

/** The generator keeps the original icity response format without depending on phone UI state. */
export const diaryGenerationBase = (charId: string): CharacterPhoneData => ({
  charId, wallpaperUrl: '', userRemark: '', npcThreads: [], photos: [], browserHistory: [], notes: [],
  icityDiaries: [], agentSession: { doubaoTopic: '', doubaoTurns: [], claudeTopic: '', claudeTurns: [] },
});
