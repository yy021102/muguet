import type { ReactNode } from 'react';
import { Flower2, Mail, Pencil, Package } from 'lucide-react';
import type { AppIconOverrides, AppId, AppMetadata, UserProfile } from '../types';
import { ListenTogetherWidget } from './ListenTogetherWidget';
import { CalendarWidget } from './CalendarWidget';

interface Props {
  page: number;
  profile: UserProfile;
  apps: AppMetadata[];
  appIcons: AppIconOverrides;
  renderIcon: (name: string, className?: string) => ReactNode;
  onOpenApp: (id: AppId) => void;
  onProfile: () => void;
  onNotes: () => void;
}

export function ToyHome({ page, profile, apps, appIcons, renderIcon, onOpenApp, onProfile, onNotes }: Props) {
  return <main className="home-desktop toy-home" aria-label={`muguet 第 ${page + 1} 页桌面`}>
    <div className="toy-page-content">
      <div className="toy-component-space" aria-label="桌面组件区域">
      {page === 0 &&
        <section className="toy-profile toy-panel" data-desktop-widget aria-label="个人资料">
          <div className="toy-profile-top"><button type="button" onClick={onNotes} aria-label="小纸条"><Mail size={13}/></button><button type="button" onClick={() => onOpenApp('inventory')} aria-label="物品"><Package size={13}/></button><button type="button" onClick={onProfile} aria-label="编辑资料"><Pencil size={13}/></button></div>
          <div className="toy-profile-main">
            <button className="toy-avatar" type="button" onClick={onProfile} aria-label="查看和编辑个人资料">
              {profile.avatarUrl ? <img src={profile.avatarUrl} alt=""/> : <Flower2 size={33} strokeWidth={1.2}/>}
            </button>
            <div className="toy-profile-copy"><h1>{profile.name}</h1><p>{profile.signature}</p></div>
          </div>
          <div className="toy-profile-bottom"><span className="toy-mood">✳ {profile.mood || '今天也慢慢来'}</span><span className="toy-handle">{profile.handle}</span></div>
        </section>}
        {page === 1 && <div className="toy-widgets">
          <section className="toy-module toy-music"><ListenTogetherWidget onOpen={() => onOpenApp('music')}/></section>
        </div>}
        {page === 2 && <div className="toy-widgets">
          <section className="toy-module toy-calendar"><CalendarWidget onOpen={() => onOpenApp('calendar')}/></section>
        </div>}
      </div>

      <nav className="toy-app-grid" aria-label="应用">
        {apps.map((app, index) => <button type="button" key={app.id} onClick={() => onOpenApp(app.id)} className="toy-app" data-color={index % 4}>
          <span className={`toy-key${appIcons[app.id] ? ' home-custom-icon' : ''}`}>
            {appIcons[app.id] ? <img src={appIcons[app.id]} alt=""/> : renderIcon(app.iconName, 'toy-app-glyph')}
          </span><span className="toy-app-name">{app.name}</span>
        </button>)}
      </nav>
    </div>
  </main>;
}
