export const schoolStats = [
  {
    value: "1.226",
    label: "estudantes",
    detail: "602 pela manhã, 546 à tarde e 78 à noite",
  },
  {
    value: "41",
    label: "turmas",
    detail: "19 pela manhã, 19 à tarde e 3 à noite",
  },
  {
    value: "3",
    label: "turnos",
    detail: "Atendimento de manhã, à tarde e à noite",
  },
  {
    value: "70",
    label: "anos de história",
    detail: "Educação pública em Santa Cruz do Sul desde 1956",
  },
];
export const managementTeam = [
  { name: "Janaína Venzon", role: "Diretora" },
  { name: "Fernanda Goldschmidt", role: "Vice-diretora geral" },
  { name: "Alessandra G. Eidt", role: "Vice-diretora da manhã" },
  { name: "Zuleica Weigert", role: "Vice-diretora da tarde" },
  { name: "Silvana Lopes", role: "Vice-diretora da noite" },
  { name: "Adilani Prochnow", role: "Financeiro" },
];

export const stageStats = [
  { title: "Anos iniciais", value: "10 turmas", detail: "Ensino Fundamental" },
  { title: "Anos finais", value: "8 turmas", detail: "Ensino Fundamental" },
  { title: "Ensino Médio", value: "23 turmas", detail: "Manhã, tarde e noite" },
];

export const accessSchedules = [
  {
    shift: "Manhã",
    gate: "Portão da Rua Galvão Costa",
    entry: [
      { time: "7:15", label: "Abertura do portão" },
      { time: "7:30", label: "Sinal, estudantes em sala" },
      { time: "7:35", label: "Fechamento do portão" },
    ],
    exit: [
      { time: "11:38", label: "Abertura para o Ensino Fundamental" },
      { time: "11:50", label: "Fechamento para o Ensino Fundamental" },
      { time: "12:27", label: "Abertura para o Ensino Médio" },
      { time: "12:35", label: "Fechamento para o Ensino Médio" },
    ],
  },
  {
    shift: "Tarde",
    gate: "Portão da Rua Galvão Costa",
    entry: [
      { time: "13:00", label: "Abertura do portão" },
      { time: "13:15", label: "Sinal, estudantes em sala" },
      { time: "13:20", label: "Fechamento do portão" },
    ],
    exit: [
      { time: "17:23", label: "Abertura para o Ensino Fundamental" },
      { time: "17:35", label: "Fechamento para o Ensino Fundamental" },
      { time: "18:12", label: "Abertura para o Ensino Médio" },
      { time: "18:20", label: "Fechamento para o Ensino Médio" },
    ],
  },
  {
    shift: "Noite",
    gate: "Portão da Travessa Sergipe",
    entry: [
      { time: "18:35", label: "Abertura do portão" },
      { time: "18:55", label: "Sinal, estudantes em sala" },
      { time: "18:57", label: "Fechamento do portão" },
    ],
    exit: [
      { time: "22:15", label: "Abertura às segundas, terças, quintas e sextas" },
      { time: "23:00", label: "Abertura às quartas-feiras" },
    ],
  },
];

export type PeriodRow = {
  label: string;
  start: string;
  end: string;
  kind?: "class" | "break" | "async";
};

export type PeriodSchedule = {
  id: string;
  shift: "Manhã" | "Tarde" | "Noite";
  stage: string;
  rows: PeriodRow[];
};

export const periodSchedules: PeriodSchedule[] = [
  {
    id: "manha-iniciais",
    shift: "Manhã",
    stage: "Anos iniciais",
    rows: [
      { label: "1º período", start: "7:30", end: "8:15" },
      { label: "2º período", start: "8:15", end: "9:00" },
      { label: "Intervalo", start: "9:00", end: "9:15", kind: "break" },
      { label: "3º período", start: "9:15", end: "10:00" },
      { label: "4º período", start: "10:00", end: "10:50" },
      { label: "5º período", start: "10:50", end: "11:40" },
    ],
  },
  {
    id: "manha-finais",
    shift: "Manhã",
    stage: "Anos finais",
    rows: [
      { label: "1º período", start: "7:30", end: "8:18" },
      { label: "2º período", start: "8:18", end: "9:06" },
      { label: "3º período", start: "9:06", end: "9:54" },
      { label: "Intervalo", start: "9:54", end: "10:09", kind: "break" },
      { label: "4º período", start: "10:09", end: "10:57" },
      { label: "5º período", start: "10:57", end: "11:45" },
    ],
  },
  {
    id: "manha-medio",
    shift: "Manhã",
    stage: "Ensino Médio",
    rows: [
      { label: "1º período", start: "7:30", end: "8:18" },
      { label: "2º período", start: "8:18", end: "9:06" },
      { label: "3º período", start: "9:06", end: "9:54" },
      { label: "4º período", start: "9:54", end: "10:42" },
      { label: "Intervalo", start: "10:42", end: "10:57", kind: "break" },
      { label: "5º período", start: "10:57", end: "11:45" },
      { label: "6º período", start: "11:45", end: "12:30" },
    ],
  },
  {
    id: "tarde-iniciais",
    shift: "Tarde",
    stage: "Anos iniciais",
    rows: [
      { label: "1º período", start: "13:15", end: "14:00" },
      { label: "2º período", start: "14:00", end: "14:45" },
      { label: "Intervalo", start: "14:45", end: "15:00", kind: "break" },
      { label: "3º período", start: "15:00", end: "15:45" },
      { label: "4º período", start: "15:45", end: "16:35" },
      { label: "5º período", start: "16:35", end: "17:25" },
    ],
  },
  {
    id: "tarde-finais",
    shift: "Tarde",
    stage: "Anos finais",
    rows: [
      { label: "1º período", start: "13:15", end: "14:03" },
      { label: "2º período", start: "14:03", end: "14:51" },
      { label: "3º período", start: "14:51", end: "15:39" },
      { label: "Intervalo", start: "15:39", end: "15:54", kind: "break" },
      { label: "4º período", start: "15:54", end: "16:42" },
      { label: "5º período", start: "16:42", end: "17:30" },
    ],
  },
  {
    id: "tarde-medio",
    shift: "Tarde",
    stage: "Ensino Médio",
    rows: [
      { label: "1º período", start: "13:15", end: "14:03" },
      { label: "2º período", start: "14:03", end: "14:51" },
      { label: "3º período", start: "14:51", end: "15:39" },
      { label: "4º período", start: "15:39", end: "16:27" },
      { label: "Intervalo", start: "16:27", end: "16:42", kind: "break" },
      { label: "5º período", start: "16:42", end: "17:30" },
      { label: "6º período", start: "17:30", end: "18:15" },
    ],
  },
  {
    id: "noite-medio",
    shift: "Noite",
    stage: "Ensino Médio",
    rows: [
      { label: "Atividade assíncrona", start: "17:45", end: "18:35", kind: "async" },
      { label: "Intervalo", start: "18:35", end: "18:55", kind: "break" },
      { label: "1º período", start: "18:55", end: "19:45" },
      { label: "2º período", start: "19:45", end: "20:35" },
      { label: "3º período", start: "20:35", end: "21:25" },
      { label: "4º período", start: "21:25", end: "22:15" },
      { label: "5º período às quartas", start: "22:15", end: "23:00" },
    ],
  },
];

export const trimesterDates = [
  { title: "1º trimestre", period: "18/02 a 22/05", days: "64 dias letivos" },
  { title: "2º trimestre", period: "25/05 a 04/09", days: "67 dias letivos" },
  { title: "3º trimestre", period: "08/09 a 18/12", days: "71 dias letivos" },
];

export const calendarEvents = [
  { date: "18 FEV", title: "Início do ano letivo", category: "Ano letivo" },
  { date: "26 MAR", title: "Entrega de certificados", category: "70 anos" },
  { date: "28 MAR", title: "Aniversário da escola", category: "Sábado letivo" },
  { date: "11 ABR", title: "Jantar-baile de 70 anos", category: "Comunidade" },
  { date: "27 JUN", title: "Festa Junina", category: "Comunidade" },
  { date: "27-31 JUL", title: "Recesso escolar", category: "Calendário" },
  { date: "13 AGO", title: "Reunião geral do 2º trimestre", category: "Famílias" },
  { date: "15-23 SET", title: "Jogos de Integração Ernesto", category: "Esporte" },
  { date: "17 OUT", title: "Dia da Família", category: "Sábado letivo" },
  { date: "04 DEZ", title: "Apresentação de Natal", category: "Comunidade" },
  { date: "18 DEZ", title: "Término do ano letivo", category: "Ano letivo" },
  { date: "28 DEZ", title: "Formatura", category: "Celebração" },
];

export const evaluationBreakdown = [
  { label: "Avaliação escrita trimestral", value: "6,0", width: "60%" },
  { label: "Avaliação oral ou atividades", value: "2,5", width: "25%" },
  { label: "Avaliação socioemocional", value: "0,5", width: "5%" },
  { label: "Frequência escolar", value: "0,5", width: "5%" },
  { label: "Avaliações externas", value: "0,5", width: "5%" },
];

export const transversalThemes = [
  { date: "06-10 ABR", title: "Alimentação Saudável", audience: "Turmas 11 e 12" },
  { date: "19-25 ABR", title: "Povos Indígenas", audience: "Turmas 31 e 32" },
  { date: "01-05 JUN", title: "Meio Ambiente", audience: "Turmas 41 e 42" },
  { date: "12 AGO", title: "Direitos Humanos", audience: "Turmas 91 e 92" },
  { date: "21-28 AGO", title: "Pessoa com Deficiência", audience: "Turmas 81 e 82" },
  { date: "01-07 SET", title: "Semana da Pátria", audience: "Turmas 21 e 22" },
  { date: "13-20 SET", title: "Semana Farroupilha", audience: "Turmas 51 e 52" },
  { date: "21-25 SET", title: "Sustentabilidade", audience: "2ª série do Ensino Médio" },
  { date: "05-09 OUT", title: "Criança e Adolescente", audience: "Anos iniciais" },
  { date: "13 OUT", title: "Redução do Risco de Desastres", audience: "Turmas 71 e 72" },
  { date: "16-20 NOV", title: "Consciência Negra", audience: "1ª série do Ensino Médio" },
  { date: "23-27 NOV", title: "Maria da Penha nas Escolas", audience: "2ª série do Ensino Médio" },
];

export const schoolDocuments = [
  {
    title: "Calendário escolar 2026",
    description: "Trimestres, recessos, reuniões, eventos e dias letivos.",
    href: "/documentos/calendario-escolar-2026.pdf",
    format: "PDF",
    audience: "Estudantes e famílias",
  },
  {
    title: "Horários de entrada e saída",
    description: "Abertura e fechamento dos portões nos três turnos.",
    href: "/documentos/horarios-portoes-2026.pdf",
    format: "PDF",
    audience: "Estudantes e famílias",
  },
  {
    title: "Horários dos períodos",
    description: "Sinais, períodos e intervalos da manhã, tarde e noite.",
    href: "/documentos/horarios-periodos-2026.pdf",
    format: "PDF",
    audience: "Estudantes e famílias",
  },
  {
    title: "Cardápio escolar 2026",
    description: "Documento oficial da alimentação escolar da SEDUC/RS.",
    href: "/documentos/cardapio-2026.pdf",
    format: "PDF",
    audience: "Estudantes e famílias",
  },
  {
    title: "Requerimento de avaliação atrasada",
    description: "Formulário para solicitar nova data de avaliação, com justificativa.",
    href: "/documentos/requerimento-avaliacao-atrasada-2026.pdf",
    format: "PDF",
    audience: "Estudantes e famílias",
  },
  {
    title: "Instrumentos avaliativos",
    description: "Critérios e pontuações adotados no ano letivo de 2026.",
    href: "/documentos/instrumentos-avaliativos-2026.docx",
    format: "DOCX",
    audience: "Comunidade escolar",
  },
  {
    title: "Temas transversais 2026",
    description: "Normativas, objetivos e cronograma do trabalho pedagógico.",
    href: "/documentos/temas-transversais-2026.pdf",
    format: "PDF",
    audience: "Comunidade escolar",
  },
];
