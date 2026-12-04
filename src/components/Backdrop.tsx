// 全站固定背景：漂浮的色塊 + 飄落的櫻花瓣（數值固定，避免 hydration 不一致）
const petals = [
  { left: 4, delay: 0, fall: 14, sway: 3.2, size: 1 },
  { left: 14, delay: 6, fall: 18, sway: 4.1, size: 0.8 },
  { left: 23, delay: 2.5, fall: 16, sway: 3.6, size: 1.2 },
  { left: 35, delay: 9, fall: 20, sway: 4.4, size: 0.9 },
  { left: 46, delay: 4, fall: 15, sway: 3.0, size: 1.1 },
  { left: 57, delay: 11, fall: 19, sway: 3.8, size: 0.7 },
  { left: 66, delay: 1.5, fall: 17, sway: 4.6, size: 1 },
  { left: 75, delay: 7.5, fall: 21, sway: 3.3, size: 1.3 },
  { left: 84, delay: 3, fall: 16, sway: 4.0, size: 0.85 },
  { left: 93, delay: 10, fall: 18, sway: 3.5, size: 1 },
];

export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="blob -left-24 top-10 h-96 w-96 bg-[#ffb3d1]" />
      <div className="blob right-[-6rem] top-1/3 h-[28rem] w-[28rem] bg-[#cdbbff]" style={{ animationDelay: "-6s" }} />
      <div className="blob bottom-[-8rem] left-1/4 h-96 w-96 bg-[#b5ecdf]" style={{ animationDelay: "-12s" }} />
      <div className="blob right-1/4 top-[-6rem] h-72 w-72 bg-[#ffe7a3]" style={{ animationDelay: "-3s", opacity: 0.35 }} />
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            scale: p.size,
            animationDuration: `${p.fall}s, ${p.sway}s`,
            animationDelay: `-${p.delay}s, 0s`,
          }}
        />
      ))}
    </div>
  );
}
