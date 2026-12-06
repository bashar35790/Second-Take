"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

import { EDITORIAL_EASE } from "./Reveal";

interface RevealStaggerProps {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  mode?: "mount" | "inView";
  className?: string;
}

interface RevealStaggerItemProps {
  children: ReactNode;
  y?: number;
  duration?: number;
  className?: string;
}

const itemVariants: Variants = {
  hidden: ({ y }: { y: number }) => ({
    opacity: 0,
    y,
  }),
  visible: ({ duration }: { duration: number }) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration,
      ease: EDITORIAL_EASE,
    },
  }),
};

export function RevealStagger({
  children,
  staggerDelay = 0.09,
  delayChildren = 0,
  mode = "inView",
  className,
}: RevealStaggerProps) {
  const shouldReduceMotion = useReducedMotion();
  const canObserveViewport =
    typeof window === "undefined" || typeof IntersectionObserver !== "undefined";

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  if (mode === "mount" || !canObserveViewport) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -48px 0px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealStaggerItem({
  children,
  y = 12,
  duration = 0.65,
  className,
}: RevealStaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-motion-reveal=""
      variants={itemVariants}
      custom={{ y, duration }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
