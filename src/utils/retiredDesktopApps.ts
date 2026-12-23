const retired = new Set(['nurture', 'character-perspective', 'inventory', 'little-sip', 'kitchen', 'text-adventure', 'time-capsule', 'icons', 'channels', 'ao3', 'anthology']);
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);

/** Keep uploaded images and widget placement when removing retired app shortcuts. */
export function withoutRetiredDesktopApps(value: unknown): unknown {
  if (!record(value)) return value;
  const next = { ...value };
  if (record(value.appIcons)) next.appIcons = Object.fromEntries(Object.entries(value.appIcons).filter(([id]) => !retired.has(id)));
  if (record(value.freeDesktop)) {
    const layout = value.freeDesktop;
    next.freeDesktop = {
      ...layout,
      ...(Array.isArray(layout.pages) ? { pages: layout.pages.map(page => Array.isArray(page) ? page.filter(item => !record(item) || item.kind !== 'app' || !retired.has(String(item.appId))) : page) } : {}),
      ...(Array.isArray(layout.dock) ? { dock: layout.dock.filter(id => !retired.has(String(id))) } : {}),
    };
  }
  return next;
}
