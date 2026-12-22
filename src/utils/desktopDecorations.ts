import { readStoredValue } from './localStorage';
import { isDesktopWidgetItem, isDecorativeTemplate, newDesktopTemplate, type DesktopWidgetItem } from './freeDesktop';

export const DESKTOP_DECORATIONS_KEY = 'muguet:desktop-decorations';
export const MAX_PAGE_DECORATIONS = 4;
export const decorationSpan = (item: DesktopWidgetItem) => item.w >= 3 ? 2 : 1;
export const decorationRows = (items: DesktopWidgetItem[]) => {
  let row = 0, filled = 0;
  for (const item of items) {
    const span = decorationSpan(item);
    if (filled + span > 2) { row++; filled = 0; }
    filled += span;
    if (filled === 2) { row++; filled = 0; }
  }
  return row + (filled ? 1 : 0);
};
export interface DesktopDecorations { version: 1; pages: DesktopWidgetItem[][] }

export function defaultDesktopDecorations(): DesktopDecorations {
  const make = (page: number, template: 'lace' | 'triptych' | 'petal' | 'locket', title?: string, text?: string) => {
    const item = newDesktopTemplate(template, `decoration:${page}:${template}`);
    return { ...item, settings: { ...item.settings, ...(title === undefined ? {} : { title }), ...(text === undefined ? {} : { text }) } };
  };
  return { version: 1, pages: [
    [],
    [make(1, 'triptych')],
    [make(2, 'locket'), make(2, 'petal')],
    [make(3, 'petal', '今日份的小确幸', '风有风的方向，\n我有我的小小愿望。'), make(3, 'locket', '心动常驻地', 'you are my favorite'), make(3, 'lace', '留一点浪漫给自己。', 'make room for lovely things')],
  ] };
}

export function isDesktopDecorations(value: unknown): value is DesktopDecorations {
  if (!value || typeof value !== 'object') return false;
  const v = value as DesktopDecorations;
  if (v.version !== 1 || !Array.isArray(v.pages) || v.pages.length !== 4) return false;
  const ids = new Set<string>();
  return v.pages.every(page => Array.isArray(page) && page.length <= MAX_PAGE_DECORATIONS && page.every(item => {
    if (!isDesktopWidgetItem(item) || !isDecorativeTemplate(item.settings.template) || ids.has(item.id)) return false;
    ids.add(item.id); return true;
  }) && decorationRows(page) <= 2);
}

export const readDesktopDecorations = (): DesktopDecorations =>
  readStoredValue(DESKTOP_DECORATIONS_KEY, defaultDesktopDecorations(), isDesktopDecorations);

export function updatePageDecorations(value: DesktopDecorations, page: number, items: DesktopWidgetItem[]): DesktopDecorations {
  const next: DesktopDecorations = { version: 1, pages: value.pages.map((current, index) => index === page ? items : current) };
  if (!Number.isInteger(page) || page < 0 || page > 3 || !isDesktopDecorations(next)) throw new Error('这一页的装饰已占满两排。请先移除一个，或改用小尺寸款式，让桌面保持一屏。');
  return next;
}
