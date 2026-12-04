import Link from "next/link";
import { Logo } from "./Logo";

const columns = [
  {
    title: "產品",
    links: [
      { href: "/interview", label: "開始模擬面試" },
      { href: "/#how", label: "運作方式" },
      { href: "/#features", label: "功能" },
    ],
  },
  {
    title: "資源",
    links: [
      { href: "/#report", label: "面試報告範例" },
      { href: "/#faq", label: "常見問題" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="glass mx-auto max-w-6xl rounded-[2.5rem]">
        <div className="grid gap-12 px-7 py-14 sm:px-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-7 text-ink-soft">
              在真正的面試之前，先通過喵喵面試官的考驗。依職缺出題、即時追問，結束後告訴你夠不夠格當牠的主人，並附上每一題的示範回答。
            </p>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-xs font-semibold tracking-[0.2em] text-accent">✿ {c.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-ink-soft transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/80">
          <div className="flex flex-col gap-2 px-7 py-5 text-xs text-ink-soft sm:flex-row sm:justify-between sm:px-10">
            <span>© 2026 Rehearse ♡ 喵喵面試官</span>
            <span>題目與建議由 AI 產生，僅供練習參考。</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
