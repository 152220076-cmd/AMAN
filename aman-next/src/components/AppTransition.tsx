"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

function getTransitionPreset(pathname: string) {
  if (pathname.startsWith("/leaderboard")) {
    return {
      initial: { opacity: 0, y: 20, scale: 0.985 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: -8, scale: 0.99 },
      transition: { duration: 0.4, ease: [0.2, 0.9, 0.2, 1] as [number, number, number, number] },
    };
  }

  if (pathname.startsWith("/materi")) {
    return {
      initial: { opacity: 0, x: 18 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -16 },
      transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    };
  }

  if (pathname.startsWith("/quiz")) {
    return {
      initial: { opacity: 0, y: 12, scale: 0.992 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: -10, scale: 0.992 },
      transition: { duration: 0.3, ease: [0.25, 0.8, 0.25, 1] as [number, number, number, number] },
    };
  }

  return {
    initial: { opacity: 0, y: 14, scale: 0.995 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 0.995 },
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  };
}

export function AppTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const preset = getTransitionPreset(pathname);

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={preset.initial}
        animate={preset.animate}
        exit={preset.exit}
        transition={preset.transition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
