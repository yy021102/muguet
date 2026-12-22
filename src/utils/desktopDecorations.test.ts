import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultDesktopDecorations, decorationRows, isDesktopDecorations, updatePageDecorations } from './desktopDecorations';
import { newDesktopTemplate } from './freeDesktop';

test('first page leaves room for its profile and text cards while other pages retain decorations', () => {
  const value = defaultDesktopDecorations();
  assert.ok(isDesktopDecorations(value));
  assert.equal(value.pages.length, 4);
  assert.deepEqual(value.pages[0], []);
  assert.ok(value.pages.slice(1).every(page => page.length > 0 && decorationRows(page) <= 2));
  assert.equal(new Set(value.pages.flat().map(item => item.id)).size, value.pages.flat().length);
  value.pages[1][0].settings.images.push('https://example.test/my-photo.png');
  assert.deepEqual(defaultDesktopDecorations().pages[1][0].settings.images, []);
  assert.deepEqual(value.pages[3].at(-1)?.settings.images, []);
});

test('the screen budget accounts for unfilled half rows and rejects layouts that require a third row', () => {
  const small = (id: string) => newDesktopTemplate('petal', id);
  const wide = (id: string) => newDesktopTemplate('lace', id);
  const value = defaultDesktopDecorations();
  assert.equal(decorationRows([wide('a'), small('b'), small('c')]), 2);
  assert.equal(decorationRows([small('a'), wide('b'), small('c')]), 3);
  assert.throws(() => updatePageDecorations(value, 0, [small('a'), wide('b'), small('c')]), /一屏/);
  assert.throws(() => updatePageDecorations(value, 0, [wide('a'), wide('b'), wide('c')]), /一屏/);
  const next = updatePageDecorations(value, 1, [small('a'), small('b'), small('c'), small('d')]);
  assert.ok(isDesktopDecorations(next));
  assert.equal(next.pages[0], value.pages[0]);
  assert.equal(value.pages[1][0].settings.template, 'triptych');
});

test('invalid imports, duplicate identities and unsafe image URLs do not become editable desktop data', () => {
  const value = defaultDesktopDecorations();
  const duplicate = structuredClone(value); duplicate.pages[2][0].id = duplicate.pages[1][0].id;
  assert.equal(isDesktopDecorations(duplicate), false);
  const badImage = structuredClone(value); badImage.pages[1][0].settings.images = ['javascript:alert(1)'];
  assert.equal(isDesktopDecorations(badImage), false);
  const badCrop = structuredClone(value); badCrop.pages[1][0].settings.imagePosition = 101;
  assert.equal(isDesktopDecorations(badCrop), false);
  assert.equal(isDesktopDecorations({ version: 1, pages: [] }), false);
  assert.throws(() => updatePageDecorations(value, 4, []), /一屏/);
});
