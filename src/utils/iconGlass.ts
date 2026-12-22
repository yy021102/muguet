import type { CSSProperties } from 'react';
import type { IconGlassAppearance } from '../types';

export const DEFAULT_ICON_GLASS: IconGlassAppearance = { color: '#9fb9ac', glyphColor: '#ffffff', tint: 20, opacity: 12 };
export function isIconGlass(value: unknown): value is IconGlassAppearance {
  if (!value || typeof value !== 'object') return false;
  const v = value as IconGlassAppearance;
  return /^#[\da-f]{6}$/i.test(v.color) && (v.glyphColor === undefined || /^#[\da-f]{6}$/i.test(v.glyphColor)) && [v.tint, v.opacity].every(n => Number.isInteger(n) && n >= 0 && n <= 100);
}
export function iconGlassStyle(value = DEFAULT_ICON_GLASS): CSSProperties {
  const v = isIconGlass(value) ? value : DEFAULT_ICON_GLASS;
  const rgb = [1, 3, 5].map(index => parseInt(v.color.slice(index, index + 2), 16));
  const light = rgb[0] * .299 + rgb[1] * .587 + rgb[2] * .114;
  const fill = v.opacity / 100;
  const tint = v.tint * fill;
  return {
    '--icon-glass-color': v.color,
    '--icon-glyph-color': v.glyphColor || DEFAULT_ICON_GLASS.glyphColor,
    '--icon-glass-tint': `${tint}%`,
    '--icon-glass-fill': String(fill),
    '--icon-glass-blur': `${fill === 0 ? 0 : 2 + fill * 10}px`,
    '--icon-glass-saturation': String(fill === 0 ? 1 : 1.35 + fill * .65),
    '--icon-glass-shine': String(fill === 0 ? 0 : .38 + fill * .35),
    '--icon-glass-edge': String(fill === 0 ? 0 : .52 + fill * .35),
    '--icon-glass-ink': light < 125 && tint > 55 ? '#f2f8f6' : '#3d5c51',
  } as CSSProperties;
}

export async function cropAppIcon(source: string, zoom: number): Promise<string> {
  const image = new Image();
  image.src = source;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 384;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('当前浏览器无法处理图片。');
  const scale = 384 / Math.min(image.width, image.height) * Math.max(1, Math.min(2.5, zoom));
  const width = image.width * scale, height = image.height * scale;
  context.drawImage(image, (384 - width) / 2, (384 - height) / 2, width, height);
  return canvas.toDataURL('image/webp', .9);
}
