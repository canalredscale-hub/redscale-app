import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const variantMap: Record<Variant, string> = {
  primary:
    "bg-[var(--foreground)] text-[var(--surface)] shadow-[var(--shadow-card)] hover:bg-[var(--accent-strong)]",
  secondary:
    "bg-[var(--accent)] text-white shadow-[var(--shadow-card)] hover:bg-[var(--accent-strong)]",
  ghost:
    "border border-[var(--border)] bg-white/70 text-[var(--foreground)] hover:bg-white",
  danger: "bg-[var(--danger)] text-white hover:bg-[#982e26]",
};

export function buttonStyles(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold tracking-[0.01em] transition duration-200",
    variantMap[variant],
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({ className, variant = "primary", type = "button", ...props }: ButtonProps) {
  return <button className={buttonStyles(variant, className)} type={type} {...props} />;
}
