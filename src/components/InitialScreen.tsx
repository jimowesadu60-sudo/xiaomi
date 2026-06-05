function SwirlIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round">
      <g transform="translate(50, 50)">
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle})`}
            d="M 15,-5 A 28 28 0 0 1 -10,-35"
          />
        ))}
      </g>
    </svg>
  );
}

export function InitialScreen({ onStart }: { onStart: (text: string) => void }) {
  const suggestions = [
    '周边森林公园',
    '适合过夜营地',
    '带宠露营攻略'
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] animate-in fade-in zoom-in duration-500">
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary-container to-[#ff9e5e] flex items-center justify-center relative z-10 animate-pulse">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg">
            <SwirlIcon className="w-10 h-10 text-primary-container" />
          </div>
        </div>
        <div className="absolute inset-0 bg-primary-container/20 blur-3xl -z-10 rounded-full scale-150"></div>
      </div>

      <div className="text-center space-y-4 mb-10">
        <h2 className="text-2xl font-semibold text-on-surface tracking-tight">
          今天想去哪里放松一下？
        </h2>
        <p className="text-sm text-on-surface-variant px-4 leading-relaxed">
          我可以帮你判断天气、推荐营地、规划时间，并联动你的露营设备。
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar w-full px-1 py-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            className="shrink-0 whitespace-nowrap px-4 py-2 bg-surface-container-low rounded-full border border-outline-variant/30 text-sm text-on-surface-variant hover:border-primary-container hover:text-primary transition-all"
            onClick={() => onStart(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
