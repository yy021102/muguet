import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { clearDbStorage } from './dbStorage';
import { readStorageString, writeStorageString } from './localStorage';
import { CHECK_PHONE_STORAGE_KEY } from './phoneData';
import { appendCharacterDiary, DIARY_STORAGE_KEY, migratePhoneDiaries, readCharacterDiaries } from './diaryData';

const values = new Map<string, string>();
Object.defineProperty(globalThis, 'window', { configurable: true, value: { localStorage: {
  getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value),
  removeItem: (key: string) => values.delete(key), clear: () => values.clear(),
  key: (index: number) => [...values.keys()][index] ?? null, get length() { return values.size; },
} } });
beforeEach(async () => { values.clear(); await clearDbStorage(); });
const diary = (id: string) => ({ id, dateStr: '12月24日', timeStr: '12:00', weather: '未记录', mood: '平静', content: id });

test('migration carries current and past diaries once, excludes deleted entries and survives phone resets', () => {
  writeStorageString(CHECK_PHONE_STORAGE_KEY, JSON.stringify({ a: {
    icityDiaries: [diary('current')], diaryArchive: [diary('old'), diary('current'), diary('deleted')], deletedDiaryIds: ['deleted'],
  }, b: { icityDiaries: [diary('other-character')] } }));
  migratePhoneDiaries();
  assert.deepEqual(readCharacterDiaries('a').map(item => item.id), ['current', 'old']);
  appendCharacterDiary('a', [diary('new')]);
  writeStorageString(CHECK_PHONE_STORAGE_KEY, JSON.stringify({ a: { icityDiaries: [] } }));
  assert.deepEqual(readCharacterDiaries('a').map(item => item.id), ['new', 'current', 'old']);
  assert.deepEqual(readCharacterDiaries('b').map(item => item.id), ['other-character']);
  migratePhoneDiaries();
  assert.equal(readCharacterDiaries('a').length, 3);
});

test('a malformed destination stops migration without replacing either saved dataset', () => {
  writeStorageString(CHECK_PHONE_STORAGE_KEY, JSON.stringify({ a: { icityDiaries: [diary('keep')] } }));
  writeStorageString(DIARY_STORAGE_KEY, 'not-json');
  const before = readStorageString(DIARY_STORAGE_KEY);
  assert.throws(() => migratePhoneDiaries());
  assert.equal(readStorageString(DIARY_STORAGE_KEY), before);
  assert.match(readStorageString(CHECK_PHONE_STORAGE_KEY)!, /keep/);
});
