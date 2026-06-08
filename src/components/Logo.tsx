import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
        <path
          d="M24 40C24 40 6 27 6 16.5C6 10.7 10.7 6 16.5 6C20 6 23.1 7.8 24 10.4C24.9 7.8 28 6 31.5 6C37.3 6 42 10.7 42 16.5C42 27 24 40 24 40Z"
          fill="var(--brand-pink)"
        />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-lg font-semibold tracking-tight text-foreground">
          IceCream Co.
        </span>
        <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Premium Gelato
        </span>
      </span>
    </Link>
  );
}