import { AIBubble, SystemText } from "../ChatBubble";
import {
  MapPin,
  QrCode,
  ParkingCircle,
  Lightbulb,
  BatteryCharging,
  Wifi,
  BugOff,
} from "lucide-react";

export function ArrivalSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <div className="rounded-xl overflow-hidden mb-2">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5T7mZcB4rkMpyF2rgKskqejh_j-mTyIGRPVeA31Jb9U-lgtDMGmSOcnwqY0cRUeNN55yYz5JX6fjz6z3In877-TqbyxEQcDEKd13FA7LQqKpCHPp6kJYF1XeRQdiR3VDbnBRVF4UBP2aDP9LSTUl9wxyfBwtqkuPVxhKaAZE1X9t_0gsj2j1aAL6kGtae0_7yc3-y8pOPeq5DTr9FyU01aFCs1_ZqDVQp5iajQrdu8mH0rpxBuzpsFtDsteD8Yihm7QIKK130vy1A"
            className="w-full h-32 object-cover"
          />
          <div className="p-3 bg-white/50 backdrop-blur-sm -mt-[60px] pb-5">
            <p className="text-sm border-white font-semibold">湖畔家庭营地</p>
          </div>
        </div>
        <SystemText>你已到达湖畔家庭营地。</SystemText>

        <div className="glass-card rounded-2xl p-4 border border-surface-variant/30 mt-2">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-sm font-semibold">入场确认</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs mb-2">
            <div className="bg-surface-container-low p-2 rounded-lg">
              <span className="text-on-surface-variant text-[10px]">
                建议入场时间
              </span>
              <p className="font-semibold text-primary mt-0.5">16:30-19:30</p>
            </div>
            <div className="bg-surface-container-low p-2 rounded-lg flex items-center gap-2">
              <QrCode className="w-5 h-5 text-primary" />
              <span className="text-on-surface-variant text-[10px]">
                出示手机进入
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-primary-container/10 p-2 rounded-lg text-xs">
            <ParkingCircle className="w-4 h-4 text-primary" />
            <span className="text-primary font-medium">
              专属车位已锁定：P-08
            </span>
          </div>
        </div>
      </AIBubble>

      <AIBubble showAvatar={false} delay={1.2}>
        <div className="glass-card rounded-2xl overflow-hidden border border-surface-variant/30 mt-1">
          <div className="p-3 bg-secondary-container/20 flex justify-between items-center text-xs">
            <div className="flex items-center gap-1.5 text-secondary font-semibold">
              <Wifi className="w-3.5 h-3.5" />
              <span>当前设备已连接</span>
            </div>
            <span className="text-[9px] bg-white px-1.5 rounded-full border border-secondary/20">
              5 Devices
            </span>
          </div>
          <div className="p-3 grid grid-cols-2 gap-2 text-[10px]">
            <div className="flex items-center gap-2 bg-surface-container shadow-sm p-1.5 rounded-lg border border-secondary/20">
              <Lightbulb className="w-4 h-4 text-on-surface-variant shrink-0" />
              <div className="truncate">
                <p className="font-semibold leading-tight">声光露营灯</p>
                <p className="text-[8px] text-secondary">Online</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-surface-container shadow-sm p-1.5 rounded-lg border border-secondary/20">
              <BatteryCharging className="w-4 h-4 text-on-surface-variant shrink-0" />
              <div className="truncate">
                <p className="font-semibold leading-tight">电池能源</p>
                <p className="text-[8px] text-secondary">Online</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-surface-container shadow-sm p-1.5 rounded-lg border border-secondary/20 col-span-2">
              <BugOff className="w-4 h-4 text-on-surface-variant shrink-0" />
              <div className="truncate">
                <p className="font-semibold leading-tight">防蚊模块</p>
                <p className="text-[8px] text-secondary">Online</p>
              </div>
            </div>
          </div>
        </div>
      </AIBubble>

      <AIBubble showAvatar={false} delay={1.8}>
        <SystemText>我已根据家庭出行场景，为你开启亲子模式。</SystemText>
        <div className="glass-card rounded-2xl p-4 border border-primary/20 mt-2 relative overflow-hidden bg-primary/5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center text-white shrink-0">
              👨‍👩‍👧
            </div>
            <div>
              <h4 className="text-sm font-semibold text-primary leading-tight">
                亲子模式
              </h4>
              <p className="text-[9px] text-on-surface-variant">
                AI智能场景优化已就绪
              </p>
            </div>
          </div>
          <div className="space-y-1.5 text-[11px]">
            <div className="flex justify-between border-b border-white/50 pb-1">
              <span className="text-on-surface-variant">照明方案</span>
              <span className="font-medium">暖色柔光</span>
            </div>
            <div className="flex justify-between border-b border-white/50 pb-1">
              <span className="text-on-surface-variant">音频限制</span>
              <span className="font-medium">低分贝</span>
            </div>
            <div className="flex justify-between border-b border-white/50 pb-1">
              <span className="text-on-surface-variant">驱蚊等级</span>
              <span className="font-medium">低档温和</span>
            </div>
          </div>
          <div className="mt-2 bg-error-container/40 p-2 rounded-lg text-[10px] text-error flex items-start gap-1">
            ⚠️ 提示：请确保儿童远离驱蚊设备出风口。
          </div>
        </div>
      </AIBubble>
    </>
  );
}
