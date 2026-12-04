"use client";

import { useEffect, useRef, useState } from "react";
import { Mascot } from "@/components/Mascot";
import { API_KEY_HEADER, getApiKey, maskKey, openSettings, useApiKey } from "@/lib/apiKey";
import {
  DEFAULT_QUESTIONS,
  MAX_QUESTIONS,
  MIN_QUESTIONS,
  type Feedback,
  type InterviewResponse,
  type Turn,
} from "@/lib/interview";

type Stage = "setup" | "interview" | "done";

const QUESTION_OPTIONS = Array.from(
  { length: MAX_QUESTIONS - MIN_QUESTIONS + 1 },
  (_, i) => MIN_QUESTIONS + i,
);

// 把【範例：…】標成螢光，提醒使用者要換成自己的經驗
function highlightPlaceholders(text: string) {
  return text.split(/(【範例：[^】]*】)/g).map((part, i) =>
    part.startsWith("【範例：") ? (
      <mark key={i} className="mx-0.5 rounded-md bg-[#ffe9a8] px-1 text-ink">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function scoreLabel(score: number) {
  if (score >= 85) return { text: "本喵認定的好主人", sub: "可以帶本喵回家了！", face: "ฅ^•ﻌ•^ฅ" };
  if (score >= 70) return { text: "合格主人候選", sub: "再多努力一點，本喵就跟你走", face: "(=^•ω•^=)" };
  if (score >= 50) return { text: "見習主人", sub: "本喵還在觀察你喔", face: "(=•ω•=)?" };
  return { text: "還不能當本喵的主人", sub: "回去練習再來找本喵吧", face: "(=；ω；=)" };
}

function ScoreRing({ score }: { score: number }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <div className="float relative h-40 w-40 shrink-0">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={score >= 70 ? "#7fe0c8" : "#ff9ec7"} />
            <stop offset="100%" stopColor={score >= 70 ? "#6fb9ee" : "#9b7cf0"} />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r={r} fill="rgba(255,255,255,0.7)" stroke="#fde9f2" strokeWidth="12" />
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke="url(#ring)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - score / 100)}
          className="transition-[stroke-dashoffset] duration-1000"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-display text-5xl font-semibold leading-none text-accent">{score}</div>
          <div className="mt-1 font-display text-[11px] tracking-widest text-ink-soft">/ 100</div>
        </div>
      </div>
      <span className="twinkle absolute -right-1 top-2 text-xl text-butter">★</span>
    </div>
  );
}

function LoadingDots() {
  return (
    <span className="flex gap-1">
      {["bg-[#ff9ec7]", "bg-[#b49cff]", "bg-[#7fe0c8]"].map((c, d) => (
        <span key={d} className={`h-2 w-2 animate-bounce rounded-full ${c}`} style={{ animationDelay: `${d * 120}ms` }} />
      ))}
    </span>
  );
}

export function InterviewApp() {
  const [stage, setStage] = useState<Stage>("setup");
  const [jobDescription, setJobDescription] = useState("");
  const [totalQuestions, setTotalQuestions] = useState(DEFAULT_QUESTIONS);
  const [history, setHistory] = useState<Turn[]>([]);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const apiKey = useApiKey();

  const answered = history.filter((t) => t.role === "candidate").length;
  const asked = history.filter((t) => t.role === "interviewer").length;

  useEffect(() => {
    if (stage !== "setup") bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [history, feedback, loading, stage]);

  async function ask(nextHistory: Turn[]) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json", [API_KEY_HEADER]: getApiKey() },
        body: JSON.stringify({ jobDescription, totalQuestions, history: nextHistory }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "發生錯誤");
      const result = data as InterviewResponse;
      if (result.type === "question") {
        setHistory([...nextHistory, { role: "interviewer", content: result.question }]);
      } else {
        setFeedback(result.feedback);
        setStage("done");
      }
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "發生錯誤");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function start() {
    if (!jobDescription.trim()) return;
    if (!getApiKey()) {
      openSettings();
      return;
    }
    setStage("interview");
    setHistory([]);
    setFeedback(null);
    const ok = await ask([]);
    if (!ok) setStage("setup");
  }

  async function submitAnswer() {
    const text = answer.trim();
    if (!text || loading) return;
    const next: Turn[] = [...history, { role: "candidate", content: text }];
    setHistory(next);
    setAnswer("");
    const ok = await ask(next);
    if (!ok) {
      // 失敗時還原，讓使用者可以重送
      setHistory(history);
      setAnswer(text);
    }
  }

  function restart() {
    setStage("setup");
    setHistory([]);
    setAnswer("");
    setFeedback(null);
    setError("");
  }

  const errorBox = error && (
    <p className="rounded-3xl border-2 border-white bg-accent-soft/90 px-5 py-3 text-sm text-ink shadow-sm">
      <span className="mr-1.5">(=´•ω•`=)</span>
      {error}
    </p>
  );

  /* ---------- 設定 ---------- */
  if (stage === "setup") {
    return (
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-16">
          <div className="rise flex items-center gap-3">
            <Mascot className="h-12 w-12" />
            <span className="glass rounded-3xl rounded-bl-md px-4 py-2 text-sm text-ink-soft">
              喵～想當本喵的主人？先過我這關！
            </span>
          </div>
          <h1 className="rise mt-6 font-display text-4xl leading-tight sm:text-5xl" style={{ animationDelay: "60ms" }}>
            今天要練習哪個職位？<span className="twinkle text-butter">★</span>
          </h1>
          <p className="rise mt-4 max-w-xl leading-7 text-ink-soft" style={{ animationDelay: "120ms" }}>
            貼上職缺描述，本喵會依照內容出題與追問，結束後告訴你夠不夠格當我的主人，並附上每一題的示範回答。
          </p>

          <div className="glass-strong rise mt-10 rounded-[2.25rem] p-6 sm:p-8" style={{ animationDelay: "180ms" }}>
            <div className="flex items-baseline justify-between">
              <label htmlFor="jd" className="font-display text-lg">
                <span className="mr-1.5 text-accent">✎</span>職缺描述
              </label>
              <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-display text-xs text-ink-soft">
                {jobDescription.length} / 5000
              </span>
            </div>
            <textarea
              id="jd"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={9}
              maxLength={5000}
              placeholder={"例如：\n前端工程師｜熟悉 React、TypeScript，有 2 年以上 SPA 開發經驗，重視效能優化與團隊協作。"}
              className="mt-3 w-full resize-y rounded-3xl border-2 border-white bg-white/60 p-5 text-[15px] leading-7 outline-none transition-all placeholder:text-ink-soft/50 focus:border-[#ffb3d1] focus:bg-white/90 focus:shadow-[0_0_0_5px_rgba(255,179,209,0.35)]"
            />

            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-lg">
                  <span className="mr-1.5 text-lilac">✿</span>題數
                </span>
                <span className="rounded-full bg-lilac-soft px-2.5 py-0.5 text-xs text-lilac">約 {totalQuestions * 2} 分鐘</span>
              </div>
              <div role="radiogroup" aria-label="題數" className="mt-3 flex flex-wrap gap-2">
                {QUESTION_OPTIONS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={totalQuestions === n}
                    onClick={() => setTotalQuestions(n)}
                    className={`h-11 w-11 rounded-2xl font-display text-lg transition-all duration-200 ${
                      totalQuestions === n
                        ? "btn-candy scale-110 -rotate-6"
                        : "border-2 border-white bg-white/60 text-ink-soft hover:-translate-y-0.5 hover:bg-white hover:text-accent"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white/60 px-4 py-3 text-sm">
              <span className="text-ink-soft">
                OpenAI API Key：
                {apiKey === null ? (
                  "讀取中…"
                ) : apiKey ? (
                  <span className="text-moss">
                    ✓ 已設定 <code className="font-mono">{maskKey(apiKey)}</code>
                  </span>
                ) : (
                  <span className="text-accent">尚未設定，本喵沒辦法出題喵</span>
                )}
              </span>
              <button
                type="button"
                onClick={openSettings}
                className="rounded-full bg-accent-soft px-4 py-1.5 text-accent transition-colors hover:bg-accent hover:text-white"
              >
                {apiKey ? "更換 Key" : "設定 Key"}
              </button>
            </div>

            <div className="mt-6 flex flex-col-reverse items-stretch gap-4 border-t-2 border-dashed border-[#f4d5e5] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-ink-soft">題目與建議由 AI 產生，僅供練習參考。</p>
              <button
                onClick={start}
                disabled={!jobDescription.trim() || loading}
                className="btn-candy group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold transition-transform hover:-translate-y-1 hover:scale-[1.03] disabled:pointer-events-none disabled:opacity-40 disabled:grayscale-[40%]"
              >
                {apiKey === "" ? "先設定 API Key" : "開始面試"}
                <span className="transition-transform group-hover:rotate-12 group-hover:scale-125">♡</span>
              </button>
            </div>
          </div>

          {error && <div className="mt-6">{errorBox}</div>}
        </div>
      </main>
    );
  }

  /* ---------- 面試中 / 結果 ---------- */
  return (
    <main className="flex-1">
      {/* 進度列 */}
      <div className="sticky top-[5.25rem] z-30 px-3 sm:px-5">
        <div className="glass mx-auto flex max-w-3xl items-center gap-4 rounded-full px-5 py-2.5">
          <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 font-display text-xs font-semibold tracking-wider text-accent">
            {stage === "done" ? "面試結束 ✿" : `Q ${Math.max(asked, 1)} / ${totalQuestions}`}
          </span>
          <div className="flex flex-1 gap-1.5">
            {QUESTION_OPTIONS.slice(0, totalQuestions).map((n) => (
              <span
                key={n}
                className={`h-2.5 flex-1 rounded-full transition-all duration-500 ${
                  n <= answered
                    ? "bg-gradient-to-r from-[#7fe0c8] to-[#6fb9ee]"
                    : n === answered + 1 && stage !== "done"
                      ? "animate-pulse bg-gradient-to-r from-[#ff9ec7] to-[#b49cff]"
                      : "bg-white/80"
                }`}
              />
            ))}
          </div>
          <button
            onClick={restart}
            className="shrink-0 rounded-full px-3 py-1 text-sm text-ink-soft transition-colors hover:bg-white/80 hover:text-accent"
          >
            重新開始
          </button>
        </div>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-5 px-5 py-10 sm:px-8">
        <details className="glass rounded-3xl px-5 py-3 text-sm">
          <summary className="cursor-pointer text-ink-soft">
            <span className="mr-1 text-accent">✎</span>職缺描述
          </summary>
          <p className="mt-2 whitespace-pre-wrap leading-6 text-ink-soft">{jobDescription}</p>
        </details>

        {history.map((t, i) => {
          const isQ = t.role === "interviewer";
          const qNo = history.slice(0, i + 1).filter((h) => h.role === "interviewer").length;
          return isQ ? (
            <div key={i} className="rise flex gap-3">
              <Mascot className="mt-1 h-11 w-11" />
              <div className="glass-strong max-w-[85%] rounded-[1.75rem] rounded-tl-md px-5 py-4">
                <div className="mb-1 font-display text-[11px] font-semibold tracking-widest text-accent">
                  喵喵面試官 · 第 {qNo} 題 ✿
                </div>
                <p className="whitespace-pre-wrap text-[15px] leading-7">{t.content}</p>
              </div>
            </div>
          ) : (
            <div
              key={i}
              className="rise ml-auto max-w-[85%] rounded-[1.75rem] rounded-tr-md bg-gradient-to-br from-[#ff9ec7] to-[#b49cff] px-5 py-4 text-white shadow-[0_14px_30px_-14px_rgba(155,124,240,0.8)] ring-2 ring-white/60"
            >
              <div className="mb-1 font-display text-[11px] font-semibold tracking-widest text-white/80">主人候選人 ♡</div>
              <p className="whitespace-pre-wrap text-[15px] leading-7">{t.content}</p>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-3 text-sm text-ink-soft">
            <Mascot className="h-11 w-11" />
            <span className="glass inline-flex items-center gap-3 rounded-full px-4 py-2.5">
              <LoadingDots />
              {answered >= totalQuestions ? "本喵正在寫你的主人資格報告…… φ(=•ω•=)" : "本喵思考中…… (=•ω•=)?"}
            </span>
          </div>
        )}

        {errorBox}

        {stage === "interview" && !loading && history.length > 0 && (
          <div className="glass-strong sticky bottom-4 mt-4 rounded-[2rem] p-3">
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) submitAnswer();
              }}
              rows={4}
              maxLength={3000}
              autoFocus
              placeholder="輸入你的回答……試著給出具體的例子與成果 ✿"
              className="w-full resize-none bg-transparent px-3 py-2 text-[15px] leading-7 outline-none placeholder:text-ink-soft/50"
            />
            <div className="flex items-center justify-between px-2">
              <span className="rounded-full bg-white/70 px-2.5 py-1 font-display text-[11px] text-ink-soft">
                Ctrl + Enter 送出
              </span>
              <button
                onClick={submitAnswer}
                disabled={!answer.trim()}
                className="btn-candy group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 hover:scale-105 disabled:pointer-events-none disabled:opacity-40"
              >
                送出回答
                <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
              </button>
            </div>
          </div>
        )}

        {stage === "done" && feedback && (
          <section className="rise mt-8 flex flex-col gap-6">
            <div className="glass-strong overflow-hidden rounded-[2.25rem]">
              <div className="flex flex-col items-center gap-8 p-8 sm:flex-row">
                <ScoreRing score={feedback.score} />
                <div className="text-center sm:text-left">
                  <p className="text-xs tracking-[0.2em] text-lilac">主人資格評估 · {scoreLabel(feedback.score).sub}</p>
                  <h2 className="mt-1 font-display text-3xl">
                    {scoreLabel(feedback.score).text}
                    <span className="ml-2 text-lg text-accent">{scoreLabel(feedback.score).face}</span>
                  </h2>
                  {feedback.summary && <p className="mt-3 leading-7 text-ink-soft">{feedback.summary}</p>}
                </div>
              </div>
              <div className="grid gap-4 p-4 pt-0 sm:grid-cols-2">
                <div className="rounded-3xl bg-moss-soft/70 p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#7fe0c8] to-[#34a596] text-[11px] text-white">
                      ✓
                    </span>
                    本喵喜歡的地方
                  </h3>
                  <ul className="mt-4 space-y-3 text-[15px] leading-7 text-ink">
                    {feedback.strengths.map((s, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-moss">✿</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl bg-accent-soft/70 p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#ff9ec7] to-[#ec5c99] text-[11px] text-white">
                      ↗
                    </span>
                    本喵希望你改進的
                  </h3>
                  <ul className="mt-4 space-y-3 text-[15px] leading-7 text-ink">
                    {feedback.improvements.map((s, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-accent">♡</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {feedback.reviews.length > 0 && (
              <div>
                <h2 className="font-display text-2xl">
                  逐題檢討 <span className="text-accent">✿</span>
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  標示 <mark className="rounded-md bg-[#ffe9a8] px-1">【範例：…】</mark> 的內容是 AI 補上的假設，請換成你自己的真實經驗。
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  {feedback.reviews.map((r, i) => (
                    <details
                      key={i}
                      open={i === 0}
                      className="glass group rounded-[2rem] transition-all open:bg-white/70"
                    >
                      <summary className="flex cursor-pointer list-none items-start gap-4 p-6">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#ffd1e4] to-[#e3d8ff] font-display text-lg font-semibold text-accent ring-2 ring-white">
                          {i + 1}
                        </span>
                        <span className="flex-1 pt-1.5 font-display leading-7">{r.question}</span>
                        <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent transition-transform duration-300 group-open:rotate-[135deg]">
                          +
                        </span>
                      </summary>
                      <div className="flex flex-col gap-4 px-6 pb-6">
                        <div className="rounded-3xl bg-white/80 p-4">
                          <div className="font-display text-[10px] font-semibold tracking-widest text-ink-soft">YOUR ANSWER</div>
                          <p className="mt-1 whitespace-pre-wrap text-[15px] leading-7">{r.answer}</p>
                        </div>
                        {r.comment && (
                          <p className="rounded-3xl bg-accent-soft/70 px-4 py-3 text-[15px] leading-7 text-ink">
                            <span className="mr-1 text-accent">✎</span>
                            {r.comment}
                          </p>
                        )}
                        {r.betterAnswer && (
                          <div className="rounded-3xl bg-moss-soft/80 p-5">
                            <div className="font-display text-[10px] font-semibold tracking-widest text-moss">
                              BETTER ANSWER · 比較好的回答方式 ✿
                            </div>
                            <p className="mt-2 whitespace-pre-wrap text-[15px] leading-7">
                              {highlightPlaceholders(r.betterAnswer)}
                            </p>
                          </div>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={restart}
              className="btn-candy group mx-auto mt-4 inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold transition-transform hover:-translate-y-1 hover:scale-105"
            >
              再練一場
              <span className="transition-transform group-hover:rotate-12 group-hover:scale-125">♡</span>
            </button>
          </section>
        )}

        <div ref={bottomRef} />
      </div>
    </main>
  );
}
