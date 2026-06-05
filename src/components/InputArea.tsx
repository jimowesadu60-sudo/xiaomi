import { Mic, ArrowUp } from "lucide-react";
import { cn } from "../lib/utils";
import { useState, ReactNode } from "react";

type InputAreaProps = {
  step: number;
  onNext: (step: number, text?: string) => void;
  onSend?: (text: string) => void;
};

export function InputArea({ step, onNext, onSend }: InputAreaProps) {
  const [inputValue, setInputValue] = useState("");

  let quickActions = <></>;

  switch (step) {
    case 6:
      quickActions = (
        <div className="flex gap-2 justify-end pb-2 px-1">
          <ActionButton
            onClick={() => onNext(7)}
            className="bg-surface-variant/30 text-xs"
          >
            🚗 [模拟到达营地]
          </ActionButton>
        </div>
      );
      break;
    case 7:
      quickActions = (
        <div className="flex gap-2 justify-end pb-2 px-1">
          <ActionButton
            onClick={() => onNext(8)}
            className="bg-error/10 text-error text-xs border-error/20"
          >
            🔋 [模拟低电量]
          </ActionButton>
        </div>
      );
      break;
    case 9:
      quickActions = (
        <div className="flex gap-2 justify-end pb-2 px-1">
          <ActionButton
            onClick={() => onNext(10)}
            className="bg-surface-variant/30 text-xs"
          >
            🏠 [模拟返程时间]
          </ActionButton>
        </div>
      );
      break;
  }

  const handleSend = () => {
    if (step === 0) {
      if (inputValue.trim()) {
        onSend?.(inputValue);
        setInputValue("");
      } else {
        onSend?.(""); // Proceed without text if they just clicked next
      }
    } else {
      if (inputValue.trim()) {
        onNext(step + 1, inputValue.trim());
        setInputValue("");
      }
    }
  };

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 px-5 pb-8 pt-4 bg-gradient-to-t from-background via-background to-transparent flex justify-center">
      <div className="w-full max-w-[350px]">
        {step > 0 && quickActions}
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-on-surface-variant">
            <Mic className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="输入指令..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            className="w-full bg-surface-container-lowest border-2 border-surface-container-high focus:border-primary rounded-full py-3.5 pl-12 pr-14 text-sm outline-none transition-all shadow-lg group-focus-within:shadow-primary/5"
          />
          <button
            className="absolute inset-y-2 right-2 aspect-square bg-primary-container text-on-primary-container rounded-full flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
            onClick={handleSend}
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  children,
  onClick,
  highlight,
  className,
}: {
  children: ReactNode;
  onClick: () => void;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "shrink-0 px-4 py-2 rounded-full text-sm transition-all border whitespace-nowrap shadow-sm active:scale-95",
        highlight
          ? "bg-primary-container text-on-primary-container border-transparent"
          : "bg-surface/90 text-on-surface-variant border-surface-variant hover:bg-surface-variant",
        className,
      )}
    >
      {children}
    </button>
  );
}
