"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type RevealTag = "div" | "nav" | "article" | "figure";
type RevealVariant = "fadeUp" | "fadeLeft" | "fadeRight" | "scaleUp";

const variants: Record<RevealVariant, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -32 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  },
};

interface ScrollRevealProps {
  as?: RevealTag;
  variant?: RevealVariant;
  className?: string;
  children?: ReactNode;
  delay?: number;
  once?: boolean;
  immediate?: boolean;
  "aria-label"?: string;
  role?: string;
}

/**
 * Reveal an existing layout element on scroll without changing its DOM tag.
 * Interactive previews use once=true so their contents stay visible after use.
 */
export function ScrollReveal({
  as = "div",
  variant = "fadeUp",
  className,
  children,
  delay = 0,
  once = false,
  immediate = false,
  ...attributes
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();
  const [hasFocus, setHasFocus] = useState(false);
  const MotionTag = motion[as] as typeof motion.div;
  const showAlways = Boolean(reducedMotion || hasFocus || immediate);

  return (
    <MotionTag
      {...attributes}
      className={className}
      data-nw-reveal={variant}
      variants={variants[variant]}
      initial={reducedMotion ? false : "hidden"}
      animate={showAlways ? "visible" : undefined}
      whileInView={showAlways ? undefined : "visible"}
      viewport={{ once, amount: 0.12 }}
      transition={{
        duration: reducedMotion || hasFocus ? 0 : 0.65,
        delay: reducedMotion || hasFocus ? 0 : delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      onFocusCapture={() => setHasFocus(true)}
    >
      {children}
    </MotionTag>
  );
}
