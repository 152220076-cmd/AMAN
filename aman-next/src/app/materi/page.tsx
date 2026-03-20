"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPublicContent, getState, MaterialItem } from "@/lib/api";
import { materials as fallbackMaterials } from "@/lib/content";
import { MobileShell } from "@/components/MobileShell";

export default function MateriPage() {
  const [completed, setCompleted] = useState<number[]>([]);
  const [materials, setMaterials] = useState<MaterialItem[]>(fallbackMaterials as MaterialItem[]);
  const completedCount = completed.length;

  useEffect(() => {
    const token = localStorage.getItem("aman_token");
    if (!token) {
      window.location.href = "/";
      return;
    }
    getState(token)
      .then((res) => setCompleted(res.materials.completedIds))
      .catch(() => {
        window.location.href = "/";
      });

    getPublicContent()
      .then((res) => setMaterials(res.materials))
      .catch(() => {
        // fallback ke konten lokal
      });
  }, []);

  return (
    <MobileShell active="/materi">
      <header className="soft-card animate-fade-up px-4 py-4">
        <h1 className="title-display text-2xl font-bold">Materi AMAN</h1>
        <p className="mt-1 text-sm text-slate-600">Pelajari berurutan. Setelah semua materi selesai, kuis terbuka.</p>

        <div className="mt-4 rounded-2xl border border-[#d9e6f5] bg-[#f8fbff] p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Progress Belajar</span>
            <span>{completedCount}/{materials.length}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#e8f1ff]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7ab6ff] to-[#9dd0ff] transition-all duration-700"
              style={{ width: `${Math.round((completedCount / Math.max(materials.length, 1)) * 100)}%` }}
            />
          </div>

          <div className="mt-3 grid grid-cols-9 gap-1">
            {materials.map((item) => {
              const done = completed.includes(item.id);
              return (
                <div
                  key={`timeline-${item.id}`}
                  className={`h-6 w-full rounded-full border text-center text-[10px] font-bold leading-6 transition duration-500 ${
                    done
                      ? "animate-pop-in border-[#7ab6ff] bg-[#d9ebff] text-[#275ea8]"
                      : "border-[#d9e6f5] bg-white text-slate-400"
                  }`}
                >
                  {item.id}
                </div>
              );
            })}
          </div>
        </div>
      </header>

      <section className="mt-4 space-y-3">
        {materials.map((item) => {
          const done = completed.includes(item.id);
          return (
            <Link
              key={item.id}
              href={`/materi/${item.id}`}
              className="soft-card animate-fade-up block px-4 py-4 transition duration-300 hover:-translate-y-0.5"
              style={{ animationDelay: `${item.id * 60}ms` }}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">{item.id}. {item.title}</h2>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${done ? "bg-[#c8f0dc] text-[#2a7648]" : "bg-[#efe3ff] text-[#62517f]"}`}>
                  {done ? "Selesai" : "Belum"}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
            </Link>
          );
        })}
      </section>
    </MobileShell>
  );
}
