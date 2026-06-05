import { AIBubble, SystemText } from "../ChatBubble";
import {
  MapPin,
  Banknote,
  Tent,
  BatteryCharging,
  CarFront,
  AlertTriangle,
  Ban,
  CheckCircle2,
  History,
  RefreshCcw,
  Sunset,
  ThumbsUp,
} from "lucide-react";
import forestCampImg from "../../assets/images/forest_camp_1780658481470.png";
import valleyStreamImg from "../../assets/images/valley_stream_1780658495337.png";

export function CampsitesSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <SystemText>我找到了 3 个今天比较适合家庭露营的地点。</SystemText>
        <div className="flex overflow-x-auto gap-3 py-2 no-scrollbar snap-x mt-2 w-[85vw] max-w-[340px]">
          {/* Card 1 */}
          <div className="shrink-0 w-[240px] snap-center bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30">
            <div
              className="h-28 w-full bg-cover bg-center relative"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5T7mZcB4rkMpyF2rgKskqejh_j-mTyIGRPVeA31Jb9U-lgtDMGmSOcnwqY0cRUeNN55yYz5JX6fjz6z3In877-TqbyxEQcDEKd13FA7LQqKpCHPp6kJYF1XeRQdiR3VDbnBRVF4UBP2aDP9LSTUl9wxyfBwtqkuPVxhKaAZE1X9t_0gsj2j1aAL6kGtae0_7yc3-y8pOPeq5DTr9FyU01aFCs1_ZqDVQp5iajQrdu8mH0rpxBuzpsFtDsteD8Yihm7QIKK130vy1A')",
              }}
            >
              <div className="absolute top-2 right-2 bg-[#d96b27] text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                精选推荐
              </div>
            </div>
            <div className="p-3.5">
              <h3 className="text-base font-bold text-on-surface mb-2">
                湖畔家庭营地
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="bg-[#e6fcf5] text-[#0ca678] text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                  親子友好
                </span>
                <span className="bg-[#e6fcf5] text-[#0ca678] text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                  湖边草坪
                </span>
              </div>
              <div className="grid grid-cols-2 gap-y-3 gap-x-2 border-t border-surface-variant/30 pt-3">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="text-[11px] text-on-surface-variant">
                    18公里
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Banknote className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="text-[11px] text-on-surface-variant">
                    88元/车
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Tent className="w-3.5 h-3.5 text-[#d96b27]" />
                  <span className="text-[11px] font-bold text-[#d96b27]">
                    剩余 6 个车位
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BatteryCharging className="w-3.5 h-3.5 text-[#0ca678]" />
                  <span className="text-[11px] text-on-surface-variant">
                    配有充电桩
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-surface-variant/30 pt-3">
                <div className="flex items-center gap-1.5 text-[#0ca678]">
                  <CarFront className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-medium">允许驾车进入</span>
                </div>
                <span className="text-[10px] bg-surface-variant/20 px-2 py-0.5 rounded-md text-on-surface-variant font-medium">
                  32分钟
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="shrink-0 w-[240px] snap-center bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30">
            <div
              className="h-28 w-full bg-cover bg-center relative"
              style={{ backgroundImage: `url('${forestCampImg}')` }}
            ></div>
            <div className="p-3.5">
              <h3 className="text-base font-bold text-on-surface mb-2">
                城市森林营地
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="bg-surface-variant/30 text-on-surface-variant text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                  林下遮阴
                </span>
                <span className="bg-surface-variant/30 text-on-surface-variant text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                  安静
                </span>
              </div>
              <div className="grid grid-cols-2 gap-y-3 gap-x-2 border-t border-surface-variant/30 pt-3">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="text-[11px] text-on-surface-variant">
                    26公里
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Banknote className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="text-[11px] text-on-surface-variant">
                    120元/车
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-error" />
                  <span className="text-[11px] font-bold text-error">
                    余位紧张
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Ban className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="text-[11px] text-on-surface-variant">
                    无充电桩
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-surface-variant/30 pt-3">
                <div className="flex items-center gap-1.5 text-on-surface-variant">
                  <CarFront className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-medium">禁止驾车进入</span>
                </div>
                <span className="text-[10px] bg-surface-variant/20 px-2 py-0.5 rounded-md text-on-surface-variant font-medium">
                  48分钟
                </span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="shrink-0 w-[240px] snap-center bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30">
            <div
              className="h-28 w-full bg-cover bg-center relative"
              style={{ backgroundImage: `url('${valleyStreamImg}')` }}
            ></div>
            <div className="p-3.5">
              <h3 className="text-base font-bold text-on-surface mb-2">
                山谷溪流营地
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="bg-surface-variant/30 text-on-surface-variant text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                  自然感强
                </span>
                <span className="bg-surface-variant/30 text-on-surface-variant text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                  免费
                </span>
              </div>
              <div className="grid grid-cols-2 gap-y-3 gap-x-2 border-t border-surface-variant/30 pt-3">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="text-[11px] text-on-surface-variant">
                    42公里
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0ca678]" />
                  <span className="text-[11px] font-bold text-[#0ca678]">
                    免费
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="text-[11px] text-on-surface-variant">
                    无需预约
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-on-surface-variant">
                    车位有限
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-surface-variant/30 pt-3">
                <div className="flex items-center gap-1.5 text-on-surface-variant">
                  <CarFront className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-medium">禁止驾车进入</span>
                </div>
                <span className="text-[10px] bg-surface-variant/20 px-2 py-0.5 rounded-md text-on-surface-variant font-medium">
                  70分钟
                </span>
              </div>
            </div>
          </div>
        </div>
      </AIBubble>

      <AIBubble delay={1.2}>
        <SystemText>
          我会综合可预约情况、汽车电量、路况等，帮你推荐一个最合适的选择。
        </SystemText>
        <div className="p-4 bg-[#fff6f0] rounded-xl mt-2 border border-[#ffe0cc] text-xs">
          <div className="font-semibold text-primary mb-3 flex items-center gap-1.5">
            <RefreshCcw className="w-4 h-4" />
            智能综合评估中...
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">实时路况分析</span>
              <span className="text-[#0ca678] font-bold">DONE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">车辆续航里程匹配</span>
              <span className="text-[#0ca678] font-bold">DONE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">预约系统对接</span>
              <span className="text-primary font-medium italic">
                PROCESSING...
              </span>
            </div>
          </div>
        </div>
      </AIBubble>
    </>
  );
}

export function RecommendationSequence() {
  return (
    <AIBubble delay={1.8}>
      <SystemText>
        我更推荐：<span className="font-bold text-[#d96b27]">湖畔家庭营地</span>
      </SystemText>
      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/30 mt-2 overflow-hidden pb-4">
        <div
          className="h-28 w-full bg-cover bg-center relative"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5T7mZcB4rkMpyF2rgKskqejh_j-mTyIGRPVeA31Jb9U-lgtDMGmSOcnwqY0cRUeNN55yYz5JX6fjz6z3In877-TqbyxEQcDEKd13FA7LQqKpCHPp6kJYF1XeRQdiR3VDbnBRVF4UBP2aDP9LSTUl9wxyfBwtqkuPVxhKaAZE1X9t_0gsj2j1aAL6kGtae0_7yc3-y8pOPeq5DTr9FyU01aFCs1_ZqDVQp5iajQrdu8mH0rpxBuzpsFtDsteD8Yihm7QIKK130vy1A')",
          }}
        >
          <div className="absolute top-2 right-2 bg-[#0ca678] text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" /> 可预约
          </div>
        </div>
        <div className="px-4 pt-4 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <CarFront className="w-4 h-4 text-[#0ca678]" />
            <span className="text-xs text-on-surface-variant">
              车程仅 <span className="font-bold text-on-surface">32 分钟</span>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <BatteryCharging className="w-4 h-4 text-[#0ca678]" />
            <span className="text-xs text-on-surface-variant font-medium">
              提供充电桩服务
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sunset className="w-4 h-4 text-[#0ca678]" />
            <span className="text-xs text-on-surface-variant font-medium">
              绝佳日落观赏点 (16:30-19:30)
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <ThumbsUp className="w-4 h-4 text-[#0ca678]" />
            <span className="text-xs text-on-surface-variant font-bold">
              当前最具性价比选择
            </span>
          </div>
        </div>
      </div>
    </AIBubble>
  );
}
