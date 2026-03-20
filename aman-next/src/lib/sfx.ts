"use client";

export type SfxTone = "tap" | "success" | "error" | "result";

const STORAGE_KEY = "aman_sfx_enabled";

export function getSfxEnabled(): boolean {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(STORAGE_KEY) !== "0";
}

export function setSfxEnabled(enabled: boolean) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
}

function playOscillator(frequency: number, durationMs: number, startAt: number, volume = 0.04) {
  const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;

  const ctx = new Ctx();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + startAt);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startAt);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + startAt + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startAt + durationMs / 1000);

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start(ctx.currentTime + startAt);
  oscillator.stop(ctx.currentTime + startAt + durationMs / 1000 + 0.02);
}

export function playSfx(tone: SfxTone) {
  if (typeof window === "undefined" || !getSfxEnabled()) return;

  if (tone === "tap") {
    playOscillator(520, 80, 0);
    return;
  }

  if (tone === "error") {
    playOscillator(260, 120, 0, 0.045);
    playOscillator(220, 150, 0.08, 0.045);
    return;
  }

  if (tone === "success") {
    playOscillator(520, 90, 0, 0.05);
    playOscillator(660, 120, 0.08, 0.05);
    return;
  }

  playOscillator(420, 100, 0, 0.05);
  playOscillator(560, 120, 0.08, 0.05);
  playOscillator(760, 150, 0.18, 0.05);
}
