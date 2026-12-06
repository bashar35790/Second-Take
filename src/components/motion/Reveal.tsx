"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
  mode?: "mount" | "inView";
  preserveOpacity?: boolean;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  y = 14,
  scale = 1,
  mode = "inView",
  preserveOpacity = false,
  className,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const canObserveViewport =
    typeof window === "undefined" || typeof IntersectionObserver !== "undefined";

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialState = {
    opacity: preserveOpacity ? 1 : 0,
    y,
    scale,
  };

  const targetState = {
    opacity: 1,
    y: 0,
    scale: 1,
  };

  const transition = {
    duration,
    delay,
    ease: EDITORIAL_EASE,
  };

  if (mode === "mount" || !canObserveViewport) {
    return (
      <motion.div
        data-motion-reveal=""
        initial={initialState}
        animate={targetState}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      data-motion-reveal=""
      initial={initialState}
      whileInView={targetState}
      viewport={{ once: true, margin: "0px 0px -48px 0px" }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
