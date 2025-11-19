"use client";

import { cn } from "../../lib/utils";
import { motion } from "framer-motion";

interface AnimatedGradientProps {
  className?: string;
  children?: React.ReactNode;
}

export function AnimatedGradient({
  className,
  children,
}: AnimatedGradientProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 0% 0%, #0ea5e9 0%, transparent 50%)",
            "radial-gradient(circle at 100% 100%, #a855f7 0%, transparent 50%)",
            "radial-gradient(circle at 100% 0%, #ef4444 0%, transparent 50%)",
            "radial-gradient(circle at 0% 100%, #10b981 0%, transparent 50%)",
            "radial-gradient(circle at 0% 0%, #0ea5e9 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      {children}
    </div>
  );
}

export default AnimatedGradient;
