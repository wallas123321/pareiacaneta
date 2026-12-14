
export const IMAGES = {
  heroBook: "/mockup-hero.webp",
} as const;

export const PRODUCT_NAME = "Parei a Caneta: e Agora?";

export const PURCHASE_NOTIFICATION_DEMO = {
  platformName: "Eduzz",
  icon: "/eduzz-icon.png",
  statusLabel: "Compra verificada",
  closeLabel: "Fechar notificação",
} as const;

export const HERO_BULLETS = [
  "Uma tarefa de 5 a 15 minutos por dia",
  "Comida brasileira, barata e de verdade",
  "Treinos em casa, sem academia",
] as const;

export const PAINS = [
  {
    name: "Márcia S.",
    age: 49,
    city: "Campinas/SP",
    photo: "/perfil-0.webp",
    quote: "Quando parei a caneta, a fome voltou e eu achei que tinha feito alguma coisa errada. Ler a primeira página do guia me ajudou a entender o que estava acontecendo e a me cobrar menos.",
  },
  {
    name: "Vera L.",
    age: 57,
    city: "Salvador/BA",
    photo: "/perfil-1.webp",
    quote: "Depois que parei, dava medo até de subir na balança. No caderno do guia, comecei a anotar também o sono e a fome. Foi aí que percebi como as noites mal dormidas mexiam com a minha rotina.",
  },
  {
    name: "Helena R.",
    age: 64,
    city: "Curitiba/PR",
    photo: "/perfil-2.webp",
    quote: "Parei de usar a caneta porque já não cabia no orçamento. Agora levo a lista do cardápio pra feira e já volto sabendo o que vou fazer pro almoço da semana.",
  },
  {
    name: "Renata M.",
    age: 46,
    city: "Recife/PE",
    photo: "/perfil-3.webp",
    quote: "Eu queria voltar a me exercitar depois que parei a caneta, mas vivia adiando. Abri o treino de 15 minutos do guia e fiz na sala mesmo. Agora até deixo a cadeira no jeito pra começar.",
  },
  {
    name: "Célia A.",
    age: 69,
    city: "Belo Horizonte/MG",
    photo: "/perfil-4.webp",
    quote: "Na primeira consulta depois que parei a caneta, levei as perguntas do material. Sempre esqueço alguma coisa na hora, mas dessa vez consegui conversar com a médica sobre o que fazer se o peso voltasse a subir.",
  },
  {
    name: "Patrícia F.",
    age: 53,
    city: "Goiânia/GO",
    photo: "/perfil-5.webp",
    quote: "Desde que parei a caneta, a hora mais difícil pra mim é depois do jantar. Tenho usado o teste dos 10 minutos do guia pra perceber quando estou com fome e quando só quero beliscar vendo TV.",
  },
] as const;

export const STUDIES = [
  {
    title: "A fome pode aumentar",
    image: "/estudo-1.webp",
    text: "A caneta ajuda a controlar o apetite. Quando você para de usar, pode sentir fome mais cedo entre as refeições.",
  },
  {
    title: "O peso pode voltar",
    image: "/estudo-2.webp",
    text: "Nos estudos, quem parou de usar a caneta recuperou, em média, parte do peso que tinha perdido.",
  },
  {
    title: "Os músculos também precisam de atenção",
    image: "/estudo-3.webp",
    text: "Ao emagrecer, você pode perder gordura e também um pouco de músculo. Exercícios de força ajudam a preservar os músculos.",
  },
] as const;

export type WeekIcon = "body" | "brain" | "muscle" | "compass";

export interface Week {
  number: number;
  icon: WeekIcon;
  title: string;
  text: string;
  image: string;
}

export const WEEKS: readonly Week[] = [
  {
    number: 1,
    image: "/semana-1.webp",
    icon: "body",
    title: "A fome vai voltar, e tudo bem",
    text: "O que muda no corpo, a escala da fome de 0 a 10, a regra da palma da mão para proteína e o prato que segura a fome.",
  },
  {
    number: 2,
    image: "/semana-2.webp",
    icon: "brain",
    title: "Fome de verdade ou vontade?",
    text: "O teste dos 10 minutos, a sua hora perigosa, a vontade de doce, fins de semana, festas e o sono.",
  },
  {
    number: 3,
    image: "/semana-3.webp",
    icon: "muscle",
    title: "O músculo é o seu seguro contra o rebote",
    text: "Treinos de 15 minutos em casa, meta de passos e proteína que cabe no bolso.",
  },
  {
    number: 4,
    image: "/semana-4.webp",
    icon: "compass",
    title: "Viver sem a caneta",
    text: "A sua faixa segura de peso, marmitas, restaurante, bebidas, o plano para escorregões e o seu cardápio base.",
  },
];

export interface InsidePage {
  src: string;
  caption: string;
  alt: string;
}

export const INSIDE_PAGES: readonly InsidePage[] = [
  {
    src: "/livro-6.webp",
    caption: "Por que a fome volta após parar a caneta",
    alt: "Dia 1 do plano — Por que a fome volta após parar a caneta",
  },
  {
    src: "/livro-14.webp",
    caption: "Fome ou vontade de comer? O teste dos 10 minutos",
    alt: "Dia 8 do plano — Fome ou vontade de comer? O teste dos 10 minutos",
  },
  {
    src: "/livro-23.webp",
    caption: "Treino de 15 minutos em casa, sem equipamentos",
    alt: "Dia 16 do plano — Treino de 15 minutos em casa, sem equipamentos",
  },
  {
    src: "/livro-32.webp",
    caption: "Como montar o prato ao comer fora",
    alt: "Dia 24 do plano — Como montar o prato ao comer fora",
  },
];

export type StackItem = ({ image: string; chat?: false } | { chat: true }) & {
  tag: string;
  title: string;
  text: string;
  /** selo que só vale durante o lançamento */
  launchBadge?: string;
  highlight?: boolean;
  /** ocupa a linha inteira no desktop */
  wide?: boolean;
}

export const STACK: readonly StackItem[] = [
  {
    tag: "Livro principal",
    title: "Parei a Caneta: e Agora? (40 páginas)",
    text: "O plano completo de 30 dias.",
    image: IMAGES.heroBook,
    highlight: true,
    wide: true,
  },
  {
    tag: "Bônus 1",
    title: "E depois dos 30 dias?",
    text: "Guia de manutenção para os próximos 6 meses.",
    image: "/bonus-1.webp",
    launchBadge: "Só para os primeiros",
  },
  {
    tag: "Bônus 2",
    title: "Cardápio de transição de 21 dias",
    text: "Comida brasileira e barata, listas de compras e 6 receitas.",
    image: "/bonus-2.webp",
    launchBadge: "Só para os primeiros",
  },
  {
    tag: "Bônus 3",
    title: "Kit Enjoo e Intestino",
    text: "O que comer nos dias ruins e os sinais de alerta.",
    image: "/bonus-3.webp",
    launchBadge: "Só para os primeiros",
  },
  {
    tag: "Bônus 4",
    title: "6 treinos de 15 minutos",
    text: "Em casa, sem equipamento, com versão para dor no joelho.",
    image: "/bonus-4.webp",
    launchBadge: "Só para os primeiros",
  },
  {
    tag: "Bônus 5",
    title: "Caderno de acompanhamento",
    text: "Para imprimir: peso, fome, água, sono e check-ins.",
    image: "/bonus-5.webp",
    launchBadge: "Só para os primeiros",
  },
  {
    tag: "Bônus 6",
    title: "Perguntas para levar ao médico",
    text: "Antes de parar, durante a retirada e se o peso voltar.",
    image: "/bonus-6.webp",
    launchBadge: "Só para os primeiros",
  },
  {
    tag: "Bônus VIP",
    title: "Grupo VIP no WhatsApp",
    text: "Troca de dicas e apoio com quem está na mesma fase.",
    chat: true,
    launchBadge: "SÓ PARA OS PRIMEIROS",
    wide: true,
  },
];

export const SCARCITY_TEXT =
  "Os 6 bônus e o acesso ao Grupo VIP no WhatsApp são para os primeiros compradores e saem da oferta quando o cronômetro zerar.";

export const FOR_WHOM = [
  "Quem parou e sente a fome voltando",
  "Quem vai parar e quer se preparar",
  "Quem ainda usa e quer criar hábitos para não depender só do remédio",
  "Quem não tem tempo nem dinheiro para academia e dieta cara",
] as const;

export const NOT_FOR_WHOM = [
  "Quem procura fórmula mágica",
  "Quem quer parar a caneta sem falar com o médico",
  "Quem não está disposto a fazer 10 minutos por dia",
] as const;

export interface FaqItem {
  question: string;
  answer: string;
  /** resposta usada depois que o lançamento termina */
  answerAfterLaunch?: string;
}

export const FAQ: readonly FaqItem[] = [
  {
    question: "Preciso ter parado a caneta para usar?",
    answer:
      "Não. Serve para quem já parou, para quem vai parar e para quem ainda usa e quer se preparar.",
  },
  {
    question: "Este plano substitui o meu médico?",
    answer:
      "Não. É conteúdo educativo. A decisão de parar ou continuar a caneta é sempre sua com o seu médico. O plano é o que você leva junto.",
  },
  {
    question: "Funciona para Mounjaro, Ozempic e Wegovy?",
    answer:
      "Sim. O plano trata do que acontece quando qualquer caneta de GLP-1 sai do corpo: a fome que volta, o músculo e os hábitos.",
  },
  {
    question: "Como recebo o material?",
    answer:
      "Logo após a confirmação do pagamento, por e-mail e na área de membros da Eduzz. São PDFs para ler no celular, no computador ou imprimir.",
  },
  {
    question: "Preciso de academia ou comida cara?",
    answer:
      "Não. Os treinos são em casa com uma cadeira e uma mochila, e o cardápio usa arroz, feijão, ovo, frango e legumes.",
  },
  {
    question: "E se eu não gostar?",
    answer: "Você tem 7 dias de garantia incondicional.",
  },
  {
    question: "Até quando vale o preço de R$ 37?",
    answer:
      "Até o fim do cronômetro desta página. Depois o preço volta para R$ 80 e os bônus de lançamento saem da oferta.",
    answerAfterLaunch:
      "O preço de lançamento terminou. O valor voltou para R$ 80,00 e os bônus de lançamento saíram da oferta.",
  },
];

export const DISCLAIMER =
  "Conteúdo educativo, baseado em recomendações de nutricionistas e em estudos científicos. Não indica, não prescreve e não substitui medicamento, consulta ou tratamento médico. Não comece, mude ou interrompa um tratamento sem falar com o seu médico. Os resultados variam de pessoa para pessoa. Material independente, sem vínculo com fabricantes. Mounjaro®, Ozempic® e Wegovy® são marcas de seus respectivos donos.";

export const VIP_CHAT = [
  { name: "Ana", text: "Alguma ideia de lanche pra levar ao trabalho?" },
  { name: "", text: "Levei banana e aveia hoje. Foi bem prático!" },
  { name: "Lu", text: "Boa! Vamos trocar mais ideias amanhã?" },
];
