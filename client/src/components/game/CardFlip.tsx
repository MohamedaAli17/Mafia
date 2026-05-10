import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function CardFlip({ faceUp, front, back }: { faceUp: boolean; front: ReactNode; back: ReactNode }) {
  return (
    <div className="relative h-48 w-full max-w-sm [perspective:1000px]">
      <motion.div
        className="relative h-full w-full"
        animate={{ rotateY: faceUp ? 0 : 180 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center rounded-xl border border-night-border bg-night-card [backface-visibility:hidden]"
          style={{ transform: "rotateY(0deg)" }}
        >
          {front}
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center rounded-xl border border-night-border bg-night-bg [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          {back}
        </div>
      </motion.div>
    </div>
  );
}
