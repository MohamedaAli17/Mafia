import type { InputHTMLAttributes } from "react";

export function Input({ className = "", ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-lg border border-night-border bg-night-card px-3 py-2 text-sm text-night-fg outline-none ring-primary/30 placeholder:text-muted focus:border-primary focus:ring-2 ${className}`.trim()}
      {...rest}
    />
  );
}
