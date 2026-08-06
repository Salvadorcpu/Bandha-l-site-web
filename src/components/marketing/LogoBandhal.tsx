type LogoBandhalProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function LogoBandhal({ tone = "dark", className = "" }: LogoBandhalProps) {
  const textTone = tone === "dark" ? "text-bandhal-text" : "text-white";
  const accentTone = tone === "dark" ? "text-bandhal-primary" : "text-bandhal-accent";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] bg-bandhal-primary font-display text-sm font-bold text-white">
        BL
      </span>
      <span className={`font-display text-lg font-bold tracking-tight ${textTone}`}>
        Bandha<span className={accentTone}>&apos;L</span> Business
      </span>
    </span>
  );
}
