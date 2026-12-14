# Pareiacaneta

Crie uma landing page de vendas (uma única página, sem backend, sem login) em português do Brasil para o infoproduto digital "Parei a Caneta: e Agora? — O plano de 30 dias contra o efeito rebote". Precisa ser MUITO bonita, premium, altamente persuasiva e 100% responsiva (mobile first: a maioria do tráfego vem do YouTube no celular).

## Imagens anexadas (use TODAS, copie para src/assets e importe)
- capa_livro.jpg = capa do livro principal (mockup em destaque no hero, com leve inclinação 3D, sombra e brilho teal)
- bonus1.jpg ... bonus6.jpg = capas dos 6 bônus; bonus_vip.jpg = capa do Grupo VIP
- hero_corpo.jpg = corpo humano 3D translúcido (fundo do hero, com máscara degradê)
- musculos.jpg = músculos 3D (parte da Semana 3 / músculo)
- Na próxima mensagem vou mandar 4 páginas internas para a seção "Veja por dentro"; por enquanto deixe essa seção pronta usando as capas dos bônus.

## Identidade visual
Fundo predominante azul-marinho profundo (#0b1730, #12223f, gradientes radiais para #050b18), destaques teal (#2fd3bd, escuro #12988a), dourado (#ffc94a) para preços/selos, coral (#ff6e55) para alertas/urgência. Seções alternando escuro e claro (claro = #f4f8fb com cards brancos). Títulos em fonte display geométrica forte ("Sora" do Google Fonts, peso 700–800), corpo "Inter". Cantos arredondados grandes, sombras suaves, glassmorphism sutil em cards escuros, microanimações ao rolar (fade/slide-up com framer-motion), botões CTA grandes com pulso suave. Nada de visual genérico de template.

## Link de compra
TODOS os botões de compra abrem LINK_CHECKOUT = https://chk.eduzz.com/ponrtcz3 (target _blank, rel noopener). Textos dos CTAs variando: "QUERO MEU PLANO DE 30 DIAS", "QUERO PARAR SEM ENGORDAR DE NOVO", "GARANTIR COM DESCONTO DE LANÇAMENTO".

## Oferta, preço e urgência (honestos, sem enganar)
- Preço de lançamento: de R$ 80,00 por R$ 37,00 (ou 12x no cartão). "R$ 80,00" riscado, "R$ 37" enorme em dourado, selo "PREÇO DE LANÇAMENTO — 54% OFF".
- Crie src/config.ts com: `export const FIM_LANCAMENTO = "2026-12-20T23:59:00-03:00"` e `export const LINK_CHECKOUT = "https://chk.eduzz.com/ponrtcz3"`. O cronômetro (dias, horas, min, seg) conta até essa data fixa e NÃO reinicia ao recarregar. Quando a data passar: o texto vira "O preço de lançamento terminou", o preço exibido passa a ser R$ 80,00 sem riscado e os selos "SÓ NO LANÇAMENTO" somem.
- Barra fixa no topo (sticky, coral→dourado): "🔥 Preço de lançamento: R$ 37 só até o fim do cronômetro · Bônus extras só para os primeiros compradores" + mini cronômetro (no mobile, texto curto).
- No mobile, botão CTA fixo no rodapé da tela ("Quero o plano · R$ 37") que aparece depois de rolar o hero.
- Escassez dos bônus: "O Cardápio de 21 dias, os 6 Treinos e o acesso ao Grupo VIP no WhatsApp são presentes do lançamento: saem da oferta quando o cronômetro zerar."

## Estrutura e copy (use esta copy; pode melhorar só a formatação)

1. HERO (escuro, hero_corpo.jpg ao fundo)
Pré-título (teal, caixa alta, espaçado): "PAROU OU VAI PARAR O MOUNJARO, OZEMPIC OU WEGOVY?"
Headline: "A caneta saiu. A fome voltou. E agora, o peso também vai voltar?"
Subheadline: "O plano de 30 dias, um passo simples por dia, para você atravessar a fase mais perigosa: os primeiros meses sem a caneta."
Mockup da capa + 3 bullets com check teal: "Uma tarefa de 5 a 15 minutos por dia" · "Comida brasileira, barata e de verdade" · "Treinos em casa, sem academia"
CTA grande + abaixo: "Acesso imediato · PDF no celular · Garantia de 7 dias" + ícones de cadeado, cartão e Pix.

2. "VOCÊ SE RECONHECE EM ALGUMA DESSAS FRASES?" (claro) — cards estilo balão de comentário, ícone de pessoa genérico, SEM nome e SEM foto:
- "Parei há 2 meses e a fome voltou absurda. Parece que eu nunca comi na vida."
- "Tenho pavor de engordar tudo de novo. Gastei muito dinheiro pra chegar aqui."
- "Não tenho mais condições de pagar a caneta todo mês. E agora?"
- "Perdi peso, mas fiquei flácida e sem força."
- "Ninguém me explicou o que fazer depois. Só me disseram: pode parar."
- "Eu como e não sinto mais aquela saciedade de antes."
Legenda pequena: "Frases que se repetem nos comentários de vídeos sobre canetas emagrecedoras."
Fechamento: "Se você se viu em pelo menos uma, este plano foi feito para você."

3. "O QUE OS ESTUDOS MOSTRAM (E QUASE NINGUÉM CONTA)" (escuro) — 3 números grandes que contam ao aparecer:
- "14%" — "do peso voltou em 1 ano para quem trocou a caneta por placebo no estudo SURMOUNT-4 (JAMA, 2024)"
- "2/3" — "do peso perdido voltaram 1 ano depois de parar a semaglutida no estudo STEP 1"
- "1/4" — "do peso que sai com a caneta pode ser massa magra, que inclui músculo"
Texto: "Não é falta de força de vontade. Quando a caneta sai, o volume da fome volta. A diferença entre quem recupera tudo e quem mantém o resultado é ter um plano para essa fase."

4. APRESENTAÇÃO (claro) — "Apresentando: Parei a Caneta: e Agora?" com a capa grande e: "Um guia de 30 dias, direto ao ponto. Cada dia tem uma explicação curta, uma ilustração e uma tarefa com caixinha para marcar. Você não precisa ler um livro inteiro: só fazer o passo de hoje."
Linha do tempo das 4 semanas (cards numerados com ícones):
- Semana 1 · A fome vai voltar, e tudo bem — o que muda no corpo, a escala da fome de 0 a 10, a regra da palma da mão para proteína e o prato que segura a fome.
- Semana 2 · Fome de verdade ou vontade? — o teste dos 10 minutos, a sua hora perigosa, a vontade de doce, fins de semana, festas e o sono.
- Semana 3 · O músculo é o seu seguro contra o rebote — treinos de 15 minutos em casa, meta de passos e proteína que cabe no bolso (com musculos.jpg).
- Semana 4 · Viver sem a caneta — a sua faixa segura de peso, marmitas, restaurante, bebidas, o plano para escorregões e o seu cardápio base.

5. "VEJA POR DENTRO" (escuro) — grade/carrossel arrastável no mobile (as páginas chegam na próxima mensagem).

6. "TUDO O QUE VOCÊ RECEBE HOJE" (claro) — stack de valor com cards (capa à esquerda, texto à direita; empilhado no mobile):
- Livro principal: Parei a Caneta: e Agora? (40 páginas) — o plano completo de 30 dias.
- BÔNUS 1 · E depois dos 30 dias? — guia de manutenção para os próximos 6 meses.
- BÔNUS 2 · Cardápio de transição de 21 dias — comida brasileira e barata, listas de compras e 6 receitas. (selo coral "SÓ NO LANÇAMENTO")
- BÔNUS 3 · Kit Enjoo e Intestino — o que comer nos dias ruins e os sinais de alerta.
- BÔNUS 4 · 6 treinos de 15 minutos — em casa, sem equipamento, com versão para dor no joelho. (selo "SÓ NO LANÇAMENTO")
- BÔNUS 5 · Caderno de acompanhamento — para imprimir: peso, fome, água, sono e check-ins.
- BÔNUS 6 · Perguntas para levar ao médico — antes de parar, durante a retirada e se o peso voltar.
- BÔNUS VIP · Grupo VIP no WhatsApp — troca de dicas e apoio com quem está na mesma fase. (selo "SÓ PARA OS PRIMEIROS")
Caixa de preço logo abaixo (card escuro com borda dourada brilhante): "Tudo isso, de R$ 80,00 por apenas R$ 37" + "Menos do que uma refeição fora de casa — e muito menos do que uma caixa da caneta." + cronômetro + CTA gigante + selos de compra segura.

7. PARA QUEM É / PARA QUEM NÃO É (claro, duas colunas, ✓ teal e ✕ coral)
É para: quem parou e sente a fome voltando; quem vai parar e quer se preparar; quem ainda usa e quer criar hábitos para não depender só do remédio; quem não tem tempo nem dinheiro para academia e dieta cara.
Não é para: quem procura fórmula mágica; quem quer parar a caneta sem falar com o médico; quem não está disposto a fazer 10 minutos por dia.

8. GARANTIA (escuro) — selo grande "7 DIAS DE GARANTIA": "Leia, comece o Dia 1, veja o material por dentro. Se em até 7 dias você achar que não é para você, é só pedir o reembolso dentro da própria Eduzz. Você recebe 100% do valor de volta, sem perguntas. O risco é todo nosso."

9. FAQ (accordion, claro):
- "Preciso ter parado a caneta para usar?" — Não. Serve para quem já parou, para quem vai parar e para quem ainda usa e quer se preparar.
- "Este plano substitui o meu médico?" — Não. É conteúdo educativo. A decisão de parar ou continuar a caneta é sempre sua com o seu médico. O plano é o que você leva junto.
- "Funciona para Mounjaro, Ozempic e Wegovy?" — Sim. O plano trata do que acontece quando qualquer caneta de GLP-1 sai do corpo: a fome que volta, o músculo e os hábitos.
- "Como recebo o material?" — Logo após a confirmação do pagamento, por e-mail e na área de membros da Eduzz. São PDFs para ler no celular, no computador ou imprimir.
- "Preciso de academia ou comida cara?" — Não. Os treinos são em casa com uma cadeira e uma mochila, e o cardápio usa arroz, feijão, ovo, frango e legumes.
- "E se eu não gostar?" — Você tem 7 dias de garantia incondicional.
- "Até quando vale o preço de R$ 37?" — Até o fim do cronômetro desta página. Depois o preço volta para R$ 80 e os bônus de lançamento saem da oferta.

10. FECHAMENTO (escuro, emocional): "Daqui a 30 dias você vai estar em um de dois lugares." Duas colunas: "Sem plano: a fome comandando, a balança subindo devagar, a sensação de ter jogado dinheiro fora." vs "Com o plano: sabendo diferenciar fome de vontade, com o prato certo, mais forte e com a sua faixa segura definida." Frase final: "A caneta te deu o resultado. Agora é você que mantém." + CTA final + cronômetro.

11. RODAPÉ: "Saúde & Caneta Emagrecedora" · aviso: "Conteúdo educativo, baseado em recomendações de nutricionistas e em estudos científicos. Não indica, não prescreve e não substitui medicamento, consulta ou tratamento médico. Não comece, mude ou interrompa um tratamento sem falar com o seu médico. Os resultados variam de pessoa para pessoa. Material independente, sem vínculo com fabricantes. Mounjaro®, Ozempic® e Wegovy® são marcas de seus respectivos donos." · "© 2026 · Todos os direitos reservados".

## Regras importantes
- NÃO invente depoimentos de clientes com nomes, fotos, estrelas ou resultados (como "perdi X kg"). A seção 2 são frases de dores, sem nome, e deve continuar assim.
- NÃO prometa resultado garantido. Fale em plano, ajuda e organização.
- SEO: title "Parei a Caneta: e Agora? | Plano de 30 dias contra o efeito rebote", meta description persuasiva, og:image = capa do livro, lang pt-BR.
- Imagens com loading="lazy" (exceto hero).
- Em 375px de largura nada pode estourar a tela; textos legíveis; botões com no mínimo 52px de altura.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://pareiacaneta.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/26fc8c45-5ff0-4b87-8c6b-c84e7fce18af).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
