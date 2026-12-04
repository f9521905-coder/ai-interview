export function Logo() {
  return (
    <span className="hover-wiggle inline-flex items-center gap-2.5">
      <span
        aria-hidden
        className="relative grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-[#ff8cbc] via-[#ec5c99] to-[#9b7cf0] text-white shadow-[0_8px_18px_-8px_rgba(236,92,153,0.8)] ring-2 ring-white/80"
      >
        <span className="font-display text-lg font-semibold leading-none">R</span>
        <span className="twinkle absolute -right-1.5 -top-1.5 text-sm text-butter drop-shadow">★</span>
      </span>
      <span className="font-display text-[22px] font-semibold leading-none tracking-tight">Rehearse</span>
    </span>
  );
}
