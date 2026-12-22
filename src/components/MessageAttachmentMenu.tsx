import { useEffect, useRef, type ElementType } from 'react';
import { createPortal } from 'react-dom';
import { Camera, ImagePlus, Smile, Mic, MapPin, Gift, Wallet, Video, Link, Pencil, RefreshCw, Archive, Search, X } from 'lucide-react';
import './messageAttachmentMenu.css';

interface AttachmentAction { title: string; icon: ElementType; run: () => void; }
const presentation = [
  { icon: Camera, label: '相机', tone: 'camera' },
  { icon: ImagePlus, label: '照片', tone: 'photos' },
  { icon: Smile, label: '贴纸', tone: 'stickers' },
  { icon: Mic, label: '音频', tone: 'audio' },
  { icon: MapPin, label: '位置', tone: 'location' },
  { icon: Gift, label: '红包', tone: 'gift' },
  { icon: Wallet, label: '转账', tone: 'wallet' },
  { icon: Video, label: '视频通话', tone: 'video' },
  { icon: Link, label: '链接', tone: 'link' },
  { icon: Pencil, label: '旁白', tone: 'narration' },
  { icon: RefreshCw, label: '重新生成', tone: 'regenerate' },
  { icon: Archive, label: '聊天存档', tone: 'archive' },
  { icon: Search, label: '反查手机', tone: 'inspection' },
];

export function MessageAttachmentMenu({ actions, onClose }: { actions: AttachmentAction[]; onClose: () => void }) {
  const overlay = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const host = typeof document === 'undefined' ? null : document.querySelector<HTMLElement>('[data-phone-canvas]');
  useEffect(() => {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    overlay.current?.querySelector<HTMLButtonElement>('.im-attachment-action')?.focus({ preventScroll: true });
    const siblings = Array.from(host?.children ?? []).filter((node): node is HTMLElement => node instanceof HTMLElement && node !== overlay.current);
    const previous = siblings.map(node => node.inert);
    siblings.forEach(node => { node.inert = true; });
    return () => siblings.forEach((node, index) => { node.inert = previous[index]; });
  }, [host]);
  if (!host) return null;
  const dismiss = () => {
    onClose();
    requestAnimationFrame(() => { if (trigger.current?.isConnected) trigger.current.focus({ preventScroll: true }); });
  };
  return createPortal(<div className="im-attachment-overlay" ref={overlay} data-no-desktop-swipe
    onPointerDown={event => { if (event.target === event.currentTarget) dismiss(); }}
    onKeyDown={event => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); dismiss(); }
      const buttons = Array.from(overlay.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
      const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
      if (event.key === 'Tab') {
        if (event.shiftKey && index === 0) { event.preventDefault(); buttons.at(-1)?.focus(); }
        else if (!event.shiftKey && index === buttons.length - 1) { event.preventDefault(); buttons[0]?.focus(); }
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault(); buttons[(index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length]?.focus();
      }
    }}>
    <div role="dialog" aria-modal="true" aria-label="聊天功能" className="im-attachment-dialog">
      <div id="imessage-attachment-menu" className="im-attachment-list">
        {presentation.flatMap(({ icon: Icon, label, tone }) => {
          const action = actions.find(item => item.icon === Icon);
          return action ? [<button key={tone} type="button" className="im-attachment-action" onClick={() => { onClose(); action.run(); }}>
            <span className="im-attachment-icon" data-tone={tone} aria-hidden="true">
              {tone === 'camera' ? <span className="im-camera-lens" /> : tone === 'photos'
                ? <svg viewBox="0 0 44 44">{['#fa5167', '#ff8b33', '#ffc83c', '#9cd54c', '#41c7b7', '#4ba4f4', '#8d80e1', '#d36fc8'].map((color, index) => <ellipse key={color} cx="22" cy="12" rx="6.5" ry="10" fill={color} fillOpacity=".85" transform={`rotate(${index * 45} 22 22)`} />)}</svg>
                : <Icon size={25} strokeWidth={2.1} />}
            </span>
            <span>{label}</span>
          </button>] : [];
        })}
      </div>
      <button type="button" className="im-attachment-close" aria-label="关闭聊天功能" onClick={dismiss}><X size={21} /></button>
    </div>
  </div>, host);
}
