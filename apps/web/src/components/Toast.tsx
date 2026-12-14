"use client";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export interface Toast { id: number; msg: string }

export function ToastStack({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-[90] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4 md:bottom-6" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            className="glass pointer-events-auto flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium shadow-glass">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden />
            {t.msg}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
