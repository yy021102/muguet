import { useEffect, useRef } from 'react';

// Neutral in the middle, displaced at the perimeter: a lens rather than rippled water.
const lensMap = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><defs><linearGradient id="x"><stop stop-color="#ff0000"/><stop offset=".22" stop-color="#800000"/><stop offset=".78" stop-color="#800000"/><stop offset="1" stop-color="#000000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#00ff00"/><stop offset=".22" stop-color="#008000"/><stop offset=".78" stop-color="#008000"/><stop offset="1" stop-color="#000000"/></linearGradient></defs><rect width="256" height="256" fill="url(#x)"/><rect width="256" height="256" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`)}`;

const widgetLensMap = lensMap.replaceAll('.22', '.07').replaceAll('.78', '.93');

export function LiquidGlassLighting() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const surface = ref.current?.parentElement;
    if (!surface) return;
    // SVG backdrop filters currently render reliably in Blink. Other engines use CSS optics.
    if (/Chrome|Chromium|Edg\//.test(navigator.userAgent) && !/OPR|CriOS/.test(navigator.userAgent)) {
      surface.dataset.glassRefraction = '';
    }
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let activeWidget: HTMLElement | null = null;
    const clearWidget = () => {
      activeWidget?.style.removeProperty('--widget-light-x');
      activeWidget?.style.removeProperty('--widget-light-y');
      activeWidget = null;
    };
    const move = (event: PointerEvent) => {
      if (surface.dataset.wallpaperScene !== 'home' || reducedMotion.matches || frame) return;
      const { clientX, clientY, target } = event;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = surface.getBoundingClientRect();
        surface.style.setProperty('--glass-light-x', `${Math.max(0, Math.min(100, (clientX - bounds.left) / bounds.width * 100))}%`);
        surface.style.setProperty('--glass-light-y', `${Math.max(0, Math.min(100, (clientY - bounds.top) / bounds.height * 100))}%`);
        const owner = target instanceof Element ? target.closest<HTMLElement>('[data-liquid-widget]') : null;
        const widget = owner?.querySelector<HTMLElement>('.first-profile-glass') ?? owner;
        if (activeWidget !== widget) clearWidget();
        activeWidget = widget;
        if (widget) {
          const area = widget.getBoundingClientRect();
          if (area.width && area.height) {
            widget.style.setProperty('--widget-light-x', `${Math.max(0, Math.min(100, (clientX - area.left) / area.width * 100))}%`);
            widget.style.setProperty('--widget-light-y', `${Math.max(0, Math.min(100, (clientY - area.top) / area.height * 100))}%`);
          }
        }
      });
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      clearWidget();
      surface.style.removeProperty('--glass-light-x');
      surface.style.removeProperty('--glass-light-y');
    };
    surface.addEventListener('pointermove', move, { passive: true });
    surface.addEventListener('pointerdown', move, { passive: true });
    surface.addEventListener('pointerleave', reset);
    surface.addEventListener('pointercancel', reset);
    surface.addEventListener('pointerup', reset);
    return () => {
      reset();
      delete surface.dataset.glassRefraction;
      surface.removeEventListener('pointermove', move);
      surface.removeEventListener('pointerdown', move);
      surface.removeEventListener('pointerleave', reset);
      surface.removeEventListener('pointercancel', reset);
      surface.removeEventListener('pointerup', reset);
    };
  }, []);

  return <svg ref={ref} width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute', pointerEvents: 'none' }}>
    <defs>
      <filter id="muguet-liquid-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={lensMap} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="lens"/>
        <feDisplacementMap in="SourceGraphic" in2="lens" scale="12" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="muguet-widget-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={widgetLensMap} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="lens"/>
        <feDisplacementMap in="SourceGraphic" in2="lens" scale="20" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
  </svg>;
}
