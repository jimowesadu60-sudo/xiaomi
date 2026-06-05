import { AIBubble, SystemText } from "../ChatBubble";
import { BatteryWarning, Lightbulb, VolumeX, Leaf } from "lucide-react";

export function BatteryWarningSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <SystemText>
          当前 能源箱 电量较低，预计还能支持全功能模式约 35 分钟。
        </SystemText>

        <div className="glass-card rounded-xl p-4 shadow-sm border-l-4 border-l-primary border-y border-surface-variant/30 border-r border-surface-variant/30 mt-2 bg-white/95">
          <div className="flex items-center gap-2 mb-3">
            <BatteryWarning className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-semibold text-primary">
              建议切换低功耗模式
            </h3>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 bg-surface-container rounded-lg">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-tertiary" />
                <span>调暗灯光至 40%</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-2 bg-surface-container rounded-lg">
              <div className="flex items-center gap-2">
                <VolumeX className="w-4 h-4 text-tertiary" />
                <span>暂停音频播放</span>
              </div>
            </div>

            <div className="pt-2 mt-2 border-t border-surface-variant flex items-center justify-between">
              <span className="text-[11px] text-on-surface-variant">
                续航预计延长至
              </span>
              <span className="text-sm font-bold text-secondary">1h 20m</span>
            </div>
          </div>
        </div>
      </AIBubble>
    </>
  );
}

export function EcoModeSuccessSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <div className="glass-card rounded-xl p-4 shadow-lg border border-secondary/20 relative overflow-hidden bg-secondary/5">
          <div className="absolute top-0 right-0 p-3 opacity-30">
            <Leaf className="w-12 h-12 text-secondary" />
          </div>

          <h3 className="text-sm font-semibold text-secondary mb-3">
            已开启低功耗模式
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs mb-3">
            <div className="flex flex-col">
              <span className="text-[10px] text-on-surface-variant">
                预计支持至
              </span>
              <span className="text-sm font-bold text-on-surface">19:35</span>
            </div>
            <div className="flex flex-col border-l border-surface-variant/50 pl-3">
              <span className="text-[10px] text-on-surface-variant">
                当前状态
              </span>
              <span className="font-semibold">40% 亮度 / 安静</span>
            </div>
          </div>

          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs3CweBB-7AxdL2D9y5nifMQHR6jiK2PVB-uUFwJveNHLG_gKZU4cxSBQstktL2eozgMT1JPLijKCq5WgssMdw__0Q7MJv-IOBUdzlu4eLfDg86Q9fICBt7TJb1MZ7Ynss0_qboRI7UWt_GA65yv0Jdd-1k3dp5e9gtWP5rgy5DKw73PabTgB_-_bXM86t-LwGoxwTmBI8Ow2c2zi3RxBEtJ8yALN-qfcZZjuwUE8Ytun3Hdm9GMjOvXYjEEsjvo3KOw3fWSitQLPa"
            className="w-full h-20 object-cover rounded-lg brightness-75"
            alt="Eco Mode"
          />
        </div>
      </AIBubble>
    </>
  );
}
