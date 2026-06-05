import React from "react";
import { UserBubble, AIBubble, SystemText } from "./ChatBubble";

import { AssessmentSequence } from "./cards/AssessmentCards";
import {
  CampsitesSequence,
  RecommendationSequence,
} from "./cards/CampsitesCards";
import { TimelineSequence } from "./cards/TimelineCards";
import { BookingSequence, SuccessRouteSequence } from "./cards/BookingCards";
import { ArrivalSequence } from "./cards/ArrivalCards";
import {
  BatteryWarningSequence,
  EcoModeSuccessSequence,
} from "./cards/BatteryCards";
import { ReturnChecklistSequence } from "./cards/ReturnCards";

export function ChatLog({
  step,
  messages,
}: {
  step: number;
  messages: Record<number, string>;
}) {
  return (
    <>
      {step >= 1 && (
        <>
          {messages[1] && <UserBubble>{messages[1]}</UserBubble>}
          <AssessmentSequence />
        </>
      )}

      {step >= 2 && (
        <>
          {messages[2] && <UserBubble>{messages[2]}</UserBubble>}
          <CampsitesSequence />
          <RecommendationSequence />
        </>
      )}

      {step >= 3 && (
        <>
          {messages[3] && <UserBubble>{messages[3]}</UserBubble>}
          <AIBubble delay={0.6}>
            <SystemText>
              好的，我来帮你规划出发和预约时间。你希望几点出发？
            </SystemText>
          </AIBubble>
        </>
      )}

      {step >= 4 && (
        <>
          {messages[4] && <UserBubble>{messages[4]}</UserBubble>}
          <TimelineSequence />
        </>
      )}

      {step >= 5 && (
        <>
          {messages[5] && <UserBubble>{messages[5]}</UserBubble>}
          <BookingSequence />
        </>
      )}

      {step >= 6 && (
        <>
          {messages[6] && <UserBubble>{messages[6]}</UserBubble>}
          <SuccessRouteSequence />
        </>
      )}

      {step >= 7 && (
        <>
          <div className="my-4 text-center">
            <span className="text-[10px] text-on-surface-variant bg-surface-variant/30 px-2 py-0.5 rounded-full">
              16:15 抵达湖畔家庭营地
            </span>
          </div>
          <ArrivalSequence />
        </>
      )}

      {step >= 8 && (
        <>
          <div className="my-4 text-center">
            <span className="text-[10px] text-on-surface-variant bg-surface-variant/30 px-2 py-0.5 rounded-full">
              18:20
            </span>
          </div>
          <BatteryWarningSequence />
        </>
      )}

      {step >= 9 && (
        <>
          {messages[9] && <UserBubble>{messages[9]}</UserBubble>}
          <EcoModeSuccessSequence />
        </>
      )}

      {step >= 10 && (
        <>
          <div className="my-4 text-center">
            <span className="text-[10px] text-on-surface-variant bg-surface-variant/30 px-2 py-0.5 rounded-full">
              19:15
            </span>
          </div>
          <ReturnChecklistSequence />
          <div className="h-8" />
        </>
      )}
    </>
  );
}
