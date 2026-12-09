export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-surface stroke-border" strokeWidth="1" />
      <path d="M8 22h4v-4H8zM14 22h4v-8h-4zM20 22h4V10h-4z" className="fill-brand" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[15px] font-bold tracking-[0.18em]">
        SCALE CLUB<sup className="ml-0.5 text-[9px] text-muted-foreground">®</sup>
      </span>
    </span>
  );
}
