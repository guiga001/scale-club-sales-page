import { Bell, BookOpen, FolderOpen, LayoutGrid, Library, Route as RouteIcon, Search, User } from "lucide-react";
import { TRACKS } from "./data";
import { LogoMark } from "./Logo";

const nav = [
  { icon: LayoutGrid, label: "Dashboard" },
  { icon: Library, label: "Biblioteca" },
  { icon: RouteIcon, label: "Trilhas" },
  { icon: FolderOpen, label: "Materiais" },
  { icon: User, label: "Perfil" },
];

export function PlatformMockup({ active = 0 }: { active?: number }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl" role="img" aria-label="Prévia ilustrativa da interface da plataforma SCALE CLUB">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-foreground/15" /><span className="size-2.5 rounded-full bg-foreground/15" /><span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="mx-auto rounded-md bg-background px-3 py-1 text-[10px] text-muted-foreground">app.scaleclub</span>
      </div>
      <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[160px_1fr]">
        <aside className="flex flex-col gap-1 border-r border-border p-2 sm:p-3">
          <div className="mb-3 flex items-center gap-2 px-1"><LogoMark className="size-6" /><span className="hidden text-[11px] font-bold tracking-[0.15em] sm:inline">SCALE</span></div>
          {nav.map((n, i) => (
            <div key={n.label} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[11px] ${i === active ? "bg-brand/10 text-brand" : "text-muted-foreground"}`}>
              <n.icon className="size-3.5 shrink-0" aria-hidden="true" /><span className="hidden sm:inline">{n.label}</span>
            </div>
          ))}
        </aside>
        <div className="min-w-0 p-3 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-[11px] text-muted-foreground"><Search className="size-3.5 shrink-0" aria-hidden="true" /><span className="truncate">Buscar conteúdos e trilhas</span></div>
            <Bell className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="size-7 shrink-0 rounded-full bg-gradient-to-br from-brand to-brand-deep" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Trilhas de conhecimento</p>
          <p className="mb-3 font-display text-sm font-semibold">Explore o universo digital</p>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
            {TRACKS.slice(0, 6).map((t, i) => (
              <div key={t.n} className={`rounded-xl border p-3 ${i === 0 ? "border-brand/40 bg-brand/[0.06]" : "border-border bg-background/60"}`}>
                <t.icon className={`mb-2 size-4 ${i === 0 ? "text-brand" : "text-muted-foreground"}`} aria-hidden="true" />
                <p className="truncate text-[11px] font-medium">{t.title}</p>
                <p className="text-[10px] text-muted-foreground">{t.items.length} temas</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-background/60 p-3">
            <BookOpen className="size-4 shrink-0 text-brand" aria-hidden="true" />
            <div className="min-w-0 flex-1"><p className="truncate text-[11px] font-medium">Biblioteca organizada por área</p><p className="text-[10px] text-muted-foreground">12 ecossistemas de conhecimento</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
