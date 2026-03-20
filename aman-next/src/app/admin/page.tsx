"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { adminLogin, getAdminContent, getAdminOverview, MaterialItem, saveAdminContent } from "@/lib/api";
import { MobileShell } from "@/components/MobileShell";

type Overview = {
  totalUsers: number;
  totalAttempts: number;
  averageScore: number;
  completionRate: number;
  newestUsers: Array<{ name: string; created_at: string }>;
};

type AdminQuestion = {
  id: number;
  question: string;
  options: string[];
  correct: string;
  explanation: string;
};

export default function AdminPage() {
  const [adminToken, setAdminToken] = useState("");
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [materialsJson, setMaterialsJson] = useState("[]");
  const [questionsJson, setQuestionsJson] = useState("[]");
  const [overview, setOverview] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [info, setInfo] = useState("");

  useEffect(() => {
    const storedToken = localStorage.getItem("aman_admin_token") ?? "";
    if (!storedToken) {
      return;
    }
    setAdminToken(storedToken);
  }, []);

  useEffect(() => {
    if (!adminToken) return;

    Promise.all([getAdminOverview(adminToken), getAdminContent(adminToken)])
      .then(([overviewRes, contentRes]) => {
        setOverview(overviewRes);
        setYoutubeUrl(contentRes.youtubeUrl);
        setMaterialsJson(JSON.stringify(contentRes.materials, null, 2));
        setQuestionsJson(JSON.stringify(contentRes.questions, null, 2));
        setError("");
      })
      .catch((err: Error) => {
        setError(err.message);
        localStorage.removeItem("aman_admin_token");
        setAdminToken("");
      });
  }, [adminToken]);

  const isLoggedIn = useMemo(() => adminToken !== "", [adminToken]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setInfo("");

    try {
      const res = await adminLogin(username.trim(), password);
      localStorage.setItem("aman_admin_token", res.adminToken);
      setAdminToken(res.adminToken);
      setPassword("");
      setInfo("Login admin berhasil");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login admin gagal");
    }
  }

  async function handleSave() {
    setError("");
    setInfo("");
    if (!adminToken) {
      setError("Silakan login admin dulu");
      return;
    }

    try {
      setSaving(true);
      const materials = JSON.parse(materialsJson) as MaterialItem[];
      const questions = JSON.parse(questionsJson) as AdminQuestion[];

      const res = await saveAdminContent(adminToken, {
        youtubeUrl,
        materials,
        questions,
      });

      setYoutubeUrl(res.youtubeUrl);
      setMaterialsJson(JSON.stringify(res.materials, null, 2));
      setQuestionsJson(JSON.stringify(res.questions, null, 2));
      setInfo("Konten berhasil disimpan");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan konten");
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("aman_admin_token");
    setAdminToken("");
    setOverview(null);
    setInfo("Logout admin berhasil");
  }

  return (
    <MobileShell active="/admin">
      <header className="soft-card animate-fade-up px-4 py-4">
        <h1 className="title-display text-2xl font-bold">Admin Panel</h1>
        <p className="text-sm text-slate-600">Login admin untuk kelola konten AMAN.</p>
      </header>

      {error ? <p className="mt-3 text-sm font-semibold text-rose-500">{error}</p> : null}
      {info ? <p className="mt-2 text-sm font-semibold text-emerald-600">{info}</p> : null}

      {!isLoggedIn ? (
        <form onSubmit={handleLogin} className="mt-4 soft-card p-4">
          <h2 className="font-bold">Login Admin</h2>
          <p className="mt-1 text-xs text-slate-500">Default: admin / admin123</p>
          <div className="mt-3 space-y-2">
            <input
              className="w-full rounded-xl border border-[#d9e6f5] bg-white px-3 py-2 text-sm"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              className="w-full rounded-xl border border-[#d9e6f5] bg-white px-3 py-2 text-sm"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="mt-3 w-full rounded-xl bg-[#7ab6ff] px-4 py-2 font-bold text-white">
            Masuk Admin
          </button>
        </form>
      ) : null}

      {isLoggedIn ? (
        <>
          <section className="mt-4 grid grid-cols-2 gap-2">
            <article className="soft-card animate-fade-up anim-delay-1 p-3">
              <p className="text-xs text-slate-500">Total User</p>
              <p className="text-2xl font-bold">{overview?.totalUsers ?? 0}</p>
            </article>
            <article className="soft-card animate-fade-up anim-delay-2 p-3">
              <p className="text-xs text-slate-500">Percobaan Quiz</p>
              <p className="text-2xl font-bold">{overview?.totalAttempts ?? 0}</p>
            </article>
            <article className="soft-card animate-fade-up anim-delay-3 p-3">
              <p className="text-xs text-slate-500">Rata-rata Skor</p>
              <p className="text-2xl font-bold">{overview?.averageScore ?? 0}</p>
            </article>
            <article className="soft-card animate-fade-up anim-delay-4 p-3">
              <p className="text-xs text-slate-500">Materi Selesai</p>
              <p className="text-2xl font-bold">{overview?.completionRate ?? 0}%</p>
            </article>
          </section>

          <section className="mt-4 soft-card p-4">
            <h2 className="font-bold">Edit Konten Website</h2>
            <label className="mt-3 block text-xs font-semibold text-slate-500">Link YouTube</label>
            <input
              className="mt-1 w-full rounded-xl border border-[#d9e6f5] bg-white px-3 py-2 text-sm"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
            />

            <label className="mt-3 block text-xs font-semibold text-slate-500">JSON Materi</label>
            <textarea
              className="mt-1 h-48 w-full rounded-xl border border-[#d9e6f5] bg-white px-3 py-2 font-mono text-xs"
              value={materialsJson}
              onChange={(e) => setMaterialsJson(e.target.value)}
            />

            <label className="mt-3 block text-xs font-semibold text-slate-500">JSON Soal Quiz</label>
            <textarea
              className="mt-1 h-56 w-full rounded-xl border border-[#d9e6f5] bg-white px-3 py-2 font-mono text-xs"
              value={questionsJson}
              onChange={(e) => setQuestionsJson(e.target.value)}
            />

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="rounded-xl bg-[#7ab6ff] px-4 py-2 font-bold text-white disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : "Simpan Konten"}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl border border-[#d9e6f5] bg-white px-4 py-2 font-bold text-slate-700"
              >
                Logout
              </button>
            </div>
          </section>

          <section className="mt-4 soft-card animate-fade-up anim-delay-4 p-4">
            <h2 className="font-bold">User Terbaru</h2>
            <div className="mt-2 space-y-2">
              {(overview?.newestUsers ?? []).map((u, idx) => (
                <div
                  key={`${u.name}-${u.created_at}`}
                  className="animate-fade-up flex items-center justify-between rounded-xl bg-[#f8fbff] px-3 py-2 text-sm"
                  style={{ animationDelay: `${(idx + 1) * 60}ms` }}
                >
                  <span>{u.name}</span>
                  <span className="text-slate-500">{u.created_at}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </MobileShell>
  );
}
