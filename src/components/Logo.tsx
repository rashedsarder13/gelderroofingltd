type Props = { tone?: "light" | "dark"; className?: string };

/** Roof-pitch mark with a chimney stack — a simple, ownable symbol for the brand. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className={className} fill="none">
      <rect x="29" y="8" width="6" height="11" fill="currentColor" className="text-copper-500" />
      <path
        d="M4 27 22 10l18 17"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="square"
        className="text-copper-500"
      />
      <path d="M11 34 22 24l11 10" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}

export function Logo({ tone = "light", className = "" }: Props) {
  const text = tone === "light" ? "text-white" : "text-ink-900";
  const sub = tone === "light" ? "text-white/60" : "text-ink-500";
  return (
    <span className={`inline-flex items-center gap-3 ${text} ${className}`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="display text-[1.4rem] font-extrabold tracking-[0.04em] uppercase">Gelder</span>
        <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.32em] uppercase ${sub}`}>
          Roofing Ltd
        </span>
      </span>
    </span>
  );
}
