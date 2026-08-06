import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "primary-on-dark" | "secondary-on-dark";

type CommonProps = {
  variant?: Variant;
  fullWidthOnMobile?: boolean;
  children: ReactNode;
  className?: string;
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-sm px-5 py-3.5 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-bandhal-primary text-white shadow-[0_12px_26px_-10px_rgba(15,118,110,0.9)] hover:bg-bandhal-primary-dark hover:-translate-y-0.5",
  secondary:
    "bg-bandhal-surface text-bandhal-text border border-bandhal-border hover:border-bandhal-primary hover:text-bandhal-primary-dark",
  ghost: "text-bandhal-primary hover:gap-3",
  "primary-on-dark":
    "bg-bandhal-accent text-white shadow-[0_12px_26px_-10px_rgba(194,65,12,0.9)] hover:bg-bandhal-accent-dark hover:-translate-y-0.5",
  "secondary-on-dark":
    "bg-white/[0.07] text-white border border-white/[0.16] hover:bg-white/[0.13] hover:-translate-y-0.5",
};

type LinkButtonProps = CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "className" | "children"
  >;

type NativeButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & { href?: undefined };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", fullWidthOnMobile, children, className = "", ...rest } = props;
  const widthClass = fullWidthOnMobile ? "w-full sm:w-auto justify-center" : "";
  const classes = `${baseClasses} ${variantClasses[variant]} ${widthClass} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<LinkButtonProps, keyof CommonProps>;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as Omit<NativeButtonProps, keyof CommonProps>)}>
      {children}
    </button>
  );
}
