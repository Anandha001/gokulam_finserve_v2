"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Signature private-banking easing curve: confident start, whisper-soft settle. */
export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

/** Snappy damped spring for shared-layout pills, tabs, and underlines. */
export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.8,
} as const;

/** Scroll-triggered entrance wrapper using `amount: "some"` so tall blocks never stall at opacity 0. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}) {
  const offset =
    direction === "up"
      ? { y, x: 0 }
      : direction === "down"
        ? { y: -y, x: 0 }
        : direction === "left"
          ? { x: y, y: 0 }
          : direction === "right"
            ? { x: -y, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Staggers direct StaggerItem children smoothly into view. */
export function StaggerGroup({
  children,
  className = "",
  stagger = 0.06,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: EASE_LUXURY },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smoothly interpolates numeric KPI values whenever `value` changes.
 * Renders the exact formatted target on SSR and initial hydration so there is zero mismatch.
 */
export function AnimatedNumber({
  value,
  format,
  className = "",
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const motionVal = useMotionValue(value);
  const springVal = useSpring(motionVal, { stiffness: 210, damping: 28, mass: 0.7 });
  const [display, setDisplay] = useState(() => format(value));
  const formatRef = useRef(format);
  const mountedRef = useRef(false);

  useEffect(() => {
    formatRef.current = format;
  }, [format]);

  useEffect(() => {
    const unsubscribe = springVal.on("change", (latest) => {
      setDisplay(formatRef.current(latest));
    });
    return unsubscribe;
  }, [springVal]);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      motionVal.jump(value);
      setDisplay(formatRef.current(value));
      return;
    }
    if (prefersReduced) {
      motionVal.jump(value);
      springVal.jump(value);
      setDisplay(formatRef.current(value));
      return;
    }
    motionVal.set(value);
  }, [value, prefersReduced, motionVal, springVal]);

  return <span className={className}>{display}</span>;
}

/** Hairline 2px brushed-gold reading progress indicator fixed at the top of the viewport. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] bg-[linear-gradient(90deg,#9A6E1C_0%,#C6922E_45%,#E3B857_100%)]"
    />
  );
}
