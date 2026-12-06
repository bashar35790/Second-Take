"use client";

import { motion, useReducedMotion } from "motion/react";

import { EDITORIAL_EASE } from "./Reveal";

type HeadingTag = "h1" | "h2" | "h3";

interface TextRevealProps {
  text: string;
  as?: HeadingTag;
  id?: string;
  mode?: "mount" | "inView";
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
}

export function TextReveal({
  text,
  as: Tag = "h2",
  id,
  mode = "inView",
  delay = 0,
  stagger = 0.055,
  duration = 0.65,
  className,
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const canObserveViewport =
    typeof window === "undefined" || typeof IntersectionObserver !== "undefined";

  if (shouldReduceMotion) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  const words = text.trim().split(/\s+/);
  const useMountMode = mode === "mount" || !canObserveViewport;

  return (
    <Tag id={id} aria-label={text} className={className}>
      {words.map((word, index) => {
        const wordTransition = {
          duration,
          delay: delay + index * stagger,
          ease: EDITORIAL_EASE,
        };

        return (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom"
          >
            {useMountMode ? (
              <motion.span
                data-motion-reveal=""
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: "0%" }}
                transition={wordTransition}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
            ) : (
              <motion.span
                data-motion-reveal=""
                initial={{ opacity: 0, y: "100%" }}
                whileInView={{ opacity: 1, y: "0%" }}
                viewport={{ once: true, margin: "0px 0px -36px 0px" }}
                transition={wordTransition}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
            )}
            {index < words.length - 1 ? "\u00A0" : null}
          </span>
        );
      })}
    </Tag>
  );
}
