export interface Fase {
  rotulo: string
  nome: string
  texto: string
  destaque?: boolean
  /** Portão que separa esta fase da seguinte */
  portao?: string
}

export const fases = {
  rotulo: 'ESCOPO E FASES',
  titulo: ['Cinco fases.', 'Quatro portões.'],
  subtitulo:
    'A plataforma inteira é feita na Fase 0. As seguintes só acrescentam temas, áreas e, por último, dados pessoais.',
  lista: [
    {
      rotulo: 'FASE 0',
      nome: 'Fundação',
      texto:
        'API oficial do WhatsApp, identificação, sincronização do RM, esteira de camadas, painéis.',
      portao: 'Parecer jurídico',
    },
    {
      rotulo: 'FASE 1 · PILOTO',
      nome: 'Vale Alimentação/Refeição',
      texto: 'Tema único, grupo restrito, auditoria semanal pelo RH.',
      destaque: true,
      portao: 'Precisão aprovada',
    },
    {
      rotulo: 'FASE 2',
      nome: 'DP completo',
      texto:
        'VT, Odontológico, Assiduidade, ATS, Day Off, Férias, Seguro de Vida. Todo o Grupo.',
      portao: 'Temas homologados',
    },
    {
      rotulo: 'FASE 3',
      nome: 'Demais áreas',
      texto:
        'Plano de Saúde, DHO, Comunicação, Segurança do Trabalho, R&S. Uma fila por área.',
      portao: 'Novo parecer',
    },
    {
      rotulo: 'FASE 4',
      nome: 'Consultas no RM',
      texto: 'Saldo de férias, holerite, banco de horas. Exige novo parecer jurídico.',
    },
  ] satisfies Fase[],
  tituloForaEscopo: 'Fora do escopo do MVP',
  foraEscopo: [
    'Mensagens ativas',
    'Menus de opções',
    'Áudio',
    'Espanhol',
    'Ações transacionais',
    'Candidatos externos',
  ],
}
