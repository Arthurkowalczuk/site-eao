export type MenuDay = {
  short: string;
  label: string;
  meals: string[];
};

export type MenuWeek = {
  week: number;
  days: MenuDay[];
};

export const schoolMenu: MenuWeek[] = [
  {
    week: 1,
    days: [
      {
        short: "Seg",
        label: "Segunda-feira",
        meals: [
          "Arroz cozido",
          "Lentilha com cebola e alho",
          "Ovo mexido",
          "Gratinado de hortaliças com batata, cenoura, milho, queijo e molho branco",
        ],
      },
      {
        short: "Ter",
        label: "Terça-feira",
        meals: [
          "Macarrão à bolonhesa",
          "Feijão preto cozido",
          "Salada de cenoura com chuchu",
          "Laranja picada",
        ],
      },
      {
        short: "Qua",
        label: "Quarta-feira",
        meals: [
          "Arroz com molho de frango ou risoto",
          "Feijão preto cozido",
          "Batata-doce caramelada",
          "Salada de tomate e alface",
        ],
      },
      {
        short: "Qui",
        label: "Quinta-feira",
        meals: [
          "Arroz cozido",
          "Feijão preto cozido",
          "Frango com molho",
          "Salada de beterraba cozida com tempero verde",
        ],
      },
      {
        short: "Sex",
        label: "Sexta-feira",
        meals: [
          "Pão tipo massinha com molho de frango e alface picada",
          "Suco de laranja",
          "Maçã",
        ],
      },
    ],
  },
  {
    week: 2,
    days: [
      {
        short: "Seg",
        label: "Segunda-feira",
        meals: [
          "Macarrão com molho vermelho",
          "Lentilha com cebola e alho",
          "Omelete simples",
          "Salada de beterraba cozida com tempero verde",
          "Abacaxi picado",
        ],
      },
      {
        short: "Ter",
        label: "Terça-feira",
        meals: [
          "Polenta com molho de frango",
          "Feijão preto cozido",
          "Salada de tomate e alface",
          "Torta de bolacha com creme de chocolate 50% cacau",
        ],
      },
      {
        short: "Qua",
        label: "Quarta-feira",
        meals: [
          "Arroz cozido",
          "Feijão preto cozido",
          "Iscas de carne com molho",
          "Moranga caramelada",
          "Salada de repolho roxo",
          "Mamão",
        ],
      },
      {
        short: "Qui",
        label: "Quinta-feira",
        meals: [
          "Arroz cozido",
          "Feijão preto cozido",
          "Sardinha ao molho vermelho",
          "Purê de batata",
          "Salada de cenoura cozida com tempero verde",
        ],
      },
      {
        short: "Sex",
        label: "Sexta-feira",
        meals: [
          "Macarrão com molho de frango",
          "Feijão preto cozido",
          "Salada de tomate",
          "Suco de uva",
          "Pera",
        ],
      },
    ],
  },
  {
    week: 3,
    days: [
      {
        short: "Seg",
        label: "Segunda-feira",
        meals: [
          "Arroz cozido",
          "Lentilha com cebola e alho",
          "Omelete de legumes com milho, cenoura e tomate",
          "Couve refogada com farinha de mandioca",
          "Salada de beterraba cozida com alface",
        ],
      },
      {
        short: "Ter",
        label: "Terça-feira",
        meals: [
          "Arroz cozido",
          "Feijão preto cozido",
          "Carne de panela",
          "Salada de repolho e tomate",
          "Bergamota",
        ],
      },
      {
        short: "Qua",
        label: "Quarta-feira",
        meals: [
          "Arroz cozido",
          "Lentilha com cebola e alho",
          "Carne suína com aipim",
          "Salada de alface",
        ],
      },
      {
        short: "Qui",
        label: "Quinta-feira",
        meals: [
          "Polenta com carne moída",
          "Feijão preto cozido",
          "Salada de repolho com tomate",
        ],
      },
      {
        short: "Sex",
        label: "Sexta-feira",
        meals: [
          "Pão tipo massinha com molho de frango e alface picada",
          "Suco de laranja com cenoura, sem açúcar",
          "Banana-prata",
        ],
      },
    ],
  },
  {
    week: 4,
    days: [
      {
        short: "Seg",
        label: "Segunda-feira",
        meals: [
          "Polenta com molho vermelho",
          "Lentilha com cebola e alho",
          "Ovo cozido",
          "Milho em espiga",
          "Salada de alface",
        ],
      },
      {
        short: "Ter",
        label: "Terça-feira",
        meals: [
          "Macarrão com carne de panela",
          "Feijão preto cozido",
          "Couve refogada",
          "Salada de beterraba crua",
          "Manga",
        ],
      },
      {
        short: "Qua",
        label: "Quarta-feira",
        meals: [
          "Arroz cozido",
          "Lentilha com cebola e alho",
          "Frango assado",
          "Salada de batata com cenoura, ovo picado e tempero verde",
          "Sagu com suco de uva",
        ],
      },
      {
        short: "Qui",
        label: "Quinta-feira",
        meals: [
          "Arroz cozido",
          "Strogonoff",
          "Batata à dorê",
          "Salada de cenoura cozida com tempero verde",
        ],
      },
      {
        short: "Sex",
        label: "Sexta-feira",
        meals: [
          "Risoto",
          "Feijão preto cozido",
          "Salada de vagem com ovo cozido",
          "Limonada",
          "Melancia",
        ],
      },
    ],
  },
  {
    week: 5,
    days: [
      {
        short: "Seg",
        label: "Segunda-feira",
        meals: [
          "Arroz cozido",
          "Lentilha com cebola e alho",
          "Torta de hortaliças",
          "Omelete simples",
          "Salada de tomate e alface",
          "Bergamota",
        ],
      },
      {
        short: "Ter",
        label: "Terça-feira",
        meals: [
          "Arroz cozido",
          "Feijão preto cozido",
          "Frango com molho",
          "Purê de batata",
          "Salada de chuchu com tempero verde",
        ],
      },
      {
        short: "Qua",
        label: "Quarta-feira",
        meals: [
          "Arroz cozido",
          "Feijão preto cozido",
          "Iscas de carne com molho",
          "Milho em espiga",
          "Salada mista de alface, repolho e cenoura",
        ],
      },
      {
        short: "Qui",
        label: "Quinta-feira",
        meals: [
          "Arroz cozido",
          "Lentilha turbinada com cebola, alho, cenoura, batata e carne moída",
          "Farofa de farinha de milho com couve",
          "Laranja picada",
        ],
      },
      {
        short: "Sex",
        label: "Sexta-feira",
        meals: [
          "Pão tipo massinha com molho de carne moída e alface picada",
          "Suco de maçã",
          "Pêssego",
        ],
      },
    ],
  },
];
