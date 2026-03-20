"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export function ConfettiBurst({ triggerKey, enabled }: { triggerKey: string; enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;

    const defaults = {
      spread: 70,
      ticks: 90,
      gravity: 0.95,
      scalar: 0.95,
      startVelocity: 36,
      zIndex: 1500,
    };

    confetti({
      ...defaults,
      particleCount: 90,
      origin: { x: 0.18, y: 0.58 },
      colors: ["#7ab6ff", "#c8f0dc", "#ffe4ce", "#efe3ff", "#ffffff"],
    });
    confetti({
      ...defaults,
      particleCount: 90,
      origin: { x: 0.82, y: 0.58 },
      colors: ["#7ab6ff", "#c8f0dc", "#ffe4ce", "#efe3ff", "#ffffff"],
    });
  }, [enabled, triggerKey]);

  return null;
}
