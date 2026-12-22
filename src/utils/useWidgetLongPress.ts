import { useEffect, useRef, type PointerEvent, type MouseEvent, type KeyboardEvent } from 'react';

export const WIDGET_LONG_PRESS_EVENT = 'muguet:widget-long-press';

/** A hold edits; moving cancels the hold so a swipe never opens an editor. */
export function useWidgetLongPress(onEdit: () => void, options: { disabled?: boolean; ignoreSelector?: string } = {}) {
  const callback = useRef(onEdit); callback.current = onEdit;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const origin = useRef<{ id: number; x: number; y: number } | null>(null);
  const held = useRef(false);
  const cancel = () => { if (timer.current !== null) clearTimeout(timer.current); timer.current = null; origin.current = null; };
  const ignored = (target: EventTarget) => target instanceof Element &&
    (!!target.closest('input,textarea,select,[role="slider"],[role="dialog"],[role="alertdialog"]') || !!options.ignoreSelector && !!target.closest(options.ignoreSelector));
  const edit = () => {
    cancel(); held.current = true;
    window.dispatchEvent(new Event(WIDGET_LONG_PRESS_EVENT));
    callback.current();
  };
  useEffect(() => {
    window.addEventListener('blur', cancel);
    return () => { cancel(); window.removeEventListener('blur', cancel); };
  }, []);
  return {
    onPointerDownCapture: (event: PointerEvent<HTMLElement>) => {
      cancel(); held.current = false;
      if (options.disabled || !event.isPrimary || event.button !== 0 || ignored(event.target)) return;
      origin.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      timer.current = setTimeout(edit, 500);
    },
    onPointerMoveCapture: (event: PointerEvent<HTMLElement>) => {
      const start = origin.current;
      if (start && (start.id !== event.pointerId || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8)) cancel();
    },
    onPointerUpCapture: () => cancel(),
    onPointerCancelCapture: () => cancel(),
    onLostPointerCapture: () => cancel(),
    onClickCapture: (event: MouseEvent<HTMLElement>) => {
      if (held.current && event.detail !== 0) { event.preventDefault(); event.stopPropagation(); }
      held.current = false;
    },
    onContextMenu: (event: MouseEvent<HTMLElement>) => {
      if (options.disabled || ignored(event.target)) return;
      event.preventDefault(); if (!held.current) edit();
    },
    onKeyDownCapture: (event: KeyboardEvent<HTMLElement>) => {
      if (!options.disabled && !ignored(event.target) && (event.key === 'F2' || event.shiftKey && event.key === 'F10')) { event.preventDefault(); event.stopPropagation(); edit(); }
    },
  };
}
