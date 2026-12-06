"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";

import { EDITORIAL_EASE } from "@/components/motion/Reveal";

let hasCompletedInitialRender = false;

export default function SiteTemplate({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const isRouteNavigation =
    typeof window !== "undefined" && hasCompletedInitialRender;

  useEffect(() => {
    hasCompletedInitialRender = true;
  }, []);

  if (shouldReduceMotion || !isRouteNavigation) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      data-motion-reveal=""
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
