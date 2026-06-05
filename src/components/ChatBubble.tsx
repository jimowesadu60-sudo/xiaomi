import { Bot } from 'lucide-react';
import { cn } from '../lib/utils';
import React from 'react';

export function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end w-full animate-in slide-in-from-right duration-300">
      <div className="bg-primary-container text-on-primary-container px-4 py-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-sm text-sm">
        {children}
      </div>
    </div>
  );
}

export function AIBubble({ children, showAvatar = true }: { children: React.ReactNode, showAvatar?: boolean }) {
  return (
    <div className="flex justify-start w-full gap-2 animate-in slide-in-from-left duration-300">
      <div className={cn(
        "w-8 h-8 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0 mt-1",
        !showAvatar && "invisible"
      )}>
        <Bot className="w-4 h-4 text-on-primary-container" />
      </div>
      <div className="flex flex-col gap-2 max-w-[85%] w-full">
        {children}
      </div>
    </div>
  );
}

export function SystemText({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface-container-lowest text-on-surface px-4 py-3 rounded-2xl rounded-tl-none shadow-sm border border-surface-variant/30 text-sm">
      {children}
    </div>
  );
}
