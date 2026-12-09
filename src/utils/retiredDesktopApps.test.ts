import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withoutRetiredDesktopApps } from './retiredDesktopApps';

test('retired shortcuts are removed without changing custom wallpapers or widget positions', () => {
  const settings = { wallpapers: { homeScreen: 'custom.jpg' }, appIcons: { nurture: 'old.png', wechat: 'custom.png' }, freeDesktop: { version: 1, dock: ['wechat', 'nurture'], pages: [[{ kind: 'app', appId: 'character-perspective' }, { kind: 'widget', id: 'clock', x: 2, y: 3 }], []] } };
  const result = withoutRetiredDesktopApps(settings) as typeof settings;
  assert.deepEqual(result.freeDesktop.dock, ['wechat']);
  assert.deepEqual(result.freeDesktop.pages[0], [{ kind: 'widget', id: 'clock', x: 2, y: 3 }]);
  assert.deepEqual(result.appIcons, { wechat: 'custom.png' });
  assert.deepEqual(result.wallpapers, settings.wallpapers);
  assert.equal(settings.freeDesktop.pages[0].length, 2);
});
