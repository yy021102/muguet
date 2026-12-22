import { useState } from 'react';
import { createPortal } from 'react-dom';
import { DesktopOverlay } from './DesktopWidgetEditor';
import { WidgetImagePicker } from './WidgetImagePicker';
import { readWidgetAppearance, WIDGET_APPEARANCE_EVENT } from '../utils/widgetAppearance';
import { setStorageItemsAtomically } from '../utils/dbStorage';
import type { WidgetAppearance } from '../types';

export function WidgetAppearanceEditor({ storageKey, title, music = false, onClose, fallback }: {
  storageKey: string; title: string; music?: boolean; onClose: () => void; fallback?: WidgetAppearance;
}) {
  const [draft, setDraft] = useState(() => readWidgetAppearance(storageKey, fallback));
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const [uploads, setUploads] = useState(0);
  const imageBusy = (processing: boolean) => setUploads(count => Math.max(0, count + (processing ? 1 : -1)));
  const host = typeof document === 'undefined' ? null : document.querySelector?.('[data-phone-safe-surface]');
  if (!host) return null;
  return createPortal(<DesktopOverlay title={title} onClose={onClose}>
    <form className="free-widget-form" onSubmit={async event => {
      event.preventDefault(); if (busy || uploads > 0) return;
      setBusy(true); setError('');
      try {
        await setStorageItemsAtomically({ [storageKey]: draft });
        window.dispatchEvent(new CustomEvent(WIDGET_APPEARANCE_EVENT, { detail: { key: storageKey } }));
        onClose();
      } catch (cause) { setError(cause instanceof Error ? cause.message : '保存失败，请重试。'); }
      finally { setBusy(false); }
    }}>
      {music && <>
        <WidgetImagePicker label="圆形封面" value={draft.disc} round square maxSize={800} onBusyChange={imageBusy} onChange={disc => setDraft(current => ({ ...current, disc }))}/>
        <WidgetImagePicker label="右侧小图片" value={draft.sticker ?? ''} square maxSize={400} onBusyChange={imageBusy} onChange={sticker => setDraft(current => ({ ...current, sticker }))}/>
      </>}
      <WidgetImagePicker label="组件背景" value={draft.background} maxSize={1000} onBusyChange={imageBusy} onChange={background => setDraft(current => ({ ...current, background }))}/>
      <label>组件内的文字<textarea aria-label="组件内的文字" rows={3} maxLength={600} value={draft.note} onChange={event => setDraft(current => ({ ...current, note: event.target.value }))}/></label>
      {error && <p className="free-error" role="alert">{error}</p>}
      <button className="free-primary" type="submit" disabled={busy || uploads > 0}>{uploads > 0 ? '图片处理中…' : busy ? '正在保存…' : '保存组件'}</button>
    </form>
  </DesktopOverlay>, host);
}
