import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const variants = {
  primary: "bg-brand text-brand-foreground hover:bg-brand/90 hover:-translate-y-0.5 glow-brand",
  ghost: "border border-border bg-foreground/[0.03] text-foreground hover:border-foreground/25 hover:bg-foreground/[0.06]",
};

export function CtaButton({
  href, children, variant = "primary", event, eventParams, className, external = false, arrow = true,
}: {
  href: string; children: ReactNode; variant?: keyof typeof variants; event?: string;
  eventParams?: Record<string, unknown>; className?: string; external?: boolean; arrow?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => event && track(event, eventParams)}
      className={cn(base, variants[variant], className)}
    >
      {children}
      {arrow && <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </a>
  );
}
