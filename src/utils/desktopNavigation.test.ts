import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomeScreen } from '../components/HomeScreen';
import { DesktopPageNavigation } from '../components/DesktopPager';
import { AppLoading } from '../components/EveryAppLoading';
import { ALL_APPS, DESKTOP_APP_PAGES, DOCK_APPS, INITIAL_USER_PROFILE, MAIN_GRID_APPS, SECOND_PAGE_APPS } from '../data/mockData';
import { DESKTOP_PAGES, desktopPageAfterSwipe, isDesktopActivity } from './desktopNavigation';

Object.defineProperty(globalThis, 'window', { configurable: true, value: { localStorage: { getItem: () => null }, addEventListener() {} } });

test('desktop identities are unique, place WeChat in the shared dock and route remaining second-page activities', () => {
  assert.deepEqual(MAIN_GRID_APPS.map(app => app.id), ['world_book', 'phone_explorer', 'alipay', 'taobao', 'forum', 'pomodoro', 'offline_mode', 'couple_space']);
  assert.deepEqual(DOCK_APPS.map(app => app.id), ['settings', 'customizer', 'memory', 'wechat']);
  assert.deepEqual(SECOND_PAGE_APPS.map(app => app.id), ['icons', 'roles', 'channels', 'moments', 'wechat-reading', 'games', 'text-adventure', 'time-capsule', 'divination', 'little-sip', 'kitchen', 'ao3', 'anthology']);
  assert.equal(new Set(ALL_APPS.map(app => app.id)).size, ALL_APPS.length);
  assert.equal(ALL_APPS.length, MAIN_GRID_APPS.length + DOCK_APPS.length + SECOND_PAGE_APPS.length);
  for (const app of SECOND_PAGE_APPS) assert.equal(isDesktopActivity(app.id), !['icons', 'ao3', 'anthology'].includes(app.id));
  for (const app of [...MAIN_GRID_APPS, ...DOCK_APPS]) assert.equal(isDesktopActivity(app.id), false);
  assert.equal(isDesktopActivity(null), false);
  assert.equal(isDesktopActivity(undefined), false);
});

test('desktop swipes require intentional horizontal motion and never wrap at either edge', () => {
  assert.equal(desktopPageAfterSwipe(0, -48, 0), 1);
  assert.equal(desktopPageAfterSwipe(1, 48, 0), 0);
  assert.equal(desktopPageAfterSwipe(0, -47, 0), 0);
  assert.equal(desktopPageAfterSwipe(1, 47, 0), 1);
  assert.equal(desktopPageAfterSwipe(0, -60, 80), 0);
  assert.equal(desktopPageAfterSwipe(1, 60, 80), 1);
  assert.equal(desktopPageAfterSwipe(0, 100, 0), 0);
  assert.equal(desktopPageAfterSwipe(3, -100, 0), 3);
  assert.equal(desktopPageAfterSwipe(0, -140, 100), 1);
});

test('page controls expose four named keyboard-operable buttons and the current page', () => {
  for (const page of DESKTOP_PAGES) {
    const markup = renderToStaticMarkup(createElement(DesktopPageNavigation, { page, onChange: () => {} }));
    assert.equal((markup.match(/type="button"/g) ?? []).length, 4);
    assert.equal((markup.match(/aria-current="page"/g) ?? []).length, 1);
    assert.match(markup, new RegExp(`aria-label="第${page + 1}页" aria-current="page"`));
    assert.ok(!markup.includes('日常') && !markup.includes('闲暇'));
    assert.ok(!markup.includes('<span'));
  }
});

test('desktop release distinguishes a quick flick, a slow short drag and vertical scrolling', () => {
  assert.equal(desktopPageAfterSwipe(0, -35, 2, 390, 60), 1);
  assert.equal(desktopPageAfterSwipe(1, 35, 2, 390, 60), 0);
  assert.equal(desktopPageAfterSwipe(0, -35, 2, 390, 600), 0);
  assert.equal(desktopPageAfterSwipe(0, -80, 2, 390, 600), 0);
  assert.equal(desktopPageAfterSwipe(0, -90, 2, 390, 600), 1);
  assert.equal(desktopPageAfterSwipe(0, -35, 40, 390, 60), 0);
  assert.equal(desktopPageAfterSwipe(1, -120, 0, 820, 60), 2);
  assert.equal(desktopPageAfterSwipe(0, 120, 0, 820, 60), 0);
});

test('four pages preserve every app once in its existing order and retain custom icons', () => {
  assert.equal(DESKTOP_APP_PAGES.length, 4);
  assert.deepEqual(DESKTOP_APP_PAGES.flat().map(app => app.id), [...MAIN_GRID_APPS, ...SECOND_PAGE_APPS].map(app => app.id));
  assert.ok(DESKTOP_APP_PAGES.every(apps => apps.length <= 8));
  for (const page of DESKTOP_PAGES) {
    const markup = renderToStaticMarkup(createElement(HomeScreen, {
      page, onPageChange: () => {}, userProfile: INITIAL_USER_PROFILE,
      apps: MAIN_GRID_APPS, dockApps: DOCK_APPS, onOpenApp: () => {}, onSaveUserProfile: () => true,
      appIcons: { settings: 'custom-settings.png' },
    }));
    for (const app of [...DESKTOP_APP_PAGES[page], ...DOCK_APPS]) assert.ok(markup.includes('>'+app.name+'</span>'), app.name);
    assert.ok(markup.includes('src="custom-settings.png"'));
    assert.doesNotMatch(markup, /THE PLAYROOM|PRESS TO EXPLORE|MY LITTLE WORLD|MG—001/);
  }
});

test('page swipes advance one page at a time and respect both desktop modes', () => {
  assert.equal(desktopPageAfterSwipe(1, -90, 0), 2);
  assert.equal(desktopPageAfterSwipe(2, -90, 0), 3);
  assert.equal(desktopPageAfterSwipe(3, 90, 0), 2);
  assert.equal(desktopPageAfterSwipe(3, -90, 0), 3);
  assert.equal(desktopPageAfterSwipe(1, -90, 0, 390, 400, 2), 1);
});

test('all remaining apps have an accessible plain loading state and a back button', () => {
  for (const app of ALL_APPS) {
    const markup = renderToStaticMarkup(createElement(AppLoading, { app: app.id, onBack: () => {} }));
    assert.match(markup, /role="status"/);
    assert.match(markup, /<button/);
    assert.doesNotMatch(markup, /soft-opening-svg/);
  }
});
