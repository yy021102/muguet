import { useState, type ReactNode, type CSSProperties } from 'react';
import { Flower2 } from 'lucide-react';
import type { AppIconOverrides, AppId, AppMetadata, UserProfile, WidgetAppearance } from '../types';
import { useWidgetLongPress } from '../utils/useWidgetLongPress';
import { useWidgetAppearance } from '../utils/widgetAppearance';
import { frameGradient } from '../utils/avatarFrame';
import { WidgetAppearanceEditor } from './WidgetAppearanceEditor';

export const FIRST_PAGE_TEXT_KEYS = ['muguet:home-text:left', 'muguet:home-text:right'] as const;
const textDefaults: WidgetAppearance[] = [
  { background: '', disc: '', note: '把日子过成\n自己喜欢的样子。' },
  { background: '', disc: '', note: '慢慢来。\n今天也会有好事发生。' },
];

function FirstPageText({ index }: { index: 0 | 1 }) {
  const [editing, setEditing] = useState(false);
  const { appearance } = useWidgetAppearance(FIRST_PAGE_TEXT_KEYS[index], textDefaults[index]);
  const hold = useWidgetLongPress(() => setEditing(true));
  return <>
    <button type="button" className="first-page-text-card" data-desktop-widget {...hold} aria-label={`长按编辑文本组件${index + 1}`}
      onClick={event => { if (event.detail === 0) setEditing(true); }}
      style={appearance.background ? { backgroundImage: `linear-gradient(#ffffff50,#ffffff36),url(${JSON.stringify(appearance.background)})` } : undefined}>
      <span>{appearance.note}</span>
    </button>
    {editing && <WidgetAppearanceEditor storageKey={FIRST_PAGE_TEXT_KEYS[index]} title="编辑文本组件" fallback={textDefaults[index]} onClose={() => setEditing(false)}/>}
  </>;
}

export function FirstPageHome({ profile, apps, appIcons, renderIcon, onOpenApp, onProfile }: {
  profile: UserProfile; apps: AppMetadata[]; appIcons: AppIconOverrides;
  renderIcon: (name: string, className?: string) => ReactNode;
  onOpenApp: (id: AppId) => void; onProfile: () => void;
}) {
  const hold = useWidgetLongPress(onProfile);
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
      <button type="button" className="first-profile-card" data-desktop-widget {...hold}
        aria-label="长按编辑资料卡" onClick={event => { if (event.detail === 0) onProfile(); }}>
        <span className="first-profile-cover" style={cover} aria-hidden="true"/>
        <span className="first-profile-glass" aria-hidden="true"/>
        <span className="first-profile-avatar" style={profile.avatarFrame?.enabled ? { background: frameGradient(profile.avatarFrame), padding: profile.avatarFrame.width } : undefined}>
          <span>{profile.avatarUrl ? <img src={profile.avatarUrl} alt="用户头像" draggable={false}/> : <Flower2 size={38} strokeWidth={1.1}/>}</span>
        </span>
        <span className="first-profile-details">
          <strong className="first-profile-name">{profile.name}</strong>
          <span className="first-profile-note" aria-label="资料卡文字">{profile.signature}</span>
        </span>
      </button>
      <section className="first-page-grid" aria-label="文本组件与常用应用">
        <FirstPageText index={0}/>{app('wechat')}{app('offline_mode')}
        {app('roles')}{app('persona')}<FirstPageText index={1}/>
      </section>
    </div>
  </main>;
}
