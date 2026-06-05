import { Bot } from "lucide-react";
import { cn } from "../lib/utils";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function UserBubble({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [show, setShow] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return;
    const timer = setTimeout(() => setShow(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, height: 0 }}
          animate={{ opacity: 1, scale: 1, height: "auto" }}
          transition={{ duration: 0.4, type: "spring", bounce: 0, opacity: { duration: 0.3 } }}
          className="flex justify-end w-full overflow-hidden"
        >
          <div className="bg-primary-container text-on-primary-container px-4 py-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-sm text-sm mb-4">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AIBubble({
  children,
  showAvatar = true,
  delay = 0,
}: {
  children: React.ReactNode;
  showAvatar?: boolean;
  delay?: number;
}) {
  const [show, setShow] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return;
    const timer = setTimeout(() => setShow(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, height: 0 }}
          animate={{ opacity: 1, scale: 1, height: "auto" }}
          transition={{ duration: 0.4, type: "spring", bounce: 0, opacity: { duration: 0.3 } }}
          className="flex justify-start w-full gap-2 overflow-hidden"
        >
          <div
            className={cn(
              "w-8 h-8 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0 mt-1",
              !showAvatar && "invisible"
            )}
          >
            <Bot className="w-4 h-4 text-on-primary-container" />
          </div>
          <div className="flex flex-col gap-2 max-w-[85%] w-full mb-4">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SystemText({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface-container-lowest text-on-surface px-4 py-3 rounded-2xl rounded-tl-none shadow-sm border border-surface-variant/30 text-sm">
      {children}
    </div>
  );
}


