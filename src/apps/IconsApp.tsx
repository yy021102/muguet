import { useEffect, useRef, useState } from 'react';
import { Check, ImagePlus, RotateCcw, X } from 'lucide-react';
import type { AppId, BeautySettings, IconGlassAppearance } from '../types';
import { ALL_APPS } from '../data/mockData';
import { IosHeader as AppHeader } from '../components/IosNavigation';
import { AppGlyph } from '../components/AppGlyph';
import { compressImageFile } from '../utils/imageFile';
import { cropAppIcon, DEFAULT_ICON_GLASS } from '../utils/iconGlass';
import './icons.css';

export function IconsApp({ settings, onSave, onBack }: { settings: BeautySettings; onSave: (settings: BeautySettings) => boolean; onBack: () => void }) {
  const glass = settings.iconGlass || DEFAULT_ICON_GLASS;
  const [selected, setSelected] = useState<AppId | null>(null);
  const [image, setImage] = useState('');
  const [zoom, setZoom] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const picker = useRef<HTMLInputElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const app = ALL_APPS.find(a => a.id === selected);
  const save = (next: BeautySettings) => {
    const success = onSave(next);
    setError(success ? '' : '保存失败，请检查本地存储空间后重试。');
    return success;
  };
  const updateGlass = (patch: Partial<IconGlassAppearance>) => save({ ...settings, iconGlass: { ...glass, ...patch } });
  useEffect(() => {
    if (!selected) return;
    const previous = document.activeElement as HTMLElement | null;
    sheet.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) setSelected(null);
      if (event.key !== 'Tab') return;
      const controls = [...(sheet.current?.querySelectorAll<HTMLElement>('button:not(:disabled),input:not([type="file"])') || [])];
      const first = controls[0], last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); previous?.focus(); };
  }, [selected, busy]);
  const choose = (id: AppId) => { setImage(settings.appIcons[id] || ''); setZoom(1); setError(''); setSelected(id); };
  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true); setError('');
    try { setImage(await compressImageFile(file, { preserveTransparency: true, maxDimension: 1024, maxBytes: 300 * 1024 })); setZoom(1); }
    catch (cause) { setError(cause instanceof Error ? cause.message : '图片处理失败。'); }
    finally { setBusy(false); }
  };
  const apply = async () => {
    if (!selected) return;
    setBusy(true); setError('');
    try {
      const appIcons = { ...settings.appIcons };
      if (image) appIcons[selected] = settings.transparentAppIcons || image === settings.appIcons[selected] && zoom === 1 ? image : await cropAppIcon(image, zoom);
      else delete appIcons[selected];
      if (save({ ...settings, appIcons })) setSelected(null);
    } catch (cause) { setError(cause instanceof Error ? cause.message : '图标保存失败。'); }
    finally { setBusy(false); }
  };

  return <div className="icons-app">
    <AppHeader title="图标" onBack={onBack}/>
    <div className="icons-scroll">
      <section className="icons-material glass-card" aria-label="液态玻璃外观">
        <div className="icons-live-preview" aria-label="图标实时预览">{ALL_APPS.slice(0, 4).map(a => <span className="icons-sample" key={a.id}><span className="liquid-icon"><AppGlyph name={a.iconName}/></span><small>{a.name}</small></span>)}</div>
        <div className="icons-color-row"><label htmlFor="glyph-color">图案颜色</label><div className="icons-swatches">{['#ffffff', '#536b60', '#c69cab', '#a49ac7', '#8eafca'].map(color => <button type="button" key={color} aria-label={`图案颜色 ${color}`} aria-pressed={(glass.glyphColor || DEFAULT_ICON_GLASS.glyphColor) === color} onClick={() => updateGlass({ glyphColor: color })} style={{ backgroundColor: color }}>{(glass.glyphColor || DEFAULT_ICON_GLASS.glyphColor) === color && <Check size={13} style={{ color: color === '#ffffff' ? '#536b60' : '#ffffff' }}/>}</button>)}</div><input id="glyph-color" aria-label="自定义图案颜色" type="color" value={glass.glyphColor || DEFAULT_ICON_GLASS.glyphColor} onChange={e => updateGlass({ glyphColor: e.target.value })}/></div>
        <div className="icons-color-row"><label htmlFor="glass-color">玻璃底色</label><div className="icons-swatches">{['#9fb9ac', '#a1c8da', '#b8a8d1', '#d4b0a4', '#858c91'].map(color => <button type="button" key={color} aria-label={`颜色 ${color}`} aria-pressed={glass.color === color} onClick={() => updateGlass({ color })} style={{ backgroundColor: color }}>{glass.color === color && <Check size={13}/>}</button>)}</div><input id="glass-color" aria-label="自定义玻璃颜色" type="color" value={glass.color} onChange={e => updateGlass({ color: e.target.value })}/></div>
        <label className="icons-slider">染色<output>{glass.tint}%</output><input type="range" aria-label="染色强度" min={0} max={100} value={glass.tint} style={{ background: `linear-gradient(to right,#789b88 ${glass.tint}%,#b7c7bd ${glass.tint}%)` }} onChange={e => updateGlass({ tint: Number(e.target.value) })}/></label>
        <label className="icons-slider">透度<output>{100 - glass.opacity}%</output><input type="range" aria-label="玻璃透度" min={0} max={100} value={100 - glass.opacity} style={{ background: `linear-gradient(to right,#789b88 ${100 - glass.opacity}%,#b7c7bd ${100 - glass.opacity}%)` }} onChange={e => updateGlass({ opacity: 100 - Number(e.target.value) })}/></label>
        <button type="button" className="icons-reset" onClick={() => save({ ...settings, iconGlass: DEFAULT_ICON_GLASS })}><RotateCcw size={12}/>恢复默认</button>
      </section>
      <label className="icons-transparent glass-card"><span>保留图片透明背景</span><input type="checkbox" role="switch" aria-label="保留图片透明背景" checked={settings.transparentAppIcons || false} onChange={e => save({ ...settings, transparentAppIcons: e.target.checked })}/></label>
      <div className="icons-grid" aria-label="选择要更换的图标">{ALL_APPS.map(a => <button type="button" className="icons-card" key={a.id} aria-label={`更换${a.name}图标`} onClick={() => choose(a.id)}><span className={`liquid-icon${settings.appIcons[a.id] ? ' home-custom-icon' : ''}`}>{settings.appIcons[a.id] ? <img src={settings.appIcons[a.id]} alt=""/> : <AppGlyph name={a.iconName}/>}</span><span>{a.name}</span></button>)}</div>
      {!selected && error && <p role="alert" className="icons-error">{error}</p>}
    </div>
    {app && <div className="icons-sheet-shade" onClick={() => { if (!busy) setSelected(null); }}>
      <section ref={sheet} role="dialog" aria-modal="true" aria-label={`更换${app.name}图标`} className="icons-sheet" onClick={e => e.stopPropagation()}>
        <div className="icons-sheet-handle" aria-hidden="true"/>
        <header><h2>{app.name}</h2><button type="button" aria-label="关闭图标预览" disabled={busy} onClick={() => setSelected(null)}><X size={19}/></button></header>
        <div className="icons-upload-preview"><span className={`liquid-icon${image ? settings.transparentAppIcons ? ' home-custom-icon' : ' has-image' : ''}`}>{image ? <img src={image} alt="图标预览" style={{ objectFit: settings.transparentAppIcons ? 'contain' : 'cover', transform: `scale(${settings.transparentAppIcons ? 1 : zoom})` }}/> : <AppGlyph name={app.iconName}/>}</span></div>
        {image && !settings.transparentAppIcons && <label className="icons-slider">缩放<input aria-label="图标缩放" type="range" min={1} max={2.5} step={.05} value={zoom} onChange={e => setZoom(Number(e.target.value))}/></label>}
        <input hidden ref={picker} type="file" aria-label="选择图标图片" accept="image/*" disabled={busy} onChange={e => { void upload(e.target.files?.[0]); e.currentTarget.value = ''; }}/>
        <button type="button" className="icons-pick" disabled={busy} onClick={() => picker.current?.click()}><ImagePlus size={19}/>{busy ? '处理中…' : '从相册选择'}</button>
        <div className="icons-sheet-actions"><button type="button" disabled={busy} onClick={() => { setImage(''); setZoom(1); }}>还原默认</button><button type="button" className="icons-apply" disabled={busy} onClick={() => void apply()}>应用</button></div>
        {error && <p className="icons-error" role="alert">{error}</p>}
      </section>
    </div>}
  </div>;
}
