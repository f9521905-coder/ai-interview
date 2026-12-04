// 面試官吉祥物：一隻戴蝴蝶結的小貓
export function Mascot({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ffd1e4] to-[#e3d8ff] shadow-[0_6px_16px_-6px_rgba(236,92,153,0.6)] ring-2 ring-white ${className}`}
    >
      <svg viewBox="0 0 40 40" className="h-[78%] w-[78%]">
        <path d="M8 16 L10 5 L17 11 Z" fill="#fff" stroke="#4a3356" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M32 16 L30 5 L23 11 Z" fill="#fff" stroke="#4a3356" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M11 9.5 L12 7 L14.5 10 Z" fill="#ffb3d1" />
        <ellipse cx="20" cy="22" rx="13" ry="11" fill="#fff" stroke="#4a3356" strokeWidth="1.6" />
        <circle cx="15" cy="21" r="1.7" fill="#4a3356" />
        <circle cx="25" cy="21" r="1.7" fill="#4a3356" />
        <ellipse cx="12" cy="25" rx="2.4" ry="1.4" fill="#ffb3d1" />
        <ellipse cx="28" cy="25" rx="2.4" ry="1.4" fill="#ffb3d1" />
        <path d="M18 25 Q20 27 22 25" fill="none" stroke="#4a3356" strokeWidth="1.4" strokeLinecap="round" />
        {/* 蝴蝶結 */}
        <path d="M24 10 L29 7 L29 13 Z M24 10 L19.5 7.5 L20 12.5 Z" fill="#ec5c99" />
        <circle cx="24" cy="10" r="1.6" fill="#ff8cbc" />
      </svg>
    </span>
  );
}
