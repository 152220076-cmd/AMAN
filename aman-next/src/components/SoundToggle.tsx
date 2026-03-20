"use client";

import { useEffect, useState } from "react";
import { getSfxEnabled, playSfx, setSfxEnabled } from "@/lib/sfx";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setEnabled(getSfxEnabled());
  }, []);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    setSfxEnabled(next);
    if (next) {
      playSfx("tap");
    }
  }

  return (
    <button
      onClick={toggle}
      className="fixed bottom-[94px] right-5 z-50 rounded-full border border-[#d9e6f5] bg-white/95 px-3 py-2 text-xs font-bold text-slate-600 shadow-md backdrop-blur transition duration-300 hover:-translate-y-0.5"
      aria-label="Toggle sound effect"
      type="button"
    >
      {enabled ? "🔊 SFX" : "🔇 SFX"}
    </button>
  );
}
