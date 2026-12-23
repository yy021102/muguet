import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withoutRetiredDesktopApps } from './retiredDesktopApps';
import { ALL_APPS, DESKTOP_APP_PAGES } from '../data/mockData';
import { isDesktopActivity } from './desktopNavigation';

test('retired shortcuts are removed without changing custom wallpapers or widget positions', () => {
  const settings = { wallpapers: { homeScreen: 'custom.jpg' }, appIcons: { nurture: 'old.png', wechat: 'custom.png' }, freeDesktop: { version: 1, dock: ['wechat', 'nurture'], pages: [[{ kind: 'app', appId: 'character-perspective' }, { kind: 'widget', id: 'clock', x: 2, y: 3 }], []] } };
  const result = withoutRetiredDesktopApps(settings) as typeof settings;
  assert.deepEqual(result.freeDesktop.dock, ['wechat']);
  assert.deepEqual(result.freeDesktop.pages[0], [{ kind: 'widget', id: 'clock', x: 2, y: 3 }]);
  assert.deepEqual(result.appIcons, { wechat: 'custom.png' });
  assert.deepEqual(result.wallpapers, settings.wallpapers);
  assert.equal(settings.freeDesktop.pages[0].length, 2);
});

test('removed activities cannot reappear through saved icons, free desktop slots or activity routing', () => {
  const ids = ['inventory', 'little-sip', 'kitchen', 'text-adventure', 'time-capsule', 'channels', 'ao3', 'anthology'];
  const widget = { kind: 'widget', id: 'photo', x: 1, y: 2, settings: { images: ['my-photo.png'] } };
  const settings = { appIcons: Object.fromEntries([...ids.map(id => [id, 'old.png']), ['wechat', 'kept.png']]),
    freeDesktop: { dock: [...ids, 'wechat'], pages: [[...ids.map(appId => ({ kind: 'app', appId })), widget], []] } };
  const result = withoutRetiredDesktopApps(settings) as typeof settings;
  assert.deepEqual(result.appIcons, { wechat: 'kept.png' });
  assert.deepEqual(result.freeDesktop.pages[0], [widget]);
  assert.deepEqual(result.freeDesktop.dock, ['wechat']);
  for (const id of ids) {
    assert.equal(isDesktopActivity(id), false);
    assert.ok(!ALL_APPS.some(app => String(app.id) === id));
    assert.ok(!DESKTOP_APP_PAGES.flat().some(app => String(app.id) === id));
  }
});
