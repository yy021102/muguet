import React, { useState } from 'react';
import { AppIconOverrides, AppId, AppMetadata, BeautySettings, UserProfile } from '../types';
import { AppGlyph } from './AppGlyph';
import { ProfileEditor } from './ProfileEditor';
import { PaperNotes } from './PaperNotes';
import { DesktopPager, DesktopPageNavigation } from './DesktopPager';
import { ToyHome } from './ToyHome';
import { DESKTOP_APP_PAGES } from '../data/mockData';
import { HomeSystemDock } from './HomeSystemDock';
import { DESKTOP_PAGES, type DesktopPage } from '../utils/desktopNavigation';
import type { FreeDesktopLayout } from '../utils/freeDesktop';
import { FreeDesktopHome } from './FreeDesktopHome';

interface HomeScreenProps {
  page: DesktopPage;
  onPageChange: (page: DesktopPage) => void;
  wallpaperUrl?: string;
  homeStyle?: BeautySettings['homeStyle'];
  freeDesktop?: FreeDesktopLayout;
  onSaveFreeDesktop?: (layout: FreeDesktopLayout) => boolean;
  userProfile: UserProfile;
  apps: AppMetadata[];
  dockApps: AppMetadata[];
  onOpenApp: (id: AppId) => void;
  onSaveUserProfile: (profile: UserProfile) => boolean;
  appIcons: AppIconOverrides;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  page,
  onPageChange,
  userProfile,
  apps,
  dockApps,
  onOpenApp,
  onSaveUserProfile,
  appIcons,
  homeStyle,
  wallpaperUrl,
  freeDesktop,
  onSaveFreeDesktop,
}) => {
  const [isProfileEditorOpen, setIsProfileEditorOpen] = useState(false);
  const [paperNotesOpen, setPaperNotesOpen] = useState(false);
  // 新头像框优先；没有时沿用旧的“奶油花边框”开关


  // Top-right 4 apps: 世界书, 查手机, 支付宝, 淘宝
  // Bottom-left 4 apps: 论坛, 番茄钟, 线下, 情侣空间

  const renderAppIcon = (name: string, className?: string) => <AppGlyph name={name} className={className}/>;
  const renderPage = (page: DesktopPage) => <ToyHome page={page} profile={userProfile}
    apps={DESKTOP_APP_PAGES[page]} appIcons={appIcons}
    renderIcon={renderAppIcon} onOpenApp={onOpenApp}
    onProfile={() => setIsProfileEditorOpen(true)} onNotes={() => setPaperNotesOpen(true)}/>;
  return <>
    {homeStyle === 'free' ? <FreeDesktopHome value={freeDesktop} onSave={onSaveFreeDesktop} page={page === 0 ? 0 : 1} onPageChange={onPageChange}
      profile={userProfile} appIcons={appIcons} onOpenApp={onOpenApp} onProfile={() => setIsProfileEditorOpen(true)} onNotes={() => setPaperNotesOpen(true)} renderIcon={renderAppIcon}/>
      : <div className="muguet-home-shell">
          <DesktopPager page={page} onChange={onPageChange} pages={DESKTOP_PAGES.map(renderPage)}/>
          <div className="toy-dock-wrap"><HomeSystemDock apps={dockApps} appIcons={appIcons} onOpenApp={onOpenApp} renderIcon={renderAppIcon}/></div>
          <DesktopPageNavigation page={page} onChange={onPageChange}/>
        </div>}
    {isProfileEditorOpen && <ProfileEditor profile={userProfile} onSave={onSaveUserProfile} onClose={() => setIsProfileEditorOpen(false)} />}
    {paperNotesOpen && <PaperNotes onClose={() => setPaperNotesOpen(false)} />}
  </>;
};
