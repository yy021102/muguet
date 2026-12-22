import type { ReactNode } from 'react';
import { Flower2 } from 'lucide-react';
import type { AppIconOverrides, AppId, AppMetadata, UserProfile } from '../types';
import { ListenTogetherWidget } from './ListenTogetherWidget';
import { CalendarWidget } from './CalendarWidget';
import { DesktopDecorations } from './DesktopDecorations';
import { useWidgetLongPress } from '../utils/useWidgetLongPress';

interface Props {
  page: number;
  profile: UserProfile;
  apps: AppMetadata[];
  appIcons: AppIconOverrides;
  renderIcon: (name: string, className?: string) => ReactNode;
  onOpenApp: (id: AppId) => void;
  onProfile: () => void;

}

export function ToyHome({ page, profile, apps, appIcons, renderIcon, onOpenApp, onProfile }: Props) {
  const profileHold = useWidgetLongPress(onProfile);
  return <main className="home-desktop toy-home" aria-label={`muguet 第 ${page + 1} 页桌面`}>
    <div className="toy-page-content">
      <div className="toy-component-space" aria-label="桌面组件区域">
      {page === 0 &&
        <section className="muguet-profile-postcard" {...profileHold} data-desktop-widget aria-label="铃兰玻璃名片">
          <span className="profile-postcard-ribbon" aria-hidden="true">୨୧</span>
          <button className="profile-postcard-identity" type="button" onClick={event => { if (event.detail === 0) onProfile(); }} aria-label="长按编辑个人资料">
            <span className="profile-postcard-avatar">{profile.avatarUrl ? <img src={profile.avatarUrl} alt=""/> : <Flower2 size={31} strokeWidth={1.1}/>}</span>
            <span className="profile-postcard-copy"><small>my little world</small><span><h1>{profile.name}</h1></span><p>{profile.signature || '把平凡的日子，过成喜欢的样子。'}</p></span>
          </button>
          <div className="profile-postcard-bottom"><span title={profile.mood || profile.handle}>✧ {profile.mood || profile.handle || '今天也慢慢来'}</span>
            <span className="profile-postcard-handle">{profile.handle}</span>
          </div>
        </section>}
        {page === 1 && <div className="toy-widgets toy-music-row">
          <section className="toy-music"><ListenTogetherWidget variant="glass" onOpen={() => onOpenApp('music')}/></section>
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
      <DesktopDecorations page={page}/>
    </div>
  </main>;
}
