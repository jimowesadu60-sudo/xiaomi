import { AIBubble, SystemText } from "../ChatBubble";
import { CircleDot, Tent, Sun, Route } from "lucide-react";

export function TimelineSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden relative mb-2">
          {/* left border highlight */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#d96b27]"></div>

          <div className="p-4 pl-5">
            <div className="text-xs text-on-surface-variant mb-1">
              建议预约时间
            </div>
            <div className="text-2xl font-bold text-[#d96b27] mb-5">
              16:30 – 19:30
            </div>

            <div className="relative border-l border-surface-variant/40 ml-[7px] space-y-6 pb-2">
              <div className="relative pl-6 leading-tight">
                <div className="absolute -left-[9px] top-0.5 bg-white rounded-full">
                  <CircleDot
                    className="w-[18px] h-[18px] text-[#d96b27]"
                    strokeWidth={2.5}
                  />
                </div>
                <div className="font-bold text-[13px] mb-0.5">15:40 出发</div>
                <div className="text-[10px] text-on-surface-variant">
                  预计 32 分钟车程
                </div>
              </div>

              <div className="relative pl-6 leading-tight">
                <div className="absolute -left-[9px] top-0.5 bg-white rounded-full">
                  <CircleDot
                    className="w-[18px] h-[18px] text-[#0ca678]"
                    strokeWidth={2.5}
                  />
                </div>
                <div className="font-bold text-[13px] mb-0.5">16:12 抵达</div>
                <div className="text-[10px] text-on-surface-variant">
                  预留 20 分钟准备/搭帐篷
                </div>
              </div>

              <div className="relative pl-6 leading-tight">
                <div className="absolute -left-3 top-0 bg-[#d96b27] text-white rounded-full p-[3px]">
                  <Tent className="w-[18px] h-[18px]" strokeWidth={2} />
                </div>
                <div className="font-bold text-[13px] mb-0.5">
                  16:30 露营开始
                </div>
                <div className="text-[10px] text-[#d96b27] font-semibold">
                  黄金光线，18:20 日落
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-surface-variant/30 space-y-2">
              <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-medium">
                <Route className="w-3.5 h-3.5" /> 避开晚高峰拥堵路段
              </div>
              <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-medium">
                <Sun className="w-3.5 h-3.5" /> 拍摄光影效果最佳
              </div>
            </div>
          </div>
        </div>
      </AIBubble>
      <AIBubble showAvatar={false} delay={1.2}>
        <SystemText>我为你预约 16:30–19:30 这个时间段，可以吗？</SystemText>
      </AIBubble>
    </>
  );
}
