"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { completeMaterial, getPublicContent, MaterialItem } from "@/lib/api";
import { materials as fallbackMaterials } from "@/lib/content";
import { MobileShell } from "@/components/MobileShell";

export default function MateriDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [materials, setMaterials] = useState<MaterialItem[]>(fallbackMaterials as MaterialItem[]);

  const materialId = Number(params.id);
  const current = useMemo(() => materials.find((m) => m.id === materialId), [materialId, materials]);

  useEffect(() => {
    getPublicContent()
      .then((res) => setMaterials(res.materials))
      .catch(() => {
        // fallback ke konten lokal
      });
  }, []);

  if (!current) {
    return (
      <MobileShell active="/materi">
        <p className="text-center text-sm font-semibold text-rose-500">Materi tidak ditemukan.</p>
      </MobileShell>
    );
  }

  async function handleNext() {
    const token = localStorage.getItem("aman_token");
    if (!token) {
      router.push("/");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await completeMaterial(token, materialId);
      if (materialId < materials.length) {
        router.push(`/materi/${materialId + 1}`);
      } else if (res.availableQuiz) {
        router.push("/quiz");
      } else {
        router.push("/materi");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan progres");
    } finally {
      setLoading(false);
    }
  }

  return (
    <MobileShell active="/materi">
      <article className="soft-card animate-fade-up px-4 py-4">
        <p className="text-xs font-bold uppercase tracking-wide text-[#275ea8]">Materi {current.id} / {materials.length}</p>
        <h1 className="title-display mt-1 text-2xl font-bold">{current.title}</h1>
        <p className="mt-2 text-sm text-slate-600">{current.summary}</p>

        <div className="mt-4 space-y-3">
          {current.body.map((line, idx) => (
            <p
              key={line}
              className="animate-fade-up rounded-2xl border border-[#d9e6f5] bg-[#f8fbff] px-3 py-3 text-sm leading-relaxed text-slate-700"
              style={{ animationDelay: `${(idx + 1) * 70}ms` }}
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-6 flex gap-2">
          <Link href="/materi" className="w-1/3 rounded-2xl border border-[#d9e6f5] px-3 py-3 text-center text-sm font-bold text-slate-700 transition duration-300 hover:-translate-y-0.5">
            Daftar
          </Link>
          <button
            onClick={handleNext}
            disabled={loading}
            className="w-2/3 rounded-2xl bg-[#7ab6ff] px-3 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0 disabled:opacity-60"
          >
            {loading ? "Menyimpan..." : current.id === materials.length ? "Selesai & Mulai Quiz" : "Selesai & Next"}
          </button>
        </div>
        {error ? <p className="mt-2 text-sm font-semibold text-rose-500">{error}</p> : null}
      </article>
    </MobileShell>
  );
}
