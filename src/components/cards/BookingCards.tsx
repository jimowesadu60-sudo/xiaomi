import { AIBubble, SystemText } from "../ChatBubble";
import { CheckCircle2, BadgeCheck } from "lucide-react";

export function BookingSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <div className="bg-white p-5 rounded-2xl border border-outline-variant/30 shadow-sm">
          <h3 className="text-[15px] font-bold text-[#d96b27] mb-4">
            预约支付确认
          </h3>
          <div className="space-y-3 border-b border-surface-variant/40 pb-4 mb-4 text-xs">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">营地名称</span>
              <span className="font-bold">湖畔家庭营地</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">预订位置</span>
              <span className="font-bold">家庭草坪位</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">预约时段</span>
              <span className="font-bold">16:30-19:30</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#0ca678] mt-2 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="font-medium">包含停车费 & 宠物遛放区使用</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold">支付总额</span>
            <span className="text-2xl font-bold text-[#d96b27]">¥88</span>
          </div>
        </div>
      </AIBubble>
    </>
  );
}

export function SuccessRouteSequence() {
  return (
    <>
      <AIBubble delay={0.6}>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-outline-variant/30 mb-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#e6fcf5] flex items-center justify-center">
              <BadgeCheck className="w-6 h-6 text-[#0ca678]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-on-surface">预约成功</h3>
              <p className="text-[11px] text-on-surface-variant mt-0.5">
                Booking ID: CN772910
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 bg-[#faf9f8] p-3 rounded-xl text-xs">
            <div>
              <p className="text-on-surface-variant text-[10px] mb-0.5">
                入场人
              </p>
              <p className="font-bold text-sm">李先生</p>
            </div>
            <div>
              <p className="text-on-surface-variant text-[10px] mb-0.5">
                手机号
              </p>
              <p className="font-bold text-sm">138****0029</p>
            </div>
          </div>
        </div>

        <SystemText>我已为你生成前往路线，并同步到车机。</SystemText>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 mt-2">
          <div className="h-32 w-full relative bg-surface-container-high">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPvPiASWv1vP6LzfgmKWgIJ34rmudWahzOy1NBBSY4x7O1QbCAh6tZvSnvFsS3Td9_mWlsLHdwxwz7dX4f3yCaaLLKFiObK9ZdQezQ_qAxQEfA8un6Nsqu0d2aKTpgCycKByXiivc6sF74mBS1VhADT_1oow_HXlv7KD7ikNmqGHpwISr8_mRXfAfeGYJzBrW_CUef_QZY9O-JVkJ3oqws7kucwdOHuGL3fBobqQURjrfkgFWyUb01xC6OmSQjEoTBke4reSYr2onz"
              className="w-full h-full object-cover"
              alt="Map Route"
            />
            <div className="absolute top-2 left-2 bg-white/90 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0ca678] animate-pulse"></span>
              <span className="font-bold">路况畅通</span>
            </div>
          </div>
          <div className="p-4 flex justify-between items-center text-sm">
            <div className="flex flex-col">
              <span className="font-bold text-on-surface mb-0.5">32 分钟</span>
              <span className="text-[10px] text-on-surface-variant">
                距离 18.4 km
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-on-surface-variant mb-0.5">
                预计到达
              </span>
              <p className="font-bold">16:12</p>
            </div>
          </div>
        </div>
      </AIBubble>
    </>
  );
}
