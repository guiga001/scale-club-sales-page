import {
  Bot, Check, Compass, Cpu, Gem, Layers, Lightbulb, Megaphone, Rocket, Sparkles, Target, TrendingUp, Wrench, Briefcase,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaButton } from "./CtaButton";
import { PLANS, TRACKS } from "./data";
import { PlatformMockup } from "./Mockup";

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand"><span className="h-px w-6 bg-brand" />{children}</p>;
}
function SectionTitle({ eyebrow, title, sub, center = false }: { eyebrow: string; title: ReactNode; sub?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-3xl md:mb-16 ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-balance text-3xl font-bold leading-[1.05] md:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{sub}</p>}
    </div>
  );
}

export function Hero() {
  const pills = [
    { icon: Briefcase, label: "Negócios digitais" },
    { icon: Cpu, label: "Tecnologia e inteligência artificial" },
    { icon: Megaphone, label: "Marketing e monetização" },
  ];
  return (
    <section id="topo" className="relative overflow-hidden px-5 pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="halo-brand pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center animate-rise">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.25em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" />BUILD. MONETIZE. SCALE.
          </p>
          <h1 className="text-balance text-[2.6rem] font-bold leading-[0.98] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            SEU PRÓXIMO NEGÓCIO PODE <span className="text-brand">COMEÇAR AQUI.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Descubra o universo dos negócios digitais, aprenda novas habilidades e explore diferentes maneiras de construir oportunidades e fontes de renda utilizando a internet.
          </p>
          <p className="mt-4 text-sm font-medium text-foreground/85">Conhecimento estratégico para quem quer sair da ideia e começar a construir.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaButton href="#planos" event="cta_click" eventParams={{ location: "hero" }}>QUERO ENTRAR PARA O SCALE CLUB</CtaButton>
            <CtaButton href="#plataforma" variant="ghost" arrow={false}>CONHECER A PLATAFORMA</CtaButton>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {pills.map((p) => (
              <li key={p.label} className="inline-flex items-center gap-2 text-sm text-muted-foreground"><p.icon className="size-4 text-brand" aria-hidden="true" />{p.label}</li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto mt-16 max-w-5xl animate-rise [animation-delay:200ms] md:mt-20">
          <div className="halo-brand absolute -inset-10 -z-10" aria-hidden="true" />
          <PlatformMockup />
          <p className="mt-3 text-center text-xs text-muted-foreground">Prévia ilustrativa da interface</p>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <div>
          <Eyebrow>O que é o SCALE CLUB</Eyebrow>
          <h2 className="text-balance text-3xl font-bold leading-[1.05] md:text-5xl">A internet mudou as regras. O conhecimento precisa acompanhar.</h2>
        </div>
        <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>A internet mudou a forma como as pessoas criam negócios, vendem produtos e constroem oportunidades.</p>
          <p>Hoje, existem diferentes caminhos para empreender no digital: criar um software, desenvolver uma marca, vender produtos, trabalhar com marketing, construir uma audiência ou desenvolver soluções utilizando inteligência artificial.</p>
          <p>O problema é que muitas pessoas não sabem por onde começar ou onde encontrar conhecimento organizado.</p>
          <p className="border-l-2 border-brand pl-5 text-foreground"><strong className="font-semibold">O SCALE CLUB nasceu para reunir esse universo em um único lugar.</strong> Um ambiente de aprendizado para você explorar modelos de negócios, descobrir ferramentas, desenvolver habilidades e transformar conhecimento em ação.</p>
        </div>
      </div>
    </section>
  );
}

export function Tracks() {
  return (
    <section id="trilhas" className="border-t border-border bg-surface/40 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Explore o universo digital" title={<>12 ecossistemas de conhecimento. <span className="text-muted-foreground">Um só lugar.</span></>} sub="Conteúdos organizados em trilhas de aprendizado, para você entender cada modelo de negócio, comparar caminhos e escolher por onde começar." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((t) => (
            <article key={t.n} className="group relative rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface transition-colors group-hover:border-brand/40 group-hover:text-brand"><t.icon className="size-5" aria-hidden="true" /></span>
                <span className="font-display text-sm text-muted-foreground">{t.n}</span>
              </div>
              <h3 className="text-lg font-semibold">{t.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {t.items.map((i) => <li key={i} className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground">{i}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center"><CtaButton href="#planos" event="cta_click" eventParams={{ location: "tracks" }}>QUERO ACESSAR AS TRILHAS</CtaButton></div>
      </div>
    </section>
  );
}

const BENEFITS = [
  { icon: Compass, t: "Explore modelos de negócio", d: "Conheça SaaS, e-commerce, agências, produtos digitais e muito mais, lado a lado." },
  { icon: Bot, t: "Tecnologia e IA", d: "Entenda como a inteligência artificial está mudando a forma de criar e operar negócios." },
  { icon: Lightbulb, t: "Novas oportunidades", d: "Descubra mercados e caminhos que você talvez nem soubesse que existiam." },
  { icon: Target, t: "Habilidades comerciais", d: "Vendas, copywriting e negociação: a base de qualquer projeto que precisa vender." },
  { icon: Wrench, t: "Ferramentas do mercado", d: "Conheça as ferramentas que profissionais do digital usam no dia a dia." },
  { icon: Gem, t: "Construção de marcas", d: "Posicionamento, identidade e storytelling para criar algo que as pessoas lembram." },
  { icon: TrendingUp, t: "Negócios escaláveis", d: "Entenda o que faz um negócio crescer sem que o esforço cresça na mesma proporção." },
  { icon: Layers, t: "Tudo organizado", d: "Áreas de conhecimento estruturadas, para você aprender com clareza e sem dispersão." },
];

export function Benefits() {
  return (
    <section className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Por que fazer parte" title={<>MAIS DO QUE INFORMAÇÃO. <span className="text-brand">UM NOVO UNIVERSO DE POSSIBILIDADES.</span></>} sub="Informação solta existe aos montes. O que faz diferença é saber onde olhar, entender o contexto e ter um caminho para seguir." />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div key={b.t} className="bg-background p-6 transition-colors hover:bg-surface md:p-7">
              <b.icon className="mb-5 size-6 text-brand" aria-hidden="true" />
              <h3 className="font-semibold">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const AUDIENCE = [
  "Quem deseja começar a empreender na internet.",
  "Quem quer desenvolver seu primeiro negócio digital.",
  "Quem deseja aprender sobre SaaS e tecnologia.",
  "Quem quer criar uma marca própria.",
  "Quem deseja trabalhar com marketing digital.",
  "Quem quer explorar e-commerce e dropshipping.",
  "Quem deseja monetizar redes sociais.",
  "Quem quer desenvolver habilidades para o mercado digital.",
  "Quem já empreende e deseja conhecer novos modelos de negócio.",
];

export function Audience() {
  return (
    <section className="border-t border-border bg-surface/40 px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <div>
          <Eyebrow>Para quem é</Eyebrow>
          <h2 className="text-balance text-3xl font-bold leading-[1.05] md:text-5xl">Se você se reconhece aqui, o SCALE CLUB é para você.</h2>
          <p className="mt-5 text-muted-foreground">Não importa se você está no zero ou se já tem um negócio. O ponto de partida é a vontade de aprender e construir.</p>
        </div>
        <ul className="grid gap-3">
          {AUDIENCE.map((a) => (
            <li key={a} className="flex items-start gap-4 rounded-xl border border-border bg-background px-5 py-4 transition-colors hover:border-brand/40">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15"><Check className="size-3 text-brand" aria-hidden="true" /></span>
              <span className="text-sm md:text-base">{a}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const VIEWS = ["Dashboard", "Biblioteca", "Trilhas", "Materiais", "Perfil"];

export function Experience() {
  const [active, setActive] = useState(0);
  return (
    <section id="plataforma" className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle center eyebrow="A experiência" title="Conhecimento organizado, do jeito que deveria ser." sub="Uma interface pensada para você encontrar o que quer aprender: áreas de conhecimento, trilhas e conteúdos organizados por tema." />
        <div role="tablist" aria-label="Áreas da plataforma" className="mx-auto mb-8 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-surface p-1">
          {VIEWS.map((v, i) => (
            <button key={v} role="tab" type="button" aria-selected={active === i} onClick={() => setActive(i)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${active === i ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"}`}>{v}</button>
          ))}
        </div>
        <div className="mx-auto max-w-5xl"><PlatformMockup active={active} /></div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Prévia ilustrativa. A interface final pode apresentar variações.</p>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="planos" className="relative border-t border-border px-5 py-24 md:py-32">
      <div className="halo-brand pointer-events-none absolute left-1/2 top-20 h-[500px] w-[800px] -translate-x-1/2" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle center eyebrow="Planos e acesso" title="Escolha como você quer entrar." sub="Três formas de acessar o SCALE CLUB. Mesmo universo de conhecimento, modalidades diferentes de pagamento." />
        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article key={p.id} className={`relative flex flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 md:p-8 ${p.featured ? "border-brand/60 bg-surface glow-brand lg:order-none lg:-my-4 lg:py-12" : "border-border bg-surface/60 hover:border-foreground/20"}`}>
              <span className={`absolute -top-3 left-7 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${p.featured ? "bg-brand text-brand-foreground" : "border border-border bg-background text-muted-foreground"}`}>{p.tag}</span>
              <h3 className="text-sm font-bold tracking-[0.2em]">{p.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{p.mode}</p>
              <p className="mt-7 flex items-baseline gap-1">
                <span className="text-lg text-muted-foreground">R$</span>
                <span className={`font-display text-6xl font-bold tracking-tight ${p.featured ? "text-brand" : ""}`}>{p.price}</span>
                <span className="text-lg text-muted-foreground">{p.cents}</span>
              </p>
              <p className="text-sm text-muted-foreground">{p.period}</p>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <ul className="my-7 space-y-3 border-t border-border pt-6">
                {p.points.map((pt) => <li key={pt} className="flex items-center gap-3 text-sm"><Check className="size-4 shrink-0 text-brand" aria-hidden="true" />{pt}</li>)}
              </ul>
              <CtaButton href={p.href} external event="begin_checkout" eventParams={{ plan: p.id, plan_name: p.name, value: Number(p.price), currency: "BRL" }} variant={p.featured ? "primary" : "ghost"} className={`mt-auto w-full text-xs ${p.featured ? "" : "hover:border-brand/50 hover:text-brand"}`}>{p.cta}</CtaButton>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-muted-foreground">Pagamento processado com segurança pela Cakto. Você será direcionado ao checkout oficial.</p>
      </div>
    </section>
  );
}

const FAQ = [
  ["O que é o SCALE CLUB?", "É um ecossistema de conhecimento sobre negócios digitais. Reunimos, de forma organizada, conteúdos sobre empreendedorismo, tecnologia, inteligência artificial, marketing, vendas, branding e monetização na internet."],
  ["Para quem é a plataforma?", "Para quem quer começar a empreender na internet, para quem quer desenvolver o primeiro negócio digital e também para quem já empreende e quer conhecer novos modelos de negócio."],
  ["Quais assuntos posso aprender?", "O conteúdo está organizado em 12 áreas: SaaS & Software, Inteligência Artificial, E-commerce & Dropshipping, Branding, Social Media & Creator Economy, Marketing Digital, Marketing de Afiliados, Agência Digital, Produtos Digitais, Vendas, Negócios Internacionais e Gestão de Negócios."],
  ["Preciso ter experiência para começar?", "Não. O SCALE CLUB foi pensado para quem está começando e também para quem já tem alguma experiência. Você pode explorar as áreas no seu ritmo e começar pela que fizer mais sentido para você."],
  ["Posso aprender sobre SaaS?", "Sim. Existe uma área dedicada a SaaS & Software Business, com temas como Micro-SaaS, modelos de assinatura, no-code e low-code, aquisição de usuários e monetização de softwares."],
  ["O SCALE CLUB aborda inteligência artificial?", "Sim. A área de Artificial Intelligence trata de IA aplicada aos negócios, agentes de IA, automação inteligente, ferramentas, produtos com IA e AI-as-a-Service."],
  ["Existem conteúdos sobre e-commerce?", "Sim. A área de E-commerce & Dropshipping aborda Shopify, dropshipping nacional e internacional, print-on-demand, private label, marketplaces, TikTok Shop e pesquisa de produtos."],
  ["Qual a diferença entre os planos?", "A diferença está na forma de pagamento e no tempo de acesso. O Lifetime é um pagamento único de R$ 147,00 com acesso vitalício. O Annual custa R$ 97,00 por ano. O Monthly custa R$ 27,00 por mês."],
  ["Como funciona o acesso vitalício?", "No plano Lifetime você faz um único pagamento de R$ 147,00 e tem acesso vitalício aos conteúdos e materiais incluídos no plano, sem cobranças recorrentes."],
  ["Como funciona a assinatura mensal?", "No plano Monthly você paga R$ 27,00 por mês para manter seu acesso. As condições de renovação e cancelamento são apresentadas no checkout antes da confirmação."],
  ["Como funciona o pagamento?", "O pagamento é feito pela Cakto, plataforma de pagamentos online. Ao clicar no botão do plano, você é levado ao checkout oficial, onde verá as formas de pagamento disponíveis."],
  ["Como recebo meu acesso?", "Depois da confirmação do pagamento, as instruções de acesso são enviadas para o e-mail informado na compra. Confira também a caixa de spam."],
] as const;

export function Faq() {
  return (
    <section id="faq" className="border-t border-border bg-surface/40 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionTitle center eyebrow="Perguntas frequentes" title="Dúvidas? A gente responde." />
        <Accordion type="single" collapsible className="space-y-3">
          {FAQ.map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`} className="rounded-2xl border border-border bg-background px-5 last:border-b">
              <AccordionTrigger className="py-5 text-left text-base font-medium hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-border px-5 py-28 md:py-40">
      <div className="grid-bg pointer-events-none absolute inset-0 rotate-180" aria-hidden="true" />
      <div className="halo-brand pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Rocket className="mx-auto mb-8 size-8 text-brand" aria-hidden="true" />
        <h2 className="text-balance text-4xl font-bold leading-[1] md:text-6xl">SEU PRÓXIMO PASSO COMEÇA COM <span className="text-brand">CONHECIMENTO.</span></h2>
        <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">Existem inúmeras possibilidades no universo digital. Você não precisa dominar tudo hoje. Precisa começar a aprender, explorar e desenvolver suas próprias ideias.</p>
        <div className="mt-10"><CtaButton href="#planos" event="cta_click" eventParams={{ location: "final" }}>FAZER PARTE DO SCALE CLUB</CtaButton></div>
        <p className="mt-14 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-muted-foreground"><Sparkles className="size-3.5 text-brand" aria-hidden="true" />SCALE CLUB — BUILD. MONETIZE. SCALE.</p>
      </div>
    </section>
  );
}
