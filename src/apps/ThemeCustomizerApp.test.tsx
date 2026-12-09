import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeCustomizerApp, normalizeWallpaper } from './ThemeCustomizerApp';
import type { BeautySettings } from '../types';
import { DEFAULT_FONT_SETTINGS } from '../utils/fontSettings';
import { portableHomeBeauty } from '../utils/homeAppearance';

Object.defineProperty(globalThis, 'window', {
  configurable: true,
  value: { localStorage: { getItem: () => null } },
});

const settings: BeautySettings = {
  themeId: 'ocean-dawn',
  wallpaperId: 'dreamy-sky',
  wallpapers: { lockScreen: '', homeScreen: '' },
  appIcons: { wechat: 'icon.png' },
};

function renderSettings(currentSettings: BeautySettings) {
  return renderToStaticMarkup(<ThemeCustomizerApp
    fontSettings={DEFAULT_FONT_SETTINGS} onSaveFontSettings={() => true}
    onBack={() => {}} activeThemeId={currentSettings.themeId} onSelectTheme={() => true}
    activeWallpaperId={currentSettings.wallpaperId} onSelectWallpaper={() => true}
    customWallpapers={currentSettings.wallpapers} onSaveCustomWallpapers={() => true}
    onApplyPreset={() => true} currentSettings={currentSettings}
  />);
}

test('icon controls are moved out of beauty while the remaining customisation stays available', () => {
  const html = renderSettings(settings);
  assert.doesNotMatch(html, /App 图标|图标链接|保存 App/);
  assert.match(html, /自定义壁纸/);
});

test('portable beauty presets retain the icon mode and images', () => {
  for (const transparentAppIcons of [false, true]) {
    const exported = JSON.parse(JSON.stringify(portableHomeBeauty({ ...settings, transparentAppIcons })));
    assert.equal(exported.transparentAppIcons, transparentAppIcons);
    assert.deepEqual(exported.appIcons, settings.appIcons);
  }
});

test('retired built-in designs fall back while preserving custom images and layout', () => {
  const custom = { ...settings, homeStyle: 'free' as const, wallpapers: { homeScreen: 'custom-home.png', lockScreen: 'custom-lock.png' } };
  const normalized = normalizeWallpaper(custom);
  assert.equal(normalized.themeId, 'default');
  assert.equal(normalized.wallpaperId, 'default');
  assert.equal(normalized.homeStyle, 'free');
  assert.deepEqual(normalized.wallpapers, custom.wallpapers);
  assert.deepEqual(normalized.appIcons, custom.appIcons);
  assert.equal(normalizeWallpaper({ ...settings, homeStyle: 'christmas' }).homeStyle, 'classic');
  const html = renderSettings(settings);
  assert.doesNotMatch(html, /内置主题与锁屏|添加到桌面图标|特别开屏|晨曦冰蓝/);
  assert.match(html, /自定义壁纸/);
});
