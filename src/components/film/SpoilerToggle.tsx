"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";

import { EDITORIAL_EASE } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

interface SpoilerToggleProps {
  spoilerContent: string;
  className?: string;
}

export function SpoilerToggle({
  spoilerContent,
  className = "",
}: SpoilerToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const panelId = useId();
  const shouldReduceMotion = useReducedMotion();

  if (!spoilerContent.trim()) {
    return null;
  }

  const handleToggle = () => {
    if (isOpen) {
      setIsExiting(true);
      setIsOpen(false);
    } else {
      setIsExiting(false);
      setIsOpen(true);
    }
  };

  return (
    <div className={`space-y-4 ${className}`.trim()}>
      <Button
        variant="secondary"
        size="md"
        className="w-full sm:h-10 sm:w-auto"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleToggle}
      >
        {isOpen ? "Hide spoilers" : "Show spoilers"}
      </Button>

      <div
        id={panelId}
        role="region"
        aria-label="Review spoiler content"
        hidden={!isOpen && !isExiting}
      >
        <AnimatePresence
          initial={false}
          onExitComplete={() => setIsExiting(false)}
        >
          {isOpen ? (
            <motion.div
              key="spoiler-panel"
              initial={
                shouldReduceMotion
                  ? { height: "auto", opacity: 1 }
                  : { height: 0, opacity: 0 }
              }
              animate={{ height: "auto", opacity: 1 }}
              exit={
                shouldReduceMotion
                  ? { height: "auto", opacity: 0 }
                  : { height: 0, opacity: 0 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.42,
                ease: EDITORIAL_EASE,
              }}
              className="overflow-hidden"
            >
              <div className="rounded-sm border border-hairline bg-canvas px-4 py-3 font-sans text-[15px] leading-[1.6] text-primary">
                {spoilerContent}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
