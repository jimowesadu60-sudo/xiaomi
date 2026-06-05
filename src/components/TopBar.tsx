import { ArrowLeft, MoreVertical } from 'lucide-react';

export function TopBar({ onBack }: { onBack?: () => void }) {
  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-5 h-16">
      <div className="flex items-center gap-2">
        <button className="p-2 -ml-2 rounded-full hover:bg-surface-container-high transition-colors" onClick={onBack}>
          <ArrowLeft className="w-5 h-5 text-on-surface" />
        </button>
        <h1 className="text-on-surface font-semibold text-lg">首页</h1>
      </div>
      <button className="p-2 -mr-2 rounded-full hover:bg-surface-container-high transition-colors">
        <MoreVertical className="w-5 h-5 text-on-surface-variant" />
      </button>
    </header>
  );
}
