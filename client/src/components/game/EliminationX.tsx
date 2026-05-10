import { motion } from "framer-motion";

export function EliminationX() {
  return (
    <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full text-red-500">
      <motion.path
        d="M20 20 L80 80 M80 20 L20 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.45 }}
      />
    </svg>
  );
}
