export function IosTimerFace({ value, progress }: { value: string; progress: number }) {
  const remaining = Math.max(0, Math.min(1, progress));
  return <div className="ios-timer-face" role="timer" aria-label={value}>
    <svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="110" className="ios-timer-track" /><circle cx="120" cy="120" r="110" pathLength="1" strokeDasharray={`${remaining} 1`} transform="rotate(-90 120 120)" className="ios-timer-ring" /></svg>
    <span>{value}</span>
  </div>;
}
