"use client";

// BYOK：使用者自己的 OpenAI API Key，只存在瀏覽器的 localStorage
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "rehearse.openaiApiKey";
const CHANGE_EVENT = "rehearse:apikey-change";
const OPEN_EVENT = "rehearse:open-settings";

// 前後端約定的 header 名稱
export const API_KEY_HEADER = "X-OpenAI-Key";

export function getApiKey(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function setApiKey(key: string) {
  const value = key.trim();
  if (value) localStorage.setItem(STORAGE_KEY, value);
  else localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  // storage 事件：其他分頁改了 Key 也會同步
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// 伺服器端渲染時一律視為「尚未讀取」（null），避免 hydration 不一致
export function useApiKey(): string | null {
  return useSyncExternalStore(subscribe, getApiKey, () => null);
}

export function openSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenSettings(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}

export function maskKey(key: string) {
  return key.length <= 10 ? "••••" : `${key.slice(0, 5)}••••${key.slice(-4)}`;
}
