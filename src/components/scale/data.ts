import {
  Code2, Bot, ShoppingBag, Gem, Clapperboard, Megaphone, Link2, Building2, Package, Handshake, Globe2, LineChart,
  type LucideIcon,
} from "lucide-react";

export const PLANS = [
  {
    id: "lifetime", name: "SCALE LIFETIME", price: "147", cents: ",00", period: "pagamento único",
    mode: "Pagamento único · Acesso vitalício", tag: "Recomendado",
    desc: "Entre para o SCALE CLUB com um único pagamento e tenha acesso vitalício aos conteúdos e materiais incluídos no plano.",
    cta: "QUERO MEU ACESSO VITALÍCIO", href: "https://pay.cakto.com.br/3fake67_1437790", featured: true,
    points: ["Pague uma vez", "Acesso vitalício", "Sem renovações"],
  },
  {
    id: "annual", name: "SCALE ANNUAL", price: "97", cents: ",00", period: "por ano",
    mode: "Assinatura anual", tag: "Custo-benefício",
    desc: "Uma opção para quem deseja acessar o universo SCALE CLUB durante um ano, com excelente custo-benefício.",
    cta: "QUERO O PLANO ANUAL", href: "https://pay.cakto.com.br/75gqiq9", featured: false,
    points: ["12 meses de acesso", "Uma cobrança por ano", "Renovação anual"],
  },
  {
    id: "monthly", name: "SCALE MONTHLY", price: "27", cents: ",00", period: "por mês",
    mode: "Assinatura mensal", tag: "Para começar",
    desc: "Comece sua jornada no SCALE CLUB com um investimento mensal acessível.",
    cta: "QUERO O PLANO MENSAL", href: "https://pay.cakto.com.br/oz4g3oa_1437807", featured: false,
    points: ["Menor valor de entrada", "Cobrança mensal", "Renovação mensal"],
  },
] as const;

export const TRACKS: { n: string; title: string; icon: LucideIcon; desc: string; items: string[] }[] = [
  { n: "01", title: "SaaS & Software Business", icon: Code2, desc: "Como softwares nascem, cobram e crescem.", items: ["Micro-SaaS", "B2B e B2C SaaS", "Desenvolvimento de software", "No-code e low-code", "Modelos de assinatura", "Aquisição de usuários", "Monetização de softwares"] },
  { n: "02", title: "Artificial Intelligence", icon: Bot, desc: "IA aplicada a negócios reais, sem hype.", items: ["IA aplicada aos negócios", "Agentes de IA", "Automação inteligente", "Ferramentas de IA", "Produtos com IA", "AI-as-a-Service", "Automação empresarial"] },
  { n: "03", title: "E-commerce & Dropshipping", icon: ShoppingBag, desc: "Do produto certo à loja no ar.", items: ["E-commerce", "Dropshipping nacional e internacional", "Shopify", "Print-on-demand", "Private Label", "Marketplace", "TikTok Shop", "Pesquisa de produtos"] },
  { n: "04", title: "Branding & Brand Building", icon: Gem, desc: "Marcas que as pessoas lembram.", items: ["Construção de marcas", "Identidade visual", "Posicionamento", "Naming", "Storytelling", "Marcas próprias", "Marcas D2C", "Branding pessoal"] },
  { n: "05", title: "Social Media & Creator Economy", icon: Clapperboard, desc: "Audiência como ativo de negócio.", items: ["TikTok", "Instagram", "YouTube", "Pinterest", "Monetização de conteúdo", "UGC", "Marketing de influência", "Páginas de nicho"] },
  { n: "06", title: "Digital Marketing", icon: Megaphone, desc: "Tráfego, conversão e crescimento.", items: ["Tráfego pago", "SEO", "GEO", "Copywriting", "Growth Marketing", "Funis de vendas", "Meta Ads", "Google Ads", "TikTok Ads"] },
  { n: "07", title: "Affiliate Marketing", icon: Link2, desc: "Vender produtos de terceiros com estratégia.", items: ["Marketing de afiliados", "Produtos físicos e digitais", "Plataformas de afiliados", "Estratégias orgânicas", "Estratégias pagas", "Funis de conversão"] },
  { n: "08", title: "Digital Agency", icon: Building2, desc: "Transformar habilidades em serviços.", items: ["Agência de marketing", "Agência de automação", "Agência de IA", "Desenvolvimento de sites", "Social media", "Gestão de tráfego", "Serviços digitais"] },
  { n: "09", title: "Digital Products", icon: Package, desc: "Conhecimento empacotado em produto.", items: ["E-books", "Cursos", "Templates", "Planilhas", "Infoprodutos", "Mentorias", "Comunidades pagas", "Produtos por assinatura"] },
  { n: "10", title: "Sales & Business", icon: Handshake, desc: "A habilidade por trás de todo negócio.", items: ["Vendas B2B e B2C", "Prospecção", "WhatsApp Business", "CRM", "Negociação", "Copywriting comercial", "Aquisição de clientes"] },
  { n: "11", title: "International Business", icon: Globe2, desc: "Pensar além das fronteiras.", items: ["Negócios internacionais", "Vendas em dólar", "SaaS global", "E-commerce internacional", "Produtos digitais globais", "Expansão internacional"] },
  { n: "12", title: "Business Management", icon: LineChart, desc: "Os números que sustentam o crescimento.", items: ["Gestão financeira", "Precificação", "CAC e LTV", "MRR e ARR", "Margem de lucro", "Escalabilidade", "Gestão de operações"] },
];
