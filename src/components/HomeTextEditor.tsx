import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export function HomeTextEditor({ title, value, multiline = true, maxLength = 600, required = false, onSave, onClose }: {
  title: string; value: string; multiline?: boolean; maxLength?: number; required?: boolean;
  onSave: (value: string) => boolean | Promise<boolean>; onClose: () => void;
}) {
  const [draft, setDraft] = useState(value);
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const field = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const dialog = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const previous = document.activeElement;
    field.current?.focus();
    field.current?.select();
    return () => { if (previous instanceof HTMLElement && previous.isConnected) previous.focus(); };
  }, []);
  const host = typeof document === 'undefined' ? null : document.querySelector('[data-phone-safe-surface]');
  if (!host) return null;
  return createPortal(<div className="home-text-editor-overlay" data-no-desktop-swipe onPointerDown={event => { if (!busy && event.target === event.currentTarget) onClose(); }}>
    <form className="home-text-editor" ref={dialog} role="dialog" aria-modal="true" aria-label={title} onKeyDown={event => {
      if (event.key === 'Escape') { event.stopPropagation(); if (!busy) onClose(); }
      if (event.key === 'Tab') {
        const controls = [...(dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled),input,textarea') ?? [])];
        const first = controls[0], last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }} onSubmit={async event => {
      event.preventDefault(); if (busy) return;
      const next = draft.trim();
      if (required && !next) { setError('请输入名字。'); field.current?.focus(); return; }
      setBusy(true); setError('');
      try {
        if (await onSave(next)) onClose();
        else setError('保存失败，请重试。');
      } catch (cause) { setError(cause instanceof Error ? cause.message : '保存失败，请重试。'); }
      finally { setBusy(false); }
    }}>
      <header><h2>{title}</h2><button type="button" disabled={busy} aria-label="关闭文字编辑" onClick={onClose}><X size={18}/></button></header>
      {multiline ? <textarea ref={node => { field.current = node; }} aria-label={title} rows={4} maxLength={maxLength} value={draft} onChange={event => setDraft(event.target.value)} placeholder="输入文本"/>
        : <input ref={node => { field.current = node; }} aria-label={title} maxLength={maxLength} value={draft} onChange={event => setDraft(event.target.value)} placeholder="输入名字"/>}
      {error && <p role="alert">{error}</p>}
      <div className="home-text-editor-actions"><button type="button" disabled={busy} onClick={onClose}>取消</button><button type="submit" disabled={busy}>{busy ? '保存中…' : '保存'}</button></div>
    </form>
  </div>, host);
}
