import { useState } from "react";
import { AIBubble, SystemText, UserBubble } from "../ChatBubble";
import {
  ListChecks,
  Navigation,
  Smile,
  Meh,
  Frown,
  Lightbulb,
} from "lucide-react";

export function ReturnChecklistSequence() {
  const [feedback, setFeedback] = useState<string | null>(null);

  return (
    <>
      <AIBubble delay={0.6}>
        <SystemText>
          本次露营预约将在{" "}
          <span className="text-primary font-semibold">19:30</span>{" "}
          结束，建议现在开始收纳。
        </SystemText>

        <div className="glass-card rounded-2xl p-4 border border-surface-variant/30 flex flex-col gap-3 mt-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold flex items-center gap-1.5">
              <ListChecks className="w-5 h-5 text-secondary" />
              收纳检查清单
            </span>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-outline-variant text-primary"
              />
              <span>关闭驱蚊模块</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-outline-variant text-primary"
              />
              <span>折叠露营桌</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-outline-variant text-primary"
              />
              <span className="text-on-surface-variant line-through opacity-70">
                拔掉营地电源
              </span>
            </label>
          </div>
        </div>
      </AIBubble>
      <AIBubble showAvatar={false} delay={1.2}>
        <SystemText>我已为你生成返程路线。</SystemText>
        <div className="relative overflow-hidden rounded-2xl shadow-sm border border-surface-variant/30 bg-white mt-2">
          <div className="h-32 w-full bg-surface-container-high relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9dMM_rUtFqefktYrSKdAoFy-ABMSQy13AL8OdrehDY3gsFTJ3G8-O7JCULqPN3WI6WPj9YM-kB0cRTn-AsLjBUWZ52leMbhM_N69BYvf2bl5OfhJ_Li_n6SF7FImJ434MQsdJjmDwG8GSDFQFBKwS379rD__PM397M0a2-kFStakI9sKHRa3pqUH2XnVPiAnn2_RaCAdZTQgGnCBoFUBNHYV7M5vdMumFWKhg_AyDQVjat8Ww5fmPQRBJDFclfK45OEuBBRlNndnT"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-on-surface-variant tracking-wide">
                  目的地
                </p>
                <h3 className="text-lg font-bold">家</h3>
              </div>
              <div className="text-right">
                <p className="text-base font-bold text-primary">36 分钟</p>
                <p className="text-[10px] text-secondary">路况通畅</p>
              </div>
            </div>
            <button className="w-full bg-primary-container text-white py-2.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 mt-1">
              <Navigation className="w-4 h-4" /> 开始导航
            </button>
          </div>
        </div>
      </AIBubble>
      <AIBubble showAvatar={false} delay={1.8}>
        <SystemText>本次露营已结束。你对这次露营体验满意吗？</SystemText>
        {!feedback && (
          <div className="flex gap-2 justify-center py-2 mt-1">
            <button
              onClick={() => setFeedback("很满意")}
              className="flex-1 py-2 bg-primary-container text-white rounded-full text-xs font-semibold shadow-sm flex items-center justify-center gap-1"
            >
              <Smile className="w-4 h-4" /> 很满意
            </button>
            <button
              onClick={() => setFeedback("还可以")}
              className="flex-1 py-2 bg-surface text-on-surface-variant rounded-full text-xs border border-surface-variant shadow-sm flex items-center justify-center gap-1"
            >
              <Meh className="w-4 h-4" /> 还可以
            </button>
            <button
              onClick={() => setFeedback("不太满")}
              className="flex-1 py-2 bg-surface text-on-surface-variant rounded-full text-xs border border-surface-variant shadow-sm flex items-center justify-center gap-1"
            >
              <Frown className="w-4 h-4" /> 不太满
            </button>
          </div>
        )}
      </AIBubble>

      {feedback && (
        <>
          <UserBubble>{feedback}</UserBubble>
          <AIBubble showAvatar={false} delay={0.6}>
            <div className="bg-secondary/10 border border-secondary/20 p-3 rounded-2xl flex gap-2 mt-1">
              <Lightbulb className="w-5 h-5 text-secondary shrink-0" />
              <p className="text-xs text-on-secondary-container">
                收到，我会记住你更喜欢
                <span className="font-semibold underline">家庭友好</span>、
                <span className="font-semibold underline">可看落日</span>的营地。
              </p>
            </div>
          </AIBubble>
        </>
      )}
    </>
  );
}
