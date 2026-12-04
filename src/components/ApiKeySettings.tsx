"use client";

import { useEffect, useRef, useState } from "react";
import { maskKey, onOpenSettings, setApiKey, useApiKey } from "@/lib/apiKey";
import { Mascot } from "./Mascot";

// 導覽列上的「設定」按鈕 + 設定 API Key 的對話框
export function ApiKeySettings() {
  const apiKey = useApiKey();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState("");
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);

  function open() {
    setDraft("");
    setShow(false);
    setSaved(false);
    dialogRef.current?.showModal();
  }

  // 其他元件（例如面試頁）可以呼叫 openSettings() 打開這個對話框
  useEffect(() => onOpenSettings(open), []);

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setApiKey(draft);
    setDraft("");
    setSaved(true);
    setTimeout(() => dialogRef.current?.close(), 700);
  }

  function clear() {
    setApiKey("");
    setSaved(false);
  }

  const hasKey = Boolean(apiKey);
  const draftLooksWrong = draft.trim() !== "" && !draft.trim().startsWith("sk-");

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="設定 OpenAI API Key"
        className="glass relative grid h-10 w-10 place-items-center rounded-full text-lg text-ink-soft transition-all hover:rotate-45 hover:text-accent"
      >
        ⚙
        {apiKey !== null && (
          <span
            className={`absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full ring-2 ring-white ${
              hasKey ? "bg-moss" : "animate-pulse bg-accent"
            }`}
          />
        )}
      </button>

      <dialog
        ref={dialogRef}
        className="glass-strong m-auto w-[min(92vw,30rem)] rounded-[2rem] p-0 text-ink backdrop:bg-[#4a3356]/25 backdrop:backdrop-blur-sm"
      >
        <form onSubmit={save} className="p-7">
          <div className="flex items-center gap-3">
            <Mascot className="h-12 w-12" />
            <div>
              <h2 className="font-display text-xl">設定 OpenAI API Key</h2>
              <p className="text-sm text-ink-soft">本喵要用你的 Key 才能出題喵～</p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-white/70 px-4 py-3 text-sm">
            目前狀態：
            {hasKey ? (
              <span className="text-moss">
                ✓ 已設定 <code className="font-mono">{maskKey(apiKey!)}</code>
              </span>
            ) : (
              <span className="text-accent">尚未設定</span>
            )}
          </div>

          <label htmlFor="api-key" className="mt-5 block font-display">
            {hasKey ? "換一把新的 Key" : "貼上你的 API Key"}
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="api-key"
              type={show ? "text" : "password"}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="sk-..."
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 rounded-2xl border-2 border-white bg-white/70 px-4 py-3 font-mono text-sm outline-none transition-all focus:border-[#ffb3d1] focus:bg-white"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="shrink-0 rounded-2xl bg-white/70 px-3 text-sm text-ink-soft hover:text-accent"
            >
              {show ? "隱藏" : "顯示"}
            </button>
          </div>
          {draftLooksWrong && <p className="mt-2 text-xs text-accent">OpenAI 的 Key 通常是 sk- 開頭，確認一下有沒有貼錯喵？</p>}

          <ul className="mt-5 space-y-1.5 text-xs leading-5 text-ink-soft">
            <li>✿ Key 只存在這個瀏覽器（localStorage），不會存在我們的伺服器。</li>
            <li>✿ 每次面試時，Key 會經過我們的伺服器轉送給 OpenAI，費用由你的 OpenAI 帳號支付。</li>
            <li>
              ✿ 還沒有 Key？到{" "}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline underline-offset-2"
              >
                OpenAI 後台
              </a>{" "}
              建立一把。
            </li>
            <li>✿ 在公用電腦上用完，記得按「清除 Key」。</li>
          </ul>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            {hasKey ? (
              <button type="button" onClick={clear} className="text-sm text-ink-soft underline underline-offset-4 hover:text-accent">
                清除 Key
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="rounded-full bg-white/70 px-5 py-2.5 text-sm text-ink-soft hover:text-ink"
              >
                關閉
              </button>
              <button
                type="submit"
                disabled={!draft.trim()}
                className="btn-candy rounded-full px-6 py-2.5 text-sm font-semibold transition-transform hover:scale-105 disabled:pointer-events-none disabled:opacity-40"
              >
                {saved ? "已儲存 ♡" : "儲存"}
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
}
