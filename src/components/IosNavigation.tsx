import type { ElementType, ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './iosNavigation.css';

export function IosHeader({ title, subtitle, onBack, rightAction, className = '', titleDecoration, backIcon }: {
  title: string; subtitle?: string; onBack: () => void; rightAction?: ReactNode; className?: string;
  titleDecoration?: ReactNode; backIcon?: ReactNode;
}) {
  return <header className={`ios-navigation ${className}`}>
    <div className="ios-navigation-bar">
      <button type="button" data-swipe-back onClick={onBack} aria-label="返回" className="ios-back">{backIcon || <ChevronLeft size={26} strokeWidth={2} />}</button>
      {titleDecoration}<div className="ios-navigation-actions">{rightAction}</div>
    </div>
    <h1>{title}</h1>{subtitle && <p className="ios-navigation-subtitle">{subtitle}</p>}
  </header>;
}

export function IosTabBar<T extends string>({ items, value, onChange, label }: {
  items: readonly { id: T; label: string; icon: ElementType }[]; value: T; onChange: (id: T) => void; label: string;
}) {
  return <nav className="ios-tab-bar glass-dock" aria-label={label}>
    {items.map(({ id, label, icon: Icon }) => <button type="button" key={id} aria-current={value === id ? 'page' : undefined} onClick={() => onChange(id)}>
      <Icon size={22} strokeWidth={value === id ? 2 : 1.6} /><span>{label}</span>
    </button>)}
  </nav>;
}

export function IosMenuRow({ title, icon: Icon, detail, onClick }: { title: string; icon: ElementType; detail?: string; onClick: () => void }) {
  return <button type="button" className="ios-menu-row" onClick={onClick}>
    <span className="ios-menu-icon"><Icon size={20} strokeWidth={1.7} /></span>
    <span className="ios-menu-title">{title}</span>{detail && <span className="ios-menu-detail">{detail}</span>}<ChevronRight size={16} className="ios-menu-chevron" />
  </button>;
}
