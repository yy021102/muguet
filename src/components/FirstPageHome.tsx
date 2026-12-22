import { useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { Flower2 } from 'lucide-react';
import type { AppIconOverrides, AppId, AppMetadata, UserProfile, WidgetAppearance } from '../types';
import { useWidgetAppearance, WIDGET_APPEARANCE_EVENT } from '../utils/widgetAppearance';
import { frameGradient } from '../utils/avatarFrame';
import { HomeTextEditor } from './HomeTextEditor';
import { setStorageItemsAtomically } from '../utils/dbStorage';
import { compressImageFile, compressWallpaper } from '../utils/imageFile';

export const FIRST_PAGE_TEXT_KEYS = ['muguet:home-text:left', 'muguet:home-text:right'] as const;
const textDefaults: WidgetAppearance[] = [
  { background: '', disc: '', note: '输入文本' },
  { background: '', disc: '', note: '输入文本' },
];

function FirstPageText({ index }: { index: 0 | 1 }) {
  const [editing, setEditing] = useState(false);
  const { appearance } = useWidgetAppearance(FIRST_PAGE_TEXT_KEYS[index], textDefaults[index]);
  return <>
    <button type="button" className="first-page-text-card liquid-widget-surface" data-desktop-widget data-liquid-widget aria-label={`编辑文本组件${index + 1}`}
      onClick={() => setEditing(true)}
      style={appearance.background ? { backgroundImage: `linear-gradient(#ffffff50,#ffffff36),url(${JSON.stringify(appearance.background)})` } : undefined}>
      <span>{appearance.note || '输入文本'}</span>
    </button>
    {editing && <HomeTextEditor title="编辑文本" value={appearance.note === '输入文本' ? '' : appearance.note} onClose={() => setEditing(false)} onSave={async note => {
      await setStorageItemsAtomically({ [FIRST_PAGE_TEXT_KEYS[index]]: { ...appearance, note } });
      window.dispatchEvent(new CustomEvent(WIDGET_APPEARANCE_EVENT, { detail: { key: FIRST_PAGE_TEXT_KEYS[index] } }));
      return true;
    }}/>}
  </>;
}

export function FirstPageHome({ profile, apps, appIcons, renderIcon, onOpenApp, onSaveProfile }: {
  profile: UserProfile; apps: AppMetadata[]; appIcons: AppIconOverrides;
  renderIcon: (name: string, className?: string) => ReactNode;
  onOpenApp: (id: AppId) => void; onSaveProfile: (profile: UserProfile) => boolean;
}) {
  const latestProfile = useRef(profile);
  latestProfile.current = profile;
  const avatarPicker = useRef<HTMLInputElement>(null), coverPicker = useRef<HTMLInputElement>(null);
  const [textEditing, setTextEditing] = useState<'name' | 'signature' | null>(null);
  const [imageBusy, setImageBusy] = useState(false), [imageError, setImageError] = useState('');
  const upload = async (field: 'avatarUrl' | 'coverImageUrl', file?: File) => {
    if (!file || imageBusy) return;
    setImageBusy(true); setImageError('');
    try {
      const url = await (field === 'coverImageUrl' ? compressWallpaper(file) : compressImageFile(file));
      if (!onSaveProfile({ ...latestProfile.current, [field]: url })) setImageError('图片保存失败，请重试。');
    } catch (cause) { setImageError(cause instanceof Error ? cause.message : '图片处理失败，请重试。'); }
    finally { setImageBusy(false); }
  };
  const app = (id: AppId) => {
    const item = apps.find(item => item.id === id);
    if (!item) return null;
    return <button type="button" className="first-page-app toy-app" aria-label={item.name} onClick={() => onOpenApp(item.id)}>
      <span className={`toy-key${appIcons[item.id] ? ' home-custom-icon' : ''}`}>
        {appIcons[item.id] ? <img src={appIcons[item.id]} alt=""/> : renderIcon(item.iconName, 'toy-app-glyph')}
      </span><span className="first-page-app-name toy-app-name">{item.name}</span>
    </button>;
  };
  const cover: CSSProperties | undefined = profile.coverImageUrl ? {
    backgroundImage: `url(${JSON.stringify(profile.coverImageUrl)})`,
  } : undefined;
  return <main className="home-desktop first-page-home" aria-label="铃兰机第一页桌面">
    <div className="first-page-content">
      <section className="first-profile-card" data-desktop-widget data-liquid-widget aria-label="资料卡">
        <button type="button" className="first-profile-cover" style={cover} aria-label="更换资料卡背景" disabled={imageBusy} onClick={() => coverPicker.current?.click()}/>
        <span className="first-profile-glass liquid-widget-surface" aria-hidden="true"/>
        <button type="button" className="first-profile-avatar" aria-label="更换头像" disabled={imageBusy} onClick={() => avatarPicker.current?.click()} style={profile.avatarFrame?.enabled ? { background: frameGradient(profile.avatarFrame), padding: profile.avatarFrame.width } : undefined}>
          <span>{profile.avatarUrl ? <img src={profile.avatarUrl} alt="用户头像" draggable={false}/> : <Flower2 size={38} strokeWidth={1.1}/>}</span>
        </button>
        <span className="first-profile-details">
          <button type="button" className="first-profile-name" aria-label="编辑名字" onClick={() => setTextEditing('name')}>{profile.name}</button>
          <button type="button" className="first-profile-note" aria-label="编辑个性签名" onClick={() => setTextEditing('signature')}>{profile.signature || '个性签名'}</button>
        </span>
        <input ref={avatarPicker} hidden type="file" accept="image/*" aria-label="选择头像图片" onChange={event => { const file = event.target.files?.[0]; event.currentTarget.value = ''; void upload('avatarUrl', file); }}/>
        <input ref={coverPicker} hidden type="file" accept="image/*" aria-label="选择资料卡背景图片" onChange={event => { const file = event.target.files?.[0]; event.currentTarget.value = ''; void upload('coverImageUrl', file); }}/>
        {(imageBusy || imageError) && <span className="first-profile-image-status" role={imageError ? 'alert' : 'status'}>{imageError || '正在更新图片…'}</span>}
      </section>
      <section className="first-page-grid" aria-label="文本组件与常用应用">
        <FirstPageText index={0}/>{app('wechat')}{app('offline_mode')}
        {app('roles')}{app('persona')}<FirstPageText index={1}/>
      </section>
    </div>
    {textEditing && <HomeTextEditor key={textEditing} title={textEditing === 'name' ? '编辑名字' : '编辑个性签名'}
      value={textEditing === 'signature' && profile.signature === '个性签名' ? '' : profile[textEditing]}
      multiline={textEditing === 'signature'} maxLength={textEditing === 'name' ? 40 : 800} required={textEditing === 'name'}
      onClose={() => setTextEditing(null)} onSave={value => onSaveProfile({ ...latestProfile.current, [textEditing]: value })}/>}
  </main>;
}
