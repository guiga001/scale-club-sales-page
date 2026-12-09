import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/analytics";
import { CtaButton } from "./CtaButton";
import { Logo } from "./Logo";

const links = [
  { href: "#sobre", label: "O que é" },
  { href: "#trilhas", label: "Trilhas" },
  { href: "#plataforma", label: "Plataforma" },
  { href: "#planos", label: "Planos" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "border-b border-border bg-background/80 backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#topo" aria-label="SCALE CLUB — início"><Logo /></a>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l.label}</a>)}
        </nav>
        <CtaButton href="#planos" event="cta_click" eventParams={{ location: "header" }} className="hidden px-5 py-2.5 text-xs md:inline-flex" arrow={false}>ENTRAR NO CLUB</CtaButton>
        <button type="button" className="rounded-lg p-2 md:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Menu móvel" className="border-t border-border px-5 pb-6 pt-2 md:hidden">
          {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-border py-4 text-base">{l.label}</a>)}
        </nav>
      )}
    </header>
  );
}

export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const plans = document.getElementById("planos");
    const on = () => {
      const r = plans?.getBoundingClientRect();
      const inPlans = r ? r.top < window.innerHeight && r.bottom > 0 : false;
      setShow(window.scrollY > 600 && !inPlans);
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!show}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1"><p className="text-[11px] text-muted-foreground">Planos a partir de</p><p className="font-display text-lg font-bold text-brand">R$ 27<span className="text-xs text-muted-foreground">/mês</span></p></div>
        <CtaButton href="#planos" event="cta_click" eventParams={{ location: "sticky_mobile" }} className="px-5 py-3 text-xs">VER PLANOS</CtaButton>
      </div>
    </div>
  );
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(getConsent() === null); }, []);
  if (!visible) return null;
  const choose = (v: "granted" | "denied") => { setConsent(v); setVisible(false); };
  return (
    <div role="dialog" aria-label="Preferências de cookies" className="fixed bottom-20 left-3 right-3 z-50 rounded-2xl border border-border bg-surface p-4 shadow-2xl md:bottom-5 md:left-5 md:right-auto md:max-w-sm">
      <p className="text-sm text-muted-foreground">Usamos cookies de medição para entender como a página é usada e melhorar sua experiência. Você escolhe.</p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose("granted")} className="flex-1 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground">Aceitar</button>
        <button type="button" onClick={() => choose("denied")} className="flex-1 rounded-full border border-border px-4 py-2 text-xs font-semibold">Recusar</button>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 pb-28 pt-12 md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div><Logo /><p className="mt-3 text-xs tracking-[0.25em] text-muted-foreground">THE DIGITAL BUSINESS ECOSYSTEM.</p></div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-foreground">{l.label}</a>)}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-muted-foreground">© {new Date().getFullYear()} SCALE CLUB®. Conteúdo educacional. Não há promessa de ganhos ou resultados financeiros.</p>
    </footer>
  );
}
