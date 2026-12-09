import { createFileRoute } from "@tanstack/react-router";
import { ConsentBanner, Footer, Header, StickyCta } from "@/components/scale/Chrome";
import { About, Audience, Benefits, Experience, Faq, FinalCta, Hero, Pricing, Tracks } from "@/components/scale/Sections";

const title = "SCALE CLUB® — Build. Monetize. Scale.";
const description =
  "Ecossistema de conhecimento sobre negócios digitais: SaaS, inteligência artificial, e-commerce, marketing, branding e monetização. Planos a partir de R$ 27/mês.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-foreground">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero /><About /><Tracks /><Benefits /><Audience /><Experience /><Pricing /><Faq /><FinalCta />
      </main>
      <Footer />
      <StickyCta />
      <ConsentBanner />
    </>
  );
}
