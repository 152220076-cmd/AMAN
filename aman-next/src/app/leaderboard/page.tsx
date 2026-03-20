"use client";

import { useEffect, useState } from "react";
import { getLeaderboard } from "@/lib/api";
import { MobileShell } from "@/components/MobileShell";

type Row = { rank: number; name: string; avatar: string; points: number };

export default function LeaderboardPage() {
  const [top, setTop] = useState<Row[]>([]);
  const [around, setAround] = useState<Row[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("aman_token");
    if (!token) {
      window.location.href = "/";
      return;
    }
    getLeaderboard(token)
      .then((res) => {
        setTop(res.top);
        setAround(res.aroundMe);
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <MobileShell active="/leaderboard">
      <header className="soft-card animate-fade-up px-4 py-4 text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-[#9a5e2b]">November</p>
        <h1 className="title-display text-2xl font-bold">Leaderboard</h1>
      </header>

      {error ? <p className="mt-3 text-sm font-semibold text-rose-500">{error}</p> : null}

      <section className="mt-4 grid grid-cols-3 items-end gap-2">
        {top.slice(0, 3).map((row, idx) => {
          const h = idx === 0 ? "h-36" : idx === 1 ? "h-28" : "h-24";
          const bg = idx === 0 ? "bg-[#c8f0dc]" : idx === 1 ? "bg-[#ffe4ce]" : "bg-[#efe3ff]";
          return (
            <article key={row.rank} className="animate-fade-up text-center" style={{ animationDelay: `${(idx + 1) * 90}ms` }}>
              <p className="animate-float-soft text-3xl">{row.avatar}</p>
              <p className="text-sm font-bold">{row.name}</p>
              <div className={`podium-bar mt-1 rounded-t-2xl ${bg} ${h} p-2`} style={{ animationDelay: `${(idx + 1) * 120}ms` }}>
                <p className="text-xs font-semibold">#{row.rank}</p>
                <p className="mt-1 text-sm font-bold">{row.points} pts</p>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-4 space-y-2">
        {around.map((row, idx) => (
          <article key={`${row.rank}-${row.name}`} className="soft-card animate-fade-up flex items-center justify-between px-4 py-3" style={{ animationDelay: `${(idx + 1) * 70}ms` }}>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-500">#{row.rank}</span>
              <span className="text-2xl">{row.avatar}</span>
              <span className="font-semibold">{row.name}</span>
            </div>
            <span className="rounded-xl bg-[#d9ebff] px-3 py-1 text-sm font-bold text-[#275ea8]">{row.points}</span>
          </article>
        ))}
      </section>
    </MobileShell>
  );
}
