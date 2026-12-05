"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

/**
 * Small, one-time scroll reveal. The content is server-rendered (so it is
 * in the HTML for crawlers) and appears instantly with reduced motion.
 */
export function Reveal({
  as = "div",
  delay = 0,
  y = 18,
  children,
  ...props
}: HTMLMotionProps<"div"> & { as?: "div" | "li"; delay?: number; y?: number }) {
  const reduced = useReducedMotion();
  const Component = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  return (
    <Component
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Component>
  );
}
