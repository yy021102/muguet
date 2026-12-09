import type { AppId, DesktopActivityId } from '../types';

export type DesktopPage = 0 | 1 | 2 | 3;
export type FreeDesktopPage = 0 | 1;
export const DESKTOP_PAGES = [0, 1, 2, 3] as const;
export const isDesktopActivity = (id: AppId | null | undefined): id is DesktopActivityId =>
  id === 'text-adventure' || id === 'time-capsule' || id === 'divination' || id === 'little-sip' || id === 'kitchen' ||
  id === 'roles' || id === 'channels' || id === 'moments' || id === 'wechat-reading' || id === 'games';

export function desktopPageAfterSwipe(page: DesktopPage, dx: number, dy: number, width?: number, duration?: number, pageCount = 4): DesktopPage {
  const threshold = width ? Math.max(48, Math.min(96, width * .22)) : 48;
  const flick = duration !== undefined && duration > 0 && duration < 240 && Math.abs(dx) >= 24 && Math.abs(dx) / duration > .45;
  if ((!flick && Math.abs(dx) < threshold) || Math.abs(dx) < Math.abs(dy) * 1.4) return page;
  return Math.max(0, Math.min(pageCount - 1, page + (dx < 0 ? 1 : -1))) as DesktopPage;
}
