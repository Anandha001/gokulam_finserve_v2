"use client";

import { useEffect, type ReactNode, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_LUXURY } from "@/components/ui/MotionPrimitives";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  titleId?: string;
  ariaLabel?: string;
  id?: string;
  maxWidth?: "sm" | "xl";
  topAccentColor?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
  children: ReactNode;
}

const MAX_WIDTHS = {
  sm: "max-w-sm",
  xl: "max-w-xl",
} as const;

/**
 * Accessible slide-over drawer. Locks background scroll, closes on Escape or backdrop click,
 * restores clean compositor-only slide animation, and moves initial focus when provided.
 */
export function Drawer({
  open,
  onClose,
  titleId,
  ariaLabel,
  id,
  maxWidth = "xl",
  topAccentColor,
  initialFocusRef,
  className = "",
  children,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => initialFocusRef?.current?.focus(), 60);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, initialFocusRef]);

  return (
    <AnimatePresence>
      {open ? (
        <div key="drawer-root" id={id} className={`fixed inset-0 z-[70] ${className}`}>
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="absolute inset-0 cursor-pointer bg-navy-deep/70 backdrop-blur-[3px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-label={titleId ? undefined : ariaLabel}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: EASE_LUXURY }}
            className={`absolute inset-y-0 right-0 flex w-full ${MAX_WIDTHS[maxWidth]} flex-col overflow-y-auto bg-canvas shadow-[-32px_0_72px_-24px_rgba(6,19,38,0.55)]`}
          >
            {topAccentColor ? (
              <div
                aria-hidden="true"
                className="h-1.5 w-full shrink-0"
                style={{ backgroundColor: topAccentColor }}
              />
            ) : null}
            {children}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
