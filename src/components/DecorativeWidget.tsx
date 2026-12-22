import { useEffect, useState, type CSSProperties } from 'react';
import { Heart } from 'lucide-react';
import type { DesktopWidgetSettings } from '../utils/freeDesktop';

function LilyDrawing({ variant = 0 }: { variant?: number }) {
  return <svg className="decor-lily" viewBox="0 0 160 120" fill="none" aria-hidden="true">
    <ellipse cx="80" cy="104" rx="38" ry="5" fill="currentColor" opacity=".07"/>
    <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M78 105C80 83 79 55 90 22M78 103C59 95 48 73 53 51C69 62 76 83 78 103Z" fill="currentColor" fillOpacity=".09"/>
      <path d="M79 103C96 93 111 71 106 49C88 63 81 85 79 103Z" fill="currentColor" fillOpacity=".07"/>
      <path d="M86 34C105 31 113 38 111 48M83 48C69 42 62 48 62 58M81 65C96 60 103 66 103 76"/>
      <path d="M104 46C102 51 103 56 98 58Q104 63 108 59Q112 63 118 57C113 56 113 50 111 46Z" fill="white" fillOpacity=".7"/>
      <path d="M58 56C55 60 58 67 52 69Q59 74 63 70Q67 73 72 67C66 65 68 59 65 56Z" fill="white" fillOpacity=".7"/>
      <path d="M98 74C96 79 99 83 94 86Q100 90 104 87Q108 91 113 84C108 82 109 77 106 74Z" fill="white" fillOpacity=".7"/>
      <path d={variant % 2 ? 'M31 37h10m-5-5v10M123 90h8m-4-4v8' : 'M34 83h9m-4.5-4.5v9M120 28h10m-5-5v10'} opacity=".5"/>
    </g>
    <circle cx="40" cy="54" r="1.5" fill="currentColor" opacity=".3"/><circle cx="122" cy="68" r="1" fill="currentColor" opacity=".4"/>
  </svg>;
}

function Ribbon() {
  return <svg className="decor-ribbon" viewBox="0 0 90 48" aria-hidden="true">
    <path d="M43 22C28 6 8 3 12 18C14 30 32 29 43 25L28 43L39 40L44 27L50 42L61 43L48 25C65 31 81 26 79 14C77 4 60 10 47 22Z" fill="currentColor" stroke="white" strokeOpacity=".65" strokeWidth="1"/>
    <path d="M40 20Q45 17 50 21L49 28Q45 30 41 27Z" fill="currentColor" stroke="white" strokeOpacity=".6"/>
  </svg>;
}

function DecorPhoto({ settings, index = 0, round = false }: { settings: DesktopWidgetSettings; index?: number; round?: boolean }) {
  const source = settings.images[index];
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [source]);
  return <span className={`decor-photo${round ? ' is-round' : ''}`}>
    {source && !failed ? <img src={source} alt={`装饰照片 ${index + 1}`} draggable={false} referrerPolicy="no-referrer" onError={() => setFailed(true)}
      style={{ objectFit: settings.imageFit ?? 'cover', objectPosition: `50% ${settings.imagePosition ?? 50}%` }}/>
      : <span className={`decor-photo-art decor-art-${index % 3}`}><LilyDrawing variant={index}/>{failed && <small>图片暂时无法显示</small>}</span>}
  </span>;
}

/** Purely decorative: all words and images come from this card's own editable settings. */
export function DecorativeWidget({ settings }: { settings: DesktopWidgetSettings }) {
  const { template, title, text } = settings;
  const style = { '--decor-paper': settings.background, '--decor-ink': settings.color,
    '--decor-font': `calc(${settings.fontSize}px * var(--font-scale,1))`, borderRadius: settings.radius,
    ...(settings.backgroundImage ? { backgroundImage: `linear-gradient(#ffffff50,#ffffff25),url(${JSON.stringify(settings.backgroundImage)})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}),
  } as CSSProperties;
  return <div className={`decoration-surface liquid-widget-surface decor-${template}`} data-liquid-widget style={style}>
    {template === 'lace' && <>
      <span className="decor-lace-frame"><DecorPhoto settings={settings}/></span><Ribbon/>
    </>}
    {template === 'triptych' && <>
      <span className="decor-filmstrip">{[0, 1, 2].map(index => <span className="decor-film-frame" key={index}><DecorPhoto settings={settings} index={index}/></span>)}</span>
    </>}
    {template === 'petal' && <>
      <svg className="decor-petal-shape" viewBox="0 0 200 180" aria-hidden="true"><path d="M100 18C125-5 160 8 158 40C193 38 204 75 177 96C202 125 179 158 151 149C139 183 104 185 87 159C58 181 25 161 33 133C0 125 2 88 30 74C9 43 40 14 66 29C72 10 88 9 100 18Z"/></svg>
      <span className="decor-note-copy"><strong title={title}>{title}</strong><span title={text}>{text}</span></span>
      {settings.images[0] && <span className="decor-note-photo"><DecorPhoto settings={settings} round/></span>}
      <span className="decor-twinkle" aria-hidden="true">✧</span>
    </>}
    {template === 'locket' && <>
      <span className="decor-locket-pair"><DecorPhoto settings={settings} round/><span className="decor-locket-heart"><Heart size={14}/></span><DecorPhoto settings={settings} index={1} round/></span>
      <span className="decor-locket-string" aria-hidden="true">· ˚ ୨୧ ˚ ·</span>
    </>}
  </div>;
}
