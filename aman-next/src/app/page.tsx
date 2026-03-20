"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/api";

export default function Home() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Isi nama dulu ya ✨");
      return;
    }

    try {
      setLoading(true);
      const res = await login(name.trim());
      localStorage.setItem("aman_token", res.token);
      localStorage.setItem("aman_name", res.user.name);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mobile-shell flex flex-col items-center justify-center px-5 pb-8 pt-5">
      <div className="animate-pop-in w-full max-w-sm rounded-[2rem] border border-[#d9e6f5] bg-white p-5 shadow-xl">
        <p className="animate-fade-up text-right text-sm font-semibold text-slate-400">AMAN</p>
        <div className="animate-fade-up anim-delay-1 mt-2 rounded-3xl bg-[#d9ebff] px-4 py-6 text-center">
          <p className="animate-float-soft text-6xl">🦕</p>
          <h1 className="title-display mt-3 text-4xl font-bold text-slate-800">Hai, Pejuang Aman!</h1>
          <p className="mt-2 text-sm text-slate-600">
            Belajar anti kekerasan seksual dengan cara santai, jelas, dan aman.
          </p>
        </div>

        <form className="animate-fade-up anim-delay-2 mt-6 space-y-3" onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold text-slate-700" htmlFor="name">
            Siapa namamu?
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Nabila"
            className="w-full rounded-2xl border border-[#d9e6f5] bg-[#f7fbff] px-4 py-3 outline-none transition duration-300 focus:-translate-y-0.5 focus:border-[#7ab6ff] focus:shadow-[0_8px_20px_rgba(122,182,255,0.18)]"
          />
          {error ? <p className="text-sm font-semibold text-rose-500">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#7ab6ff] px-4 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0 disabled:opacity-70"
          >
            {loading ? "Masuk..." : "Masuk & Mulai"}
          </button>
        </form>
      </div>
    </div>
  );
}
