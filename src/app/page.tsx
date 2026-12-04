import Link from "next/link";
import { Mascot } from "@/components/Mascot";

const roles = [
  "前端工程師",
  "後端工程師",
  "產品經理",
  "UI/UX 設計師",
  "資料分析師",
  "行銷企劃",
  "專案經理",
  "業務開發",
  "人資專員",
  "財務分析師",
  "客戶成功經理",
  "DevOps 工程師",
];

const steps = [
  {
    no: "01",
    icon: "✎",
    tint: "from-[#ffd1e4] to-[#ffe9f2]",
    title: "貼上職缺描述",
    body: "把 104、LinkedIn 或公司官網上的 JD 直接貼進來，再選擇想練習幾題（1–10 題）。",
  },
  {
    no: "02",
    icon: "✉",
    tint: "from-[#e3d8ff] to-[#f3eeff]",
    title: "接受喵喵面試官的考驗",
    body: "本喵依照職缺需求出題。回答太籠統？本喵會像真人面試官一樣追問，逼你講出細節。",
  },
  {
    no: "03",
    icon: "★",
    tint: "from-[#c9f1e6] to-[#ebfaf5]",
    title: "領取主人資格報告",
    body: "結束後本喵會給你 0–100 分，告訴你夠不夠格當牠的主人，附上優點、改進方向與每一題的示範回答。",
  },
];

const features = [
  {
    tag: "Tailored",
    emoji: "🎀",
    title: "依職缺量身出題",
    body: "不是題庫抽籤。每一題都根據你貼上的職缺描述，對準這個職位真正在意的能力。",
  },
  {
    tag: "Follow-up",
    emoji: "💬",
    title: "會追問的小貓",
    body: "回答模糊、缺少例子時，本喵會順著你的回答深挖，可愛歸可愛，標準可是很嚴格的喵。",
  },
  {
    tag: "Flexible",
    emoji: "⏰",
    title: "自選題數",
    body: "通勤十分鐘練 2 題，面試前一晚完整跑 10 題，節奏由你決定。",
  },
  {
    tag: "Coaching",
    emoji: "🌸",
    title: "逐題示範回答",
    body: "每一題都附上用 STAR 結構改寫的示範回答，沿用你的經驗，告訴你哪裡可以講得更好。",
  },
];

const faqs = [
  {
    q: "需要註冊或付費嗎？",
    a: "不需要註冊。本站採用自備金鑰（BYOK）：在右上角 ⚙ 貼上你自己的 OpenAI API Key 就能開始，費用由你的 OpenAI 帳號依用量計算，通常一場面試只要幾分錢台幣。",
  },
  {
    q: "我的 API Key 安全嗎？",
    a: "Key 只存在你的瀏覽器（localStorage），我們的伺服器不會儲存它，只在每次面試時拿來轉送給 OpenAI。在公用電腦上使用後，記得到設定按「清除 Key」。",
  },
  {
    q: "可以練習哪些職位？",
    a: "任何職位都可以。只要貼上職缺描述，面試官就會依照內容出題，技術職、商業職、設計職都適用。",
  },
  {
    q: "我的回答會被保存嗎？",
    a: "面試內容只存在你的瀏覽器分頁中，重新整理或離開頁面就會清除。回答會送到 AI 模型以產生題目與評分。",
  },
  {
    q: "示範回答裡的數字可以直接用嗎？",
    a: "不建議。示範回答中標示【範例：…】的部分是 AI 補上的假設內容，請換成你自己真實的經驗與數據。",
  },
];

function Eyebrow({ en }: { en: string }) {
  return (
    <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.15em] text-accent">
      <span className="twinkle">✦</span>
      {en}
    </p>
  );
}

function CandyLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="btn-candy group inline-flex items-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold transition-transform hover:-translate-y-1 hover:scale-[1.03]"
    >
      {children}
      <span className="transition-transform group-hover:translate-x-1 group-hover:rotate-12">♡</span>
    </Link>
  );
}

function HeroMock() {
  return (
    <div className="relative">
      {/* 漂浮的小裝飾 */}
      <span className="float absolute -left-4 -top-8 text-3xl text-accent/70" style={{ animationDelay: "-1s" }}>✿</span>
      <span className="float absolute -right-2 top-1/3 text-2xl text-lilac/80" style={{ animationDelay: "-2.5s" }}>☆</span>
      <span className="float absolute bottom-6 right-10 text-xl text-moss/70">♡</span>

      <div className="glass-strong relative rotate-[1.5deg] rounded-[2rem] p-5">
        <div className="flex items-center justify-between border-b border-white pb-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ffb3d1]" />
            <span className="h-3 w-3 rounded-full bg-[#ffe08a]" />
            <span className="h-3 w-3 rounded-full bg-[#b5ecdf]" />
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 font-display text-[11px] font-semibold tracking-wider text-accent">
            Question 2 / 3
          </span>
        </div>

        <div className="mt-4 space-y-3 pb-12 text-[13px] leading-6">
          <div className="flex gap-2.5">
            <Mascot className="h-9 w-9" />
            <div className="max-w-[85%] rounded-3xl rounded-tl-md bg-white/85 px-4 py-3 shadow-sm">
              <div className="mb-0.5 font-display text-[10px] font-semibold tracking-widest text-accent">
                喵喵面試官 ✿
              </div>
              喵～你說把首頁載入時間降低了？說說看你是怎麼揪出效能瓶頸的，本喵要聽細節！
            </div>
          </div>
          <div className="ml-auto max-w-[85%] rounded-3xl rounded-tr-md bg-gradient-to-br from-[#ff9ec7] to-[#b49cff] px-4 py-3 text-white shadow-[0_10px_24px_-12px_rgba(155,124,240,0.8)]">
            <div className="mb-0.5 font-display text-[10px] font-semibold tracking-widest text-white/75">YOU ♡</div>
            <span className="caret">我先用 Lighthouse 量測，再用 React Profiler 找出重複渲染的元件</span>
          </div>
        </div>
      </div>

      {/* 浮動的分數卡 */}
      <div className="float glass-strong absolute -bottom-20 -left-2 w-52 -rotate-[4deg] rounded-3xl p-4 sm:-left-10">
        <div className="flex items-center justify-between">
          <span className="font-display text-[11px] font-semibold tracking-widest text-ink-soft">SCORE</span>
          <span className="rounded-full bg-moss-soft px-2 py-0.5 text-[10px] text-moss">合格主人 ♡</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1">
          <span className="font-display text-5xl font-semibold leading-none text-accent">82</span>
          <span className="text-xs text-ink-soft">/ 100</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
          <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#7fe0c8] to-[#6fb9ee]" />
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <main>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-32 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="rise">
              <Eyebrow en="AI Mock Interview" />
            </div>
            <h1
              className="rise mt-7 font-display text-[44px] leading-[1.2] tracking-tight sm:text-6xl lg:text-[66px]"
              style={{ animationDelay: "80ms" }}
            >
              想當本喵的主人，
              <br />
              要
              <span className="relative mx-1 inline-block whitespace-nowrap">
                <span className="absolute inset-x-[-6px] bottom-1 -z-10 h-[40%] -rotate-1 rounded-full bg-[#ffd1e4]" />
                <span className="bg-gradient-to-r from-[#ec5c99] to-[#9b7cf0] bg-clip-text text-transparent">確捏</span>
              </span>
          
              <span className="twinkle ml-1 text-butter">★</span>
            </h1>
            <p
              className="rise mt-7 max-w-lg text-lg leading-8 text-ink-soft"
              style={{ animationDelay: "160ms" }}
            >
              想當本喵的主人？先過我這關！貼上職缺描述，喵喵面試官會針對這個職位出題、聽你的回答再追問，最後給你一份「主人資格」評分報告，附上每一題更好的回答方式。
            </p>
            <div
              className="rise mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "240ms" }}
            >
              <CandyLink href="/interview">免費開始模擬面試</CandyLink>
              <Link
                href="#how"
                className="glass rounded-full px-6 py-4 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:text-accent"
              >
                看看怎麼運作 ↓
              </Link>
            </div>
            <div className="rise mt-7 flex flex-wrap gap-2 text-xs" style={{ animationDelay: "320ms" }}>
              {["免註冊", "1–10 題自由選", "約 5 分鐘完成"].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-full px-3 py-1.5 font-medium ${
                    ["bg-accent-soft text-accent", "bg-lilac-soft text-lilac", "bg-moss-soft text-moss"][i]
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rise px-4 sm:px-10 lg:px-0" style={{ animationDelay: "200ms" }}>
            <HeroMock />
          </div>
        </div>
      </section>

      {/* 職位跑馬燈 */}
      <section aria-label="適用職位" className="px-3 sm:px-5">
        <div className="glass mx-auto flex max-w-6xl overflow-hidden rounded-full py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee flex shrink-0 gap-8 pr-8">
            {[...roles, ...roles].map((r, i) => (
              <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-lg text-ink-soft">
                {r}
                <span className={i % 3 === 0 ? "text-accent" : i % 3 === 1 ? "text-lilac" : "text-moss"}>✿</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 運作方式 */}
      <section id="how" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
          <div className="max-w-2xl">
            <Eyebrow en="How it works" />
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              三個步驟，從緊張到篤定 <span className="text-accent">♪</span>
            </h2>
          </div>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.no}
                className={`glass group relative rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-2 hover:rotate-[-0.6deg] ${
                  i === 1 ? "md:mt-6 md:-mb-6" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br ${s.tint} text-2xl text-ink shadow-inner ring-2 ring-white transition-transform group-hover:rotate-12`}
                  >
                    {s.icon}
                  </span>
                  <span className="font-display text-5xl font-semibold text-[#f8c3da] [text-shadow:0_3px_0_#fff]">
                    {s.no}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-xl">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 功能 */}
      <section id="features" className="scroll-mt-24 px-3 sm:px-5">
        <div className="polka relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#ffe1ee]/90 via-[#f1eaff]/90 to-[#dcf5ee]/90 px-6 py-24 ring-2 ring-white sm:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow en="Features" />
              <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
                不只是題庫，
                <br />
                是一隻會思考的小貓面試官。
              </h2>
              <p className="mt-6 max-w-sm leading-7 text-ink-soft">
                本喵讀懂職缺，聽懂你的回答，再用面試官的角度告訴你差在哪裡。表現好，才有資格當本喵的主人。
              </p>
              <div className="float mt-10 hidden items-center gap-3 lg:flex">
                <Mascot className="h-16 w-16" />
                <span className="glass-strong rounded-3xl rounded-bl-md px-4 py-2 text-sm">
                  想當本喵的主人？拿出真本事喵！
                </span>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className={`group rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    i === 3 ? "btn-candy" : "glass-strong"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 font-display text-[11px] font-semibold tracking-[0.15em] ${
                        i === 3 ? "bg-white/25 text-white" : "bg-accent-soft text-accent"
                      }`}
                    >
                      {f.tag}
                    </span>
                    <span className="text-2xl transition-transform group-hover:scale-125 group-hover:rotate-12">
                      {f.emoji}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-xl">{f.title}</h3>
                  <p className={`mt-3 text-[15px] leading-7 ${i === 3 ? "text-white/90" : "text-ink-soft"}`}>
                    {f.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 報告範例 */}
      <section id="report" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-28 sm:px-8 lg:grid-cols-2">
          <div>
            <Eyebrow en="The report" />
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              每一題，都知道
              <br />
              可以怎麼講得更好。
            </h2>
            <p className="mt-6 max-w-md leading-7 text-ink-soft">
              面試結束後，本喵會告訴你夠不夠格當牠的主人：整體評分、優點與改進方向。最重要的是逐題檢討：點出你的回答缺了什麼，並示範一段結構完整的回答。
            </p>
            <ul className="mt-8 space-y-3 text-[15px]">
              {["0–100 整體評分與評語", "條列優點與具體改進建議", "逐題點評 + STAR 結構示範回答"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#7fe0c8] to-[#34a596] text-[11px] text-white shadow-sm">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <span className="absolute -top-4 right-6 z-10 rotate-6 rounded-full bg-butter px-4 py-1.5 font-display text-xs font-semibold tracking-widest text-ink shadow-md">
              ★ Sample
            </span>
            <div className="glass-strong rounded-[2rem] p-7">
              <div className="text-xs text-lilac">第 2 題</div>
              <p className="mt-1 font-display text-lg">遇到查詢變慢時，你會怎麼處理？</p>

              <div className="mt-5 rounded-3xl bg-white/80 p-4">
                <div className="font-display text-[10px] font-semibold tracking-widest text-ink-soft">YOUR ANSWER</div>
                <p className="mt-1 text-sm">我會加索引。</p>
              </div>

              <p className="mt-4 rounded-3xl bg-accent-soft/70 px-4 py-3 text-sm leading-6 text-ink">
                <span className="mr-1 text-accent">✎</span>
                方向是對的喵，但太簡短了：沒說怎麼找到問題，也沒有成果，本喵還不能放心把自己交給你。
              </p>

              <div className="mt-4 rounded-3xl bg-moss-soft/80 p-4">
                <div className="font-display text-[10px] font-semibold tracking-widest text-moss">BETTER ANSWER ✿</div>
                <p className="mt-1 text-sm leading-6">
                  我會先用 <b>EXPLAIN ANALYZE</b> 看執行計畫，確認是全表掃描造成的，再針對常用的篩選欄位建立複合索引。上線後查詢時間從
                  <mark className="mx-0.5 rounded-md bg-[#ffe9a8] px-1 text-ink">【範例：800ms】</mark>降到
                  <mark className="mx-0.5 rounded-md bg-[#ffe9a8] px-1 text-ink">【範例：120ms】</mark>。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-28 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow en="FAQ" />
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">常見問題</h2>
          </div>
          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details key={f.q} className="glass group rounded-3xl px-6 py-5 transition-all open:bg-white/70">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg">
                  <span>
                    <span className="mr-2 text-accent">Q.</span>
                    {f.q}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent transition-transform duration-300 group-open:rotate-[135deg]">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-xl pl-7 leading-7 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-3 pb-20 sm:px-5">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#ff9ec7] via-[#ec5c99] to-[#9b7cf0] px-8 py-20 text-center text-white ring-4 ring-white/70 sm:px-16">
          <div className="polka absolute inset-0 opacity-60 mix-blend-overlay" />
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-xl" />
          <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-[#cdbbff]/40 blur-xl" />
          <span className="float absolute left-[12%] top-10 text-3xl opacity-80">✿</span>
          <span className="float absolute bottom-12 right-[14%] text-2xl opacity-80" style={{ animationDelay: "-2s" }}>★</span>
          <span className="float absolute right-[24%] top-14 text-xl opacity-70" style={{ animationDelay: "-3.5s" }}>♡</span>
          <p className="relative text-sm tracking-[0.3em] text-white/80">本喵在等你喔 ♡</p>
          <h2 className="relative mt-3 font-display text-4xl leading-tight sm:text-6xl">
            下一場面試，
            <br className="sm:hidden" />
            你會準備好。
          </h2>
          <p className="relative mx-auto mt-6 max-w-md leading-7 text-white/90">
            只要一份職缺描述，五分鐘就能完成一次模擬面試，順便看看你能不能成為本喵的主人。
          </p>
          <Link
            href="/interview"
            className="group relative mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-accent shadow-[0_14px_30px_-12px_rgba(80,30,90,0.5)] transition-all hover:-translate-y-1 hover:scale-105"
          >
            立即開始
            <span className="transition-transform group-hover:rotate-12 group-hover:scale-125">♡</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
