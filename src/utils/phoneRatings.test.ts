import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { PhoneRatingItem } from '../apps/PhoneExplorerApp';
import { replacePhoneRatings, selectPhoneRatings } from './phoneRatings';

const item = (id: string, type: PhoneRatingItem['type']): PhoneRatingItem => ({ id, type, title: id, creator: '', rating: 4, review: '好看', date: '' });

test('existing mixed ratings appear in their own app, including legacy other entries', () => {
  const previous = [item('book', '书籍'), item('game', '游戏'), item('film', '电影'), item('tv', '电视剧'), item('documentary', '纪录片'), item('legacy', '其他')];
  assert.deepEqual(selectPhoneRatings(previous, 'reading').map(item => item.id), ['book']);
  assert.deepEqual(selectPhoneRatings(previous, 'games').map(item => item.id), ['game']);
  assert.deepEqual(selectPhoneRatings(previous, 'films').map(item => item.id), ['film', 'tv', 'documentary', 'legacy']);
});

test('refreshing a category preserves the other categories and rejects mixed or duplicate results', () => {
  const previous = [item('old-book', '书籍'), item('keep-game', '游戏'), item('keep-film', '电影')];
  const generated = [1, 2, 3].map(index => item(`new-book-${index}`, '书籍'));
  const next = replacePhoneRatings(previous, generated, 'reading');
  assert.deepEqual(next.map(item => item.id), ['keep-game', 'keep-film', ...generated.map(item => item.id)]);
  assert.equal(previous[0].id, 'old-book');
  assert.throws(() => replacePhoneRatings(previous, [generated[0], generated[0], generated[0]], 'reading'), /不重复/);
  assert.throws(() => replacePhoneRatings(previous, [generated[0], generated[1], item('wrong', '电影')], 'reading'), /类型正确/);
});
