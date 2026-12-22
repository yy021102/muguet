import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import { DESKTOP_WIDGET_TEMPLATES, isDecorativeTemplate, newDesktopTemplate, type DesktopWidgetItem } from '../utils/freeDesktop';
import { DESKTOP_DECORATIONS_KEY, decorationRows, decorationSpan, readDesktopDecorations, updatePageDecorations } from '../utils/desktopDecorations';
import { setStorageItemsAtomically } from '../utils/dbStorage';
import { DecorativeWidget } from './DecorativeWidget';
import { DesktopOverlay, DesktopWidgetEditor } from './DesktopWidgetEditor';
import { useWidgetLongPress } from '../utils/useWidgetLongPress';

function DecorationTile({ item, onEdit }: { item: DesktopWidgetItem; onEdit: () => void }) {
  const hold = useWidgetLongPress(onEdit);
  return <div className="desktop-decoration-tile" style={{ gridColumn: `span ${decorationSpan(item)}` }}>
    <button type="button" className="decor-open" {...hold} aria-label={`长按编辑${item.settings.title || '装饰组件'}`}
      onClick={event => { if (event.detail === 0) onEdit(); }}>
      <span className="decor-preview-content" style={{ opacity: (item.settings.opacity ?? 100) / 100 }}><DecorativeWidget settings={item.settings}/></span>
    </button>
  </div>;
}

export function DesktopDecorations({ page }: { page: number }) {
  const [items, setItems] = useState(() => readDesktopDecorations().pages[page]);
  const [editing, setEditing] = useState<DesktopWidgetItem | null>(null);
  const [library, setLibrary] = useState(false), [error, setError] = useState(''), [saving, setSaving] = useState(false);
  const busy = useRef(false);
  const blankHold = useWidgetLongPress(() => { setError(''); setLibrary(true); }, { ignoreSelector: '.decor-open' });
  const saveItems = async (nextItems: DesktopWidgetItem[]) => {
    if (busy.current) throw new Error('正在保存，请稍等。');
    busy.current = true; setSaving(true); setError('');
    try {
      const next = updatePageDecorations(readDesktopDecorations(), page, nextItems);
      await setStorageItemsAtomically({ [DESKTOP_DECORATIONS_KEY]: next });
      setItems(nextItems); return true;
    } finally { busy.current = false; setSaving(false); }
  };
  const manage = async (nextItems: DesktopWidgetItem[]) => {
    try { await saveItems(nextItems); }
    catch (cause) { setError(cause instanceof Error ? cause.message : '保存失败，请重试。'); }
  };
  const reorder = (index: number, step: number) => {
    const next = [...items]; [next[index], next[index + step]] = [next[index + step], next[index]];
    void manage(next);
  };
  const overlay = typeof document === 'undefined' ? null : document.querySelector?.('[data-phone-safe-surface]') ?? null;
  return <section className="desktop-decoration-collection" {...blankHold} data-rows={Math.max(1, decorationRows(items))} aria-label={`第${page + 1}页美化装饰`}>
    <div className="desktop-decoration-grid" style={{ gridTemplateRows: `repeat(${Math.max(1, decorationRows(items))},minmax(0,1fr))` }}>
      {items.map(item => <DecorationTile key={item.id} item={item} onEdit={() => { setError(''); setEditing(item); }}/>) }
      {!items.length && <button className="decor-add-empty" type="button" aria-label="长按添加美化装饰" onClick={event => { if (event.detail === 0) setLibrary(true); }}/>}
    </div>
    {overlay && library && createPortal(<DesktopOverlay title={`第 ${page + 1} 页 · 装饰收藏夹`} onClose={() => setLibrary(false)}>
      <p className="free-help">长按桌面上的装饰就能换图、改字。每页最多排两行，应用和底栏始终保留在一屏里。</p>
      {!!items.length && <div className="decor-manager-list">{items.map((item, index) => <div key={item.id}><span>{item.settings.title || '未命名装饰'}</span>
        <button type="button" disabled={saving || index === 0} aria-label={`上移装饰${index + 1}`} onClick={() => reorder(index, -1)}><ArrowUp size={14}/></button>
        <button type="button" disabled={saving || index === items.length - 1} aria-label={`下移装饰${index + 1}`} onClick={() => reorder(index, 1)}><ArrowDown size={14}/></button>
        <button type="button" disabled={saving} aria-label={`移除装饰${index + 1}`} onClick={() => void manage(items.filter(current => current.id !== item.id))}><Trash2 size={14}/></button>
      </div>)}</div>}
      <div className="decor-template-library">{DESKTOP_WIDGET_TEMPLATES.filter(template => isDecorativeTemplate(template.id)).map(template => {
        const candidate = newDesktopTemplate(template.id, 'decoration:preview');
        const full = decorationRows([...items, candidate]) > 2;
        return <button type="button" key={template.id} disabled={saving || full} onClick={() => {
          setEditing(newDesktopTemplate(template.id, `decoration:${crypto.randomUUID()}`)); setLibrary(false);
        }}><span className="decor-template-preview"><DecorativeWidget settings={candidate.settings}/></span><strong>{template.name}</strong><small>{full ? '本页空间不足，先移除一个装饰' : template.description}</small></button>;
      })}</div>
      {error && <p role="alert" className="free-error">{error}</p>}
    </DesktopOverlay>, overlay)}
    {overlay && editing && createPortal(<DesktopWidgetEditor key={editing.id} widget={editing} characters={[]} decorationOnly onClose={() => setEditing(null)} onManage={() => { setEditing(null); setLibrary(true); }}
      onSave={async item => {
        const exists = items.some(current => current.id === item.id);
        return saveItems(exists ? items.map(current => current.id === item.id ? item : current) : [...items, item]);
      }}/>, overlay)}
  </section>;
}
