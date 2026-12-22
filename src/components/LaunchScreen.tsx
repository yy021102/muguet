import { useEffect, useRef, useState } from 'react';
import './launchScreen.css';

export function LaunchScreen({ onComplete }: { onComplete: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const complete = useRef(onComplete);
  complete.current = onComplete;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setLeaving(true), reduced ? 450 : 3450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => complete.current(), reduced ? 150 : 700);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  return <section className={`muguet-launch${leaving ? ' is-leaving' : ''}`} aria-label="铃兰机开屏">
    <div className="launch-light launch-light-one" aria-hidden="true"/>
    <div className="launch-light launch-light-two" aria-hidden="true"/>
    <div className="launch-composition">
      <div className="launch-flower" aria-hidden="true">
        <span className="launch-orbit launch-orbit-outer"/>
        <span className="launch-orbit launch-orbit-inner"/>
        <span className="launch-ripple launch-ripple-one"/>
        <span className="launch-ripple launch-ripple-two"/>
        <span className="launch-seed"/>
        <svg className="launch-botanical" viewBox="0 0 240 270" fill="none">
          <defs>
            <linearGradient id="launch-leaf" x1="55" y1="240" x2="160" y2="110" gradientUnits="userSpaceOnUse"><stop stopColor="#739077"/><stop offset=".55" stopColor="#9eb797"/><stop offset="1" stopColor="#c6d5b7"/></linearGradient>
            <linearGradient id="launch-leaf-back" x1="120" y1="250" x2="160" y2="90" gradientUnits="userSpaceOnUse"><stop stopColor="#829d7e"/><stop offset="1" stopColor="#b5caaa"/></linearGradient>
            <linearGradient id="launch-petal" x1=".15" y1="0" x2=".75" y2="1"><stop stopColor="#fff"/><stop offset=".6" stopColor="#fffef9"/><stop offset="1" stopColor="#dce6d4"/></linearGradient>
            <linearGradient id="launch-petal-rim" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#eef1e2"/><stop offset=".5" stopColor="#fff"/><stop offset="1" stopColor="#e5ecda"/></linearGradient>
            <filter id="launch-shadow" x="-60%" y="-50%" width="220%" height="220%"><feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#789277" floodOpacity=".16"/></filter>
          </defs>
          <g className="launch-sprig">
            <g className="launch-leaf launch-leaf-left">
              <path d="M112 250C68 233 47 185 51 134c41 20 69 60 61 116Z" fill="url(#launch-leaf)"/>
              <path d="M110 246C94 213 74 177 55 143" stroke="#e1e9d9" strokeOpacity=".6" strokeWidth="1"/>
              <path className="launch-vein" d="m69 170 1 24m12-2 0 25m12-5 0 20" stroke="#d5e2c8" strokeOpacity=".35" strokeWidth=".7"/>
            </g>
            <g className="launch-leaf launch-leaf-right">
              <path d="M115 251c-6-59 14-116 61-153 5 60-13 116-61 153Z" fill="url(#launch-leaf-back)"/>
              <path d="M117 246c13-51 31-95 55-139" stroke="#e1e9d9" strokeOpacity=".65" strokeWidth="1"/>
              <path className="launch-vein" d="m153 145 14-14m-24 38 20-21m-29 47 23-26m-32 52 23-23" stroke="#dce7d0" strokeOpacity=".4" strokeWidth=".7"/>
              <circle className="launch-sliding-dew" cx="155" cy="146" r="2.7" fill="#ffffffbd" stroke="#fff" strokeWidth=".6"/>
            </g>
            <path className="launch-stem" d="M112 253c4-36 8-83 9-126 1-43-1-69-16-77-9-5-19-2-24 4M120 99c17-17 33-20 41-10M120 141c-17-14-33-13-42-1M119 173c13-10 25-10 32-2" stroke="#8ea485" strokeWidth="2.5" strokeLinecap="round" pathLength="1"/>
            <g fill="url(#launch-petal)" stroke="#f7fbf1" strokeWidth=".8" filter="url(#launch-shadow)">
              <g className="launch-bell-open launch-bell-one"><g className="launch-bell-sway">
                <path d="M80 53c-13-3-21 6-22 20-1 5-4 8-8 10 4 3 8 3 12 1 2 6 6 7 11 3 5 4 9 3 12-2 5 2 8 0 10-3-6-4-8-8-8-15 0-7-3-12-7-14Z"/>
                <path d="M51 83c6 2 8 1 11-1 3 6 6 7 11 3 5 4 8 3 12-2 4 2 6 1 9-1" stroke="url(#launch-petal-rim)" strokeWidth="2"/>
                <path d="M65 61c-4 4-5 10-5 15" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
              </g></g>
              <g className="launch-bell-open launch-bell-two"><g className="launch-bell-sway">
                <path d="M160 88c-13 0-19 10-17 23 1 5-1 10-5 13 5 2 9 1 12-2 3 5 8 5 11 0 5 2 9 0 10-5 5 1 8-1 9-5-7-2-10-7-11-13-1-6-4-10-9-11Z"/>
                <path d="M149 100c-2 5-2 11-1 15" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
              </g></g>
              <g className="launch-bell-open launch-bell-three"><g className="launch-bell-sway">
                <path d="M78 138c-12-2-19 6-19 18 0 5-3 9-7 11 4 3 8 3 11 1 2 5 6 6 10 2 5 4 9 2 11-3 4 2 8 0 10-3-7-3-9-7-9-13 0-6-3-11-7-13Z"/>
                <path d="M66 147c-3 5-3 10-3 13" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
              </g></g>
              <g className="launch-bell-open launch-bell-four"><g className="launch-bell-sway">
                <path d="M150 170c-10 0-15 7-14 17 0 4-2 8-5 11 4 1 7 0 10-2 2 4 6 4 9 0 4 2 7 1 9-3 4 0 6-1 7-4-5-2-8-5-9-10-1-5-3-8-7-9Z"/>
              </g></g>
            </g>
          </g>
          <g className="launch-sparkles" fill="#fffef4">
            <path className="launch-sparkle launch-sparkle-one" d="m177 66 1.5 5.5L184 73l-5.5 1.5L177 80l-1.5-5.5L170 73l5.5-1.5L177 66Z"/>
            <path className="launch-sparkle launch-sparkle-two" d="m42 114 1 4 4 1-4 1-1 4-1-4-4-1 4-1 1-4Z"/>
            <path className="launch-sparkle launch-sparkle-three" d="m185 203 1 3.5 3.5 1-3.5 1-1 3.5-1-3.5-3.5-1 3.5-1 1-3.5Z"/>
          </g>
        </svg>
        <div className="launch-motes">{Array.from({ length: 6 }, (_, i) => <i key={i}/>)}</div>
        <span className="launch-light-sweep"/>
      </div>
      <div className="launch-wordmark"><span className="launch-eyebrow">MUGUET</span><h1><span>铃</span><span>兰</span><span>机</span></h1><p>把日常，轻轻珍藏。</p></div>
    </div>
    <button type="button" className="launch-enter" onClick={() => setLeaving(true)} disabled={leaving} aria-label="跳过开屏，进入铃兰机"><span className="launch-enter-line"/><span>轻触进入</span></button>
  </section>;
}
