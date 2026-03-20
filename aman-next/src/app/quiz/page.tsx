"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getQuiz, submitQuiz } from "@/lib/api";
import { ConfettiBurst } from "@/components/ConfettiBurst";
import { MobileShell } from "@/components/MobileShell";
import { playSfx } from "@/lib/sfx";

type QItem = {
  id: number;
  question: string;
  options: string[];
};

type Result = {
  score: number;
  correctCount: number;
  total: number;
  details: Array<{
    id: number;
    question: string;
    chosen: string;
    correct: string;
    explanation: string;
    isCorrect: boolean;
  }>;
};

export default function QuizPage() {
  const [questions, setQuestions] = useState<QItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("aman_token");
    if (!token) {
      window.location.href = "/";
      return;
    }

    getQuiz(token)
      .then((res) => {
        if (!res.quizEnabled) {
          alert("Quiz masih dikunci. Kamu harus selesaikan semua materi dulu ya.");
          window.location.href = "/materi";
          return;
        }
        setQuestions(res.questions);
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const doneCount = useMemo(() => Object.keys(answers).length, [answers]);

  const reward = useMemo(() => {
    if (!result) return null;
    if (result.score >= 85) return { label: "Gold", icon: "🥇", accent: "text-amber-600", card: "from-[#fff6d8] to-[#ffe9ac]" };
    if (result.score >= 65) return { label: "Silver", icon: "🥈", accent: "text-slate-600", card: "from-[#f4f7fb] to-[#e4ebf4]" };
    return { label: "Bronze", icon: "🥉", accent: "text-orange-700", card: "from-[#ffeedd] to-[#ffd6b0]" };
  }, [result]);

  async function handleSubmit() {
    const token = localStorage.getItem("aman_token");
    if (!token) return;
    if (doneCount !== questions.length) {
      setError("Isi semua jawaban dulu ya ✨");
      playSfx("error");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      const res = await submitQuiz(token, answers);
      setResult(res);
      playSfx(res.score >= 80 ? "result" : "success");
    } catch (err) {
      playSfx("error");
      setError(err instanceof Error ? err.message : "Submit gagal");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <MobileShell active="/quiz">
      <ConfettiBurst triggerKey={result ? `${result.score}-${result.correctCount}` : "idle"} enabled={Boolean(result && result.score >= 80)} />

      <header className="soft-card animate-fade-up px-4 py-4">
        <h1 className="title-display text-2xl font-bold">Quiz Pemahaman</h1>
        <p className="mt-1 text-sm text-slate-600">Jawab 10 soal, nanti langsung keluar nilai dan pembahasannya.</p>
      </header>

      {loading ? <p className="mt-4 text-sm text-slate-500">Loading soal...</p> : null}
      {error ? <p className="mt-2 text-sm font-semibold text-rose-500">{error}</p> : null}

      {!loading && !result ? (
        <section className="mt-4 space-y-3">
          {questions.map((q, idx) => (
            <article key={q.id} className="soft-card animate-fade-up p-4" style={{ animationDelay: `${(idx + 1) * 70}ms` }}>
              <h2 className="font-bold">{idx + 1}. {q.question}</h2>
              <div className="mt-3 space-y-2">
                {q.options.map((opt) => {
                  const checked = answers[q.id] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                        playSfx("tap");
                      }}
                      className={`w-full rounded-2xl border px-3 py-2 text-left text-sm transition duration-300 hover:-translate-y-0.5 ${
                        checked
                          ? "border-[#7ab6ff] bg-[#d9ebff] font-bold text-[#275ea8]"
                          : "border-[#d9e6f5] bg-white text-slate-700"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full rounded-2xl bg-[#7ab6ff] px-4 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0 disabled:opacity-60"
          >
            {submitting ? "Mengoreksi..." : `Kirim Jawaban (${doneCount}/${questions.length})`}
          </button>
        </section>
      ) : null}

      {result ? (
        <section className="mt-4 space-y-3">
          <article className="soft-card animate-pop-in p-4 text-center">
            <p className="animate-pulse-soft text-5xl">🏆</p>
            <h2 className="title-display mt-1 text-2xl font-bold">Skor Kamu: {result.score}</h2>
            <p className="text-sm text-slate-600">Benar {result.correctCount} dari {result.total} soal</p>
            {result.score >= 80 ? (
              <p className="mt-1 text-sm font-semibold text-emerald-600">Mantap, nilaimu tinggi. Confetti time!</p>
            ) : null}
            {reward ? (
              <div className={`animate-fade-up mt-3 rounded-2xl bg-gradient-to-r ${reward.card} p-3`}>
                <p className="text-3xl">{reward.icon}</p>
                <p className={`text-sm font-bold ${reward.accent}`}>Reward Tier: {reward.label}</p>
              </div>
            ) : null}
            <Link href="/leaderboard" className="mt-3 inline-block rounded-2xl bg-[#c8f0dc] px-4 py-2 font-bold text-[#2a7648] transition duration-300 hover:-translate-y-0.5">
              Lihat Peringkat
            </Link>
          </article>

          {result.details.map((d, idx) => (
            <article key={d.id} className="soft-card animate-fade-up p-4" style={{ animationDelay: `${(idx + 1) * 60}ms` }}>
              <p className="text-xs font-bold text-slate-500">Soal {idx + 1}</p>
              <h3 className="mt-1 font-bold">{d.question}</h3>
              <p className="mt-2 text-sm text-slate-600">Jawaban kamu: <span className="font-semibold">{d.chosen}</span></p>
              <p className="text-sm text-slate-600">Jawaban benar: <span className="font-semibold">{d.correct}</span></p>
              <p className={`mt-2 text-sm font-bold ${d.isCorrect ? "text-emerald-600" : "text-rose-500"}`}>
                {d.isCorrect ? "Benar" : "Belum tepat"}
              </p>
              <p className="mt-1 rounded-xl bg-[#f8fbff] p-2 text-sm text-slate-700">Pembahasan: {d.explanation}</p>
            </article>
          ))}
        </section>
      ) : null}
    </MobileShell>
  );
}
