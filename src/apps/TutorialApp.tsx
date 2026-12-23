import { BookOpenText } from 'lucide-react';
import { IosHeader as AppHeader } from '../components/IosNavigation';

export function TutorialApp({ onBack }: { onBack: () => void }) {
  return <div className="flex min-h-0 flex-1 flex-col" aria-label="教程">
    <AppHeader title="教程" onBack={onBack}/>
    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-[#789182]">
      <BookOpenText size={42} strokeWidth={1.1} aria-hidden="true"/>
      <p className="text-xs opacity-70">内容待补充</p>
    </div>
  </div>;
}
