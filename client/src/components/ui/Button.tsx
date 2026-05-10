import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "danger" | "accent" | "join" | "castVote";

const base =
  "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-night-bg disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white shadow-sm hover:bg-primary-hover focus-visible:ring-primary-muted",
  outline:
    "border border-night-border bg-transparent text-night-fg hover:bg-night-surface focus-visible:ring-primary-muted",
  danger: "bg-danger text-white hover:bg-red-700 focus-visible:ring-red-400",
  accent: "bg-doctor text-white shadow-sm hover:opacity-90 focus-visible:ring-doctor-light",
  join: "bg-doctor text-white shadow-sm hover:opacity-90 focus-visible:ring-doctor-light",
  castVote: "bg-[#BA7517] text-white shadow-sm hover:opacity-90 focus-visible:ring-vote",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function Button({ variant = "primary", className = "", children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
