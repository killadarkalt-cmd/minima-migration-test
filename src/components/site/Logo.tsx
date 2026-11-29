import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect x="3" y="3" width="26" height="26" rx="8" className="fill-primary" />
      <path
        d="M10 21V11l6 6 6-6v10"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ to = "/", className }: { to?: "/" | "/app"; className?: string }) {
  return (
    <Link
      to={to}
      className={cn("inline-flex items-center gap-2.5 rounded-md", className)}
      aria-label="MINIMA"
    >
      <LogoMark />
      <span className="tracking-brand text-sm font-semibold text-foreground" dir="ltr">
        MINIMA
      </span>
    </Link>
  );
}
