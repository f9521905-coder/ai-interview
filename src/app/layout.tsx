import type { Metadata } from "next";
import { Fredoka, Huninn, Quicksand } from "next/font/google";
import { Backdrop } from "@/components/Backdrop";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

// 英文數字：圓潤的 Quicksand（內文）與 Fredoka（標題）
const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

// 中文：粉圓體（字檔大，不預載，由瀏覽器按需下載）
const huninn = Huninn({
  variable: "--font-huninn",
  weight: "400",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Rehearse — AI 面試模擬器",
    template: "%s · Rehearse",
  },
  description: "貼上職缺描述，喵喵面試官依職缺出題、追問，最後告訴你夠不夠格當牠的主人，並附上每一題的示範回答。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${quicksand.variable} ${fredoka.variable} ${huninn.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Backdrop />
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
