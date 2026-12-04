import Link from "next/link";
import { ApiKeySettings } from "./ApiKeySettings";
import { Logo } from "./Logo";

const nav = [
  { href: "/#how", label: "運作方式" },
  { href: "/#features", label: "功能" },
  { href: "/#report", label: "面試報告" },
  { href: "/#faq", label: "常見問題" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="glass mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full px-4 sm:px-6">
        <Link href="/" aria-label="Rehearse 首頁">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 text-sm text-ink-soft md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 transition-all hover:bg-white/70 hover:text-accent"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ApiKeySettings />
          <Link
            href="/interview"
            className="btn-candy group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 hover:scale-105"
          >
            開始模擬
            <span className="transition-transform group-hover:rotate-12">♡</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
