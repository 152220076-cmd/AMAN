"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getPublicContent, getState, MaterialItem, UserState } from "@/lib/api";
import { materials as fallbackMaterials, YOUTUBE_URL as fallbackYoutubeUrl } from "@/lib/content";
import { MobileShell } from "@/components/MobileShell";

export default function DashboardPage() {
  const [state, setState] = useState<UserState | null>(null);
  const [error, setError] = useState("");
  const [materials, setMaterials] = useState<MaterialItem[]>(fallbackMaterials as MaterialItem[]);
  const [youtubeUrl, setYoutubeUrl] = useState(fallbackYoutubeUrl);

  useEffect(() => {
    const token = localStorage.getItem("aman_token");
    if (!token) {
      window.location.href = "/";
      return;
    }

    getState(token)
      .then(setState)
      .catch((err: Error) => setError(err.message));

    getPublicContent()
      .then((res) => {
        setMaterials(res.materials);
        setYoutubeUrl(res.youtubeUrl);
      })
      .catch(() => {
        // fallback ke konten lokal jika API konten belum siap
      });
  }, []);

  const completion = useMemo(() => {
    if (!state) return 0;
    return Math.round((state.materials.completedIds.length / state.materials.total) * 100);
  }, [state]);

  const embedId = useMemo(() => {
    try {
      return new URL(youtubeUrl).searchParams.get("v") ?? "OxiwR2dRAw";
    } catch {
      return "OxiwR2dRAw";
    }
  }, [youtubeUrl]);

  return (
    <MobileShell active="/dashboard">
      <header className="soft-card animate-fade-up flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-sm text-slate-500">Selamat datang</p>
          <h1 className="title-display text-2xl font-bold">{state?.user.name ?? "Teman Aman"} 🦖</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin" className="rounded-xl border border-[#d9e6f5] bg-white px-2 py-1 text-xs font-bold text-slate-600">
            Admin
          </Link>
          <div className="animate-pulse-soft rounded-2xl bg-[#d9ebff] px-3 py-2 text-sm font-bold text-[#275ea8]">{state?.user.points ?? 0} pts</div>
        </div>
      </header>

      {error ? <p className="mt-3 text-sm font-semibold text-rose-500">{error}</p> : null}

      <section className="mt-4 soft-card animate-fade-up anim-delay-1 p-4">
        <h2 className="title-display text-2xl font-bold">Tentang AMAN</h2>
        <p className="mt-2 text-sm text-slate-600">
          AMAN adalah ruang belajar singkat dan praktis tentang anti kekerasan seksual. Flow-nya dibuat step-by-step:
          pahami materi dulu, lanjut kuis, lalu naik di leaderboard.
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#edf4fe]">
          <div className="h-full rounded-full bg-[#7ab6ff]" style={{ width: `${completion}%` }} />
        </div>
        <p className="mt-2 text-xs font-semibold text-slate-500">Progress materi: {completion}%</p>
      </section>

      <section className="mt-4 soft-card animate-fade-up anim-delay-2 p-4">
        <h3 className="text-lg font-bold">Video Utama</h3>
        <p className="text-sm text-slate-500">Tonton dulu biar makin kebayang.</p>
        <div className="mt-3 overflow-hidden rounded-2xl border border-[#d9e6f5]">
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube.com/embed/${embedId}?start=2`}
            title="Video edukasi AMAN"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <a className="mt-2 inline-block text-xs font-semibold text-[#275ea8] underline" href={youtubeUrl} target="_blank" rel="noreferrer">
          Buka di YouTube
        </a>
      </section>

      <section className="mt-4 soft-card animate-fade-up anim-delay-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Mulai Belajar</h3>
          <span className="rounded-full bg-[#ffe4ce] px-3 py-1 text-xs font-bold text-[#9a5e2b]">{materials.length} Materi</span>
        </div>
        <p className="mt-2 text-sm text-slate-600">Selesaikan semua materi, baru quiz terbuka otomatis.</p>
        <div className="mt-3 grid grid-cols-1 gap-2">
          {materials.slice(0, 3).map((item) => (
            <div key={item.id} className="rounded-2xl border border-[#d9e6f5] bg-[#f8fbff] px-3 py-2 text-sm">
              {item.id}. {item.title}
            </div>
          ))}
        </div>
        <Link href="/materi" className="mt-4 inline-block w-full rounded-2xl bg-[#7ab6ff] px-4 py-3 text-center font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-95">
          Lanjut ke Materi
        </Link>
      </section>
    </MobileShell>
  );
}
