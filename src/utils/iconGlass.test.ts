import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_ICON_GLASS, iconGlassStyle, isIconGlass } from './iconGlass';

test('icon glass settings accept opacity boundaries and reject unsafe imported values', () => {
  assert.ok(isIconGlass(DEFAULT_ICON_GLASS));
  for (const opacity of [0, 100]) assert.ok(isIconGlass({ color: '#BBAADD', tint: 100, opacity }));
  for (const patch of [{ color: 'url(test)' }, { color: '#fff' }, { tint: -1 }, { opacity: 101 }, { opacity: .5 }, { tint: NaN }]) assert.equal(isIconGlass({ ...DEFAULT_ICON_GLASS, ...patch }), false);
});

test('clear and tinted materials export stable variables with readable glyph colors', () => {
  const clear = iconGlassStyle({ color: '#112233', tint: 0, opacity: 0 });
  assert.equal(clear['--icon-glass-fill' as keyof typeof clear], '0');
  assert.equal(clear['--icon-glass-blur' as keyof typeof clear], '0px');
  const clearWithColor = iconGlassStyle({ color: '#112233', tint: 100, opacity: 0 });
  assert.equal(clearWithColor['--icon-glass-tint' as keyof typeof clearWithColor], '0%');
  assert.equal(clearWithColor['--icon-glass-shine' as keyof typeof clearWithColor], '0');
  assert.equal(clearWithColor['--icon-glass-ink' as keyof typeof clearWithColor], '#3d5c51');
  const dark = iconGlassStyle({ color: '#112233', tint: 100, opacity: 100 });
  assert.equal(dark['--icon-glass-ink' as keyof typeof dark], '#f2f8f6');
  assert.equal(dark['--icon-glass-tint' as keyof typeof dark], '100%');
});
