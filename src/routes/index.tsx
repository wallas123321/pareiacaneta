import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/landing-page";

const TITLE = "Parei a Caneta: e Agora? | Plano de 30 dias contra o efeito rebote";
const DESCRIPTION =
  "Parou ou vai parar o Mounjaro, Ozempic ou Wegovy? Siga um plano de 30 dias, um passo simples por dia, para atravessar os primeiros meses sem a caneta.";

// og:image (capa do livro) entra aqui quando a página tiver endereço público:
// redes sociais só aceitam endereço completo (https://...), não caminho relativo.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});
