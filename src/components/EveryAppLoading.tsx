import type { AppId } from '../types';
export function AppLoading({ onBack }: { app: AppId; onBack: () => void }) {
  return <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-white text-neutral-600"><p role="status">正在加载…</p><button type="button" onClick={onBack}>返回</button></div>;
}
