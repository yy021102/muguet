import type { ReactNode } from 'react';

const book = <path d="M3 5c3-1.4 6-1.2 8 0v15c-2-1.2-5-1.4-8 0V5Zm10 0c2-1.2 5-1.4 8 0v15c-3-1.4-6-1.2-8 0V5Z"/>;
const glyphs: Record<string, ReactNode> = {
  MessageCircle: <path d="M12 3C5.9 3 1.5 6.6 1.5 11.3c0 2.4 1.2 4.6 3.2 6.1l-1 3.6 4.5-2c1.2.4 2.5.6 3.8.6 6.1 0 10.5-3.6 10.5-8.3S18.1 3 12 3Z"/>,
  Compass: <><path fillRule="evenodd" d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21ZM17.8 6.2l-3.9 7.7-7.7 3.9 3.9-7.7 7.7-3.9Z"/><path opacity=".5" d="m12 12 5.8-5.8-3.9 7.7Z"/></>,
  UserRound: <><circle cx="12" cy="6.4" r="4.5"/><path d="M3 21c-.8-5.5 2.9-9 9-9s9.8 3.5 9 9c-5.9 1.7-12.1 1.7-18 0Z"/></>,
  UsersRound: <><circle cx="9" cy="7" r="4"/><path d="M1 21v-2c0-4.2 3-7 8-7s8 2.8 8 7v2H1Z"/><path opacity=".65" d="M15 3.5a4 4 0 1 1 0 7 5.7 5.7 0 0 0 0-7ZM17 12c4 .4 6 3 6 6.5V21h-4v-2c0-2.7-.7-5-2-7Z"/></>,
  Settings: <path fillRule="evenodd" d="m9.5 1-.8 3-1.8 1L4 4.2 1.5 8.5l2.2 2.2v2.6l-2.2 2.2L4 19.8l2.9-.8 1.8 1 .8 3h5l.8-3 1.8-1 2.9.8 2.5-4.3-2.2-2.2v-2.6l2.2-2.2L20 4.2l-2.9.8-1.8-1-.8-3h-5ZM12 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm0 2a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"/>,
  Palette: <path fillRule="evenodd" d="M12 1.5C5.5 1.5 1 6.1 1 12s4.4 10.5 10 10.5c2.3 0 3.5-1.4 3.5-3 0-1-.7-1.6-.7-2.5 0-.8.7-1.5 1.8-1.5h2.9c2.5 0 4.5-1.7 4.5-4.4C23 5.6 18 1.5 12 1.5ZM7 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm5-2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM5.5 12a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/>,
  BookOpen: book,
  BookOpenText: <><path d="M3 2h7v8l-3.5-2L3 10V2Z" opacity=".6"/><path fillRule="evenodd" d="M12 2h6a3 3 0 0 1 3 3v16H6a3 3 0 0 1-3-3v-6l3.5-2 3.5 2 2-1V2ZM6 17a1 1 0 0 0 0 2h12v-2H6Zm8-10v2h4V7h-4Zm0 5v2h4v-2h-4Z"/></>,
  Smartphone: <path fillRule="evenodd" d="M7 1h10a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Zm1 3v1h8V4H8Zm1 15v1h6v-1H9Z"/>,
  Coins: <><path d="M16 1c-4 0-7 1.6-7 3.5S12 8 16 8s7-1.6 7-3.5S20 1 16 1Zm-7 7v3c4 2 10 2 14-1V7c-3.5 2.6-10 3-14 1Zm8 6v3c3-.3 5-1.6 6-3v-2c-1.5 1-3.5 1.7-6 2Z" opacity=".65"/><path fillRule="evenodd" d="M8 9a7 7 0 1 0 0 14A7 7 0 0 0 8 9Zm-1 3v3H5v2h2v3h2v-3h2v-2H9v-3H7Z"/></>,
  ShoppingBag: <path fillRule="evenodd" d="M7 7V6a5 5 0 0 1 10 0v1h3l1.5 15h-19L4 7h3Zm2 0h6V6a3 3 0 0 0-6 0v1Zm-2 3v2h2v-2H7Zm8 0v2h2v-2h-2Z"/>,
  Flame: <path d="M13 1c1 7-6 7-4 13-2-1-3-3-3-5-4 4-5 7-3 10 3 6 14 6 18-1 3-6-1-11-5-14 1 4 0 5-1 6 1-4-1-7-2-9Z"/>,
  Timer: <><path d="M8 1h8v3H8zM18 5l2-2 3 3-2 2Z"/><path fillRule="evenodd" d="M12 5a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-1 3v7h6v-2h-4V8h-2Z"/></>,
  HeartHandshake: <><path d="M12 21S1 14 1 7.6C1 1.7 8-1 12 4c4-5 11-2.3 11 3.6C23 14 12 21 12 21Z"/><path d="m6 11 3-3 3 2 3-2 3 3-6 5-6-5Z" opacity=".4"/></>,
  Sparkles: <><path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z"/><path opacity=".6" d="m20 0 1.1 2.9L24 4l-2.9 1.1L20 8l-1.1-2.9L16 4l2.9-1.1L20 0ZM3 17l.8 2.2L6 20l-2.2.8L3 23l-.8-2.2L0 20l2.2-.8L3 17Z"/></>,
  Clapperboard: <><path d="m2 6 18-5 1 4-18 5-1-4Z" opacity=".65"/><path fillRule="evenodd" d="M2 10h20v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10Zm8 2v8l7-4-7-4Z"/></>,
  Images: <><path d="M2 1h16v2H4v14H2V1Z" opacity=".6"/><path fillRule="evenodd" d="M7 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM7 20h14l-5-7-4 5-2-2-3 4Z"/></>,
  Gamepad2: <path fillRule="evenodd" d="M7 5h10c4 0 5 4 6 11 1 5-3 7-6 3l-2-2H9l-2 2c-3 4-7 2-6-3C2 9 3 5 7 5Zm-1 4v2H4v2h2v2h2v-2h2v-2H8V9H6Zm11 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm3 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/>,
  Orbit: <><path fillRule="evenodd" d="M3 3c3-3 10 0 15 5s8 12 5 15-10 0-15-5S0 6 3 3Zm1.5 1.5c-1.5 1.5 1 7 5 11s9.5 6.5 11 5-1-7-5-11-9.5-6.5-11-5Z" opacity=".65"/><circle cx="12" cy="12" r="5"/><circle cx="20" cy="3" r="2.5"/></>,
  Feather: <><path d="M21 1C10-1 4 4 5 12l7-5-7 8 3 3C18 18 24 8 21 1Z"/><path d="m12 9-9 14-2-2L12 9Z" opacity=".65"/></>,
  AO3: <text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="900" fontFamily="Georgia,serif">AO3</text>,
  Shapes: <><circle cx="7" cy="7" r="5"/><path d="m17 2 7 11H10l7-11ZM2 14h9v9H2z" opacity=".65"/></>,
};
export function AppGlyph({ name, className }: { name: string; className?: string }) {
  return <svg viewBox="0 0 24 24" className={`app-solid-glyph ${className || ''}`} fill="currentColor" stroke="none" aria-hidden="true" focusable="false">{glyphs[name] || glyphs.Shapes}</svg>;
}
