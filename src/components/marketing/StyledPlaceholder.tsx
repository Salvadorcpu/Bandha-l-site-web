type StyledPlaceholderProps = {
  label: string;
  className?: string;
  tone?: "light" | "dark";
};

export function StyledPlaceholder({ label, className = "", tone = "light" }: StyledPlaceholderProps) {
  const wrapperTone =
    tone === "dark"
      ? "border-white/10 bg-white/[0.03]"
      : "bg-placeholder-hatch border-bandhal-border";
  const badgeTone =
    tone === "dark"
      ? "bg-[rgba(10,23,48,0.7)] border-white/10 text-slate-400"
      : "bg-bandhal-surface border-bandhal-border text-bandhal-muted";

  return (
    <div
      className={`flex items-center justify-center rounded-2xl border ${wrapperTone} ${className}`}
    >
      <span
        className={`rounded-full border px-3 py-1.5 font-mono text-xs ${badgeTone}`}
      >
        {label}
      </span>
    </div>
  );
}
