import {
  Sun,
  Thermometer,
  Wind,
  Sunset,
  Car,
  Zap,
  Lightbulb,
  RefreshCcw,
} from "lucide-react";
import { SystemText, AIBubble } from "../ChatBubble";

export function AssessmentSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <SystemText>我先帮你判断一下今天是否适合家庭露营。</SystemText>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-outline-variant/30 mt-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-on-surface flex items-center gap-1">
              今日露营适合度
            </h3>
            <span className="bg-[#e6fcf5] text-[#0ca678] border border-[#0ca678]/20 px-3 py-1 rounded-full text-xs font-bold">
              适合
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#faf9f8] p-3 rounded-xl flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <Sun className="w-4 h-4 text-[#8b7e74]" />
                <span className="text-[11px] text-[#8b7e74]">天气状况</span>
              </div>
              <span className="text-sm font-medium">晴天 (雨率 5%)</span>
            </div>
            <div className="bg-[#faf9f8] p-3 rounded-xl flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <Thermometer className="w-4 h-4 text-[#8b7e74]" />
                <span className="text-[11px] text-[#8b7e74]">气温</span>
              </div>
              <span className="text-sm font-medium">18°C - 24°C</span>
            </div>
            <div className="bg-[#faf9f8] p-3 rounded-xl flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <Wind className="w-4 h-4 text-[#8b7e74]" />
                <span className="text-[11px] text-[#8b7e74]">风力</span>
              </div>
              <span className="text-sm font-medium">2级 (微风)</span>
            </div>
            <div className="bg-[#faf9f8] p-3 rounded-xl flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <Sunset className="w-4 h-4 text-[#8b7e74]" />
                <span className="text-[11px] text-[#8b7e74]">日落时间</span>
              </div>
              <span className="text-sm font-medium">18:42 晚霞佳</span>
            </div>
          </div>

          <div className="mt-2 bg-[#faf9f8] p-3 rounded-xl flex items-center gap-3">
            <Car className="w-4 h-4 text-[#0ca678]" />
            <div className="flex-1">
              <div className="text-[10px] text-[#8b7e74]">路况分析</div>
              <div className="text-sm font-medium">通往近郊营地路线畅通</div>
            </div>
          </div>
        </div>
      </AIBubble>

      <AIBubble showAvatar={false} delay={1.2}>
        <SystemText>
          今天整体适合家庭露营。建议选择近郊、停车方便、有基础设施的营地。
        </SystemText>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-outline-variant/30 mt-3 relative overflow-hidden">
          <h3 className="text-[15px] font-bold text-on-surface mb-5 flex items-center gap-2">
            <RefreshCcw className="w-5 h-5 text-[#d96b27]" />
            已同步你的设备状态
          </h3>
          <div className="space-y-4">
            {/* Device 1 */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#faf9f8] flex items-center justify-center shrink-0 border border-surface-variant/30">
                <Car className="w-5 h-5 text-[#d96b27]" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline mb-1.5">
                  <span className="text-[15px] font-bold">Xiaomi Auto SU7</span>
                  <span className="text-xs font-bold text-[#0ca678]">
                    76% / 420km
                  </span>
                </div>
                <div className="w-full bg-surface-variant/50 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#0ca678] h-full w-[76%] rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Device 2 */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#faf9f8] flex items-center justify-center shrink-0 border border-surface-variant/30">
                <Zap className="w-5 h-5 text-[#d96b27]" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline mb-[2px]">
                  <span className="text-[15px] font-bold">户外大电源</span>
                  <span className="text-xs font-bold text-[#d96b27]">
                    82% (续航中)
                  </span>
                </div>
                <p className="text-[10px] text-on-surface-variant">
                  支持：照明、电枢、蚊香液
                </p>
              </div>
            </div>

            {/* Device 3 */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#faf9f8] flex items-center justify-center shrink-0 border border-surface-variant/30">
                <Lightbulb className="w-5 h-5 text-[#d96b27]" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline">
                  <span className="text-[15px] font-bold">露营灯电池组</span>
                  <span className="text-xs font-bold text-[#0ca678]">
                    100% (已满)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AIBubble>

      <AIBubble showAvatar={false} delay={1.8}>
        <SystemText>我接下来帮你筛选附近适合家庭露营的地点。</SystemText>
      </AIBubble>
    </>
  );
}
