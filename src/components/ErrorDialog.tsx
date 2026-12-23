import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import './errorDialog.css';

const ERROR_EVENT = 'muguet:error';
interface MuguetErrorDetail { title?: string; message: string; time: string; }

export const showMuguetError = (message: string, title?: string) => {
  window.dispatchEvent(new CustomEvent<MuguetErrorDetail>(ERROR_EVENT, {
    detail: { title, message, time: new Date().toLocaleString() },
  }));
};

export const useErrorDialog = (error: string | null | undefined, title?: string) => {
  useEffect(() => { if (error) showMuguetError(error, title); }, [error, title]);
};

const ErrorDialog: React.FC<{ error: MuguetErrorDetail; onClose: () => void }> = ({ error, onClose }) => {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const panel = useRef<HTMLDivElement>(null);
  const copyButton = useRef<HTMLButtonElement>(null);
  const report = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const fullText = `【铃兰机报错】\n${error.title ? `${error.title}\n` : ''}${error.message}\n时间：${error.time}\n环境：${navigator.userAgent}`;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const overlay = panel.current?.parentElement;
    const siblings = Array.from(overlay?.parentElement?.children ?? [])
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== overlay);
    const previousInert = siblings.map((element) => element.inert);
    siblings.forEach((element) => { element.inert = true; });
    copyButton.current?.focus({ preventScroll: true });
    return () => {
      siblings.forEach((element, index) => { element.inert = previousInert[index]; });
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  const copy = async () => {
    let succeeded = false;
    try {
      await navigator.clipboard.writeText(fullText);
      succeeded = true;
    } catch {
      const area = document.createElement('textarea');
      area.value = fullText;
      area.readOnly = true;
      area.style.cssText = 'position:fixed;left:0;top:0;opacity:0;font-size:16px;';
      panel.current?.appendChild(area);
      try {
        area.select();
        area.setSelectionRange(0, fullText.length);
        succeeded = document.execCommand('copy');
      } catch { succeeded = false; }
      finally { area.remove(); copyButton.current?.focus({ preventScroll: true }); }
    }
    setCopyState(succeeded ? 'copied' : 'failed');
  };

  useEffect(() => {
    if (copyState === 'failed') { report.current?.focus(); report.current?.select(); }
  }, [copyState]);

  return (
    <div className="muguet-error-overlay">
      <div ref={panel} className="muguet-error-dialog" role="alertdialog" aria-modal="true"
        aria-labelledby={titleId} aria-describedby={descriptionId}
        onKeyDown={(event) => {
          if (event.key === 'Escape') { event.stopPropagation(); onClose(); }
          if (event.key !== 'Tab') return;
          const elements = panel.current?.querySelectorAll<HTMLElement>('button, textarea, [tabindex="0"]');
          if (!elements?.length) return;
          const first = elements[0];
          const last = elements[elements.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }}>
        <header className="muguet-error-header">
          <h2 id={titleId}>{error.title || '报错'}</h2>
          <button type="button" className="muguet-error-close" onClick={onClose} aria-label="关闭报错弹窗"><X size={17} /></button>
        </header>
        <div className="muguet-error-body">
          <textarea ref={report} id={descriptionId} aria-label="报错内容" readOnly
            value={copyState === 'failed' ? fullText : error.message}
            rows={Math.min(8, Math.max(3, error.message.split('\n').reduce((lines, line) => lines + Math.max(1, Math.ceil(line.length / 23)), 0)))} />
        </div>
        <footer className="muguet-error-footer">
            <button ref={copyButton} type="button" className="muguet-error-copy" onClick={() => void copy()} aria-live="polite">
              {copyState === 'copied' ? <Check size={16} /> : <Copy size={16} />}
              {copyState === 'copied' ? '已复制' : copyState === 'failed' ? '复制失败，请长按内容复制' : '复制报错'}
            </button>
        </footer>
      </div>
    </div>
  );
};

export const ErrorDialogHost: React.FC = () => {
  const [active, setActive] = useState<{ error: MuguetErrorDetail; id: number } | null>(null);
  const nextId = useRef(0);
  useEffect(() => {
    const handler = (event: Event) => {
      setActive({ error: (event as CustomEvent<MuguetErrorDetail>).detail, id: ++nextId.current });
    };
    window.addEventListener(ERROR_EVENT, handler);
    return () => window.removeEventListener(ERROR_EVENT, handler);
  }, []);
  return active ? <ErrorDialog key={active.id} error={active.error} onClose={() => setActive(null)} /> : null;
};
