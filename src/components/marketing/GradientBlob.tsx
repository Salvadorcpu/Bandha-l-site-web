type GradientBlobProps = {
  color: "primary" | "accent" | "dev" | "marketing" | "commerce" | "services";
  className?: string;
  animation?: "float" | "float-2";
};

const colorMap = {
  primary: "#0F766E",
  accent: "#C2410C",
  dev: "#9F1239",
  marketing: "#CA8A04",
  commerce: "#4D7C0F",
  services: "#78716C",
};

export function GradientBlob({ color, className = "", animation = "float" }: GradientBlobProps) {
  const animationClass = animation === "float" ? "motion-safe:animate-bb-float" : "motion-safe:animate-bb-float-2";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${animationClass} ${className}`}
      style={{
        background: `radial-gradient(circle, ${colorMap[color]}, transparent 68%)`,
      }}
    />
  );
}
