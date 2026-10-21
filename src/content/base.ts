// Dados de exemplo da tela Base: usados quando a API (GET /api/base e /api/temas) está offline

export interface ItemBase {
  area: string
  tema: string
  pergunta: string
  variacoes: string[]
  resposta: string
  publico: string
  sensivel: boolean
  revisao: string
}

export type StatusTema = 'piloto' | 'a-preencher' | 'aguarda-definicoes'

export interface TemaBase {
  ordem: number
  tema: string
  status: StatusTema
}

export const rotulosStatus: Record<StatusTema, string> = {
  piloto: 'Piloto',
  'a-preencher': 'A preencher',
  'aguarda-definicoes': 'Aguarda definições',
}

export const itemExemplo: ItemBase = {
  area: 'DP',
  tema: 'Vale Alimentação e Refeição',
  pergunta: 'Qual o valor do vale?',
  variacoes: ['Quanto é o VA?', 'Quanto cai no Ticket?'],
  resposta:
    'O valor integral é R$ 1.222,00 e pode ser dividido entre Alimentação e Refeição.',
  publico: 'todos',
  sensivel: false,
  revisao: 'DP',
}

export const temas: TemaBase[] = [
  { ordem: 1, tema: 'Vale Alimentação / Refeição', status: 'piloto' },
  { ordem: 2, tema: 'Vale Transporte', status: 'a-preencher' },
  { ordem: 3, tema: 'Plano Odontológico', status: 'a-preencher' },
  { ordem: 4, tema: 'Assiduidade', status: 'a-preencher' },
  { ordem: 5, tema: 'Adicional por Tempo de Serviço', status: 'a-preencher' },
  { ordem: 6, tema: 'Day Off', status: 'a-preencher' },
  { ordem: 7, tema: 'Férias (regras gerais)', status: 'a-preencher' },
  { ordem: 8, tema: 'Seguro de Vida', status: 'a-preencher' },
  { ordem: 9, tema: 'Plano de Saúde', status: 'aguarda-definicoes' },
]

export const base = {
  rotulo: 'BASE DE CONHECIMENTO',
  titulo: ['Conteúdo do RH,', 'marcado por público.'],
  subtitulo:
    'É o marcador de público que personaliza, sem a LLM “decidir” quem tem direito a quê.',
  rotuloItem: 'UM ITEM DA BASE',
  campos: {
    areaTema: 'Área / tema',
    pergunta: 'Pergunta principal',
    variacoes: 'Variações',
    resposta: 'Resposta aprovada',
    publico: 'Aplica-se a',
    sensivel: 'Sensível',
    revisao: 'Revisão',
  },
  rotuloPersonaliza: 'COMO PERSONALIZA',
  personaliza: [
    { titulo: 'Perfil vem do RM', texto: 'Cargo, nível, contrato, área, unidade' },
    {
      titulo: 'Filtro por regra',
      texto: 'Um analista CLT nunca recebe o trecho dos gerentes PJ',
    },
    { titulo: 'LLM só vê o filtrado', texto: 'Menos tokens, menos erro, auditável' },
  ],
  tituloTemas: 'Ordem dos temas',
  offline: 'Mostrando dados de exemplo; a API está offline.',
  carregando: 'Carregando a base de conhecimento…',
  /** Tema da ficha "UM ITEM DA BASE": o primeiro item dele vindo da API */
  temaFicha: 'Vale Alimentação',
  publicoTodos: 'todos',
  personalizacao: {
    titulo: 'Veja a personalização',
    subtitulo:
      'Escolha um perfil e veja só os itens que ele recebe. Repare no Plano de Saúde: cada perfil vê um plano diferente, ou nenhum.',
    carregando: 'Carregando itens…',
    erro: 'Não consegui carregar os itens deste perfil. Confira se o back-end está rodando e recarregue a página.',
    vazio: 'Este número não recebe nenhum item: o canal é exclusivo para colaboradores cadastrados.',
    total: (n: number) => `${n} ${n === 1 ? 'item' : 'itens'}`,
    temaDestaque: 'Plano de Saúde',
    destaque: 'Muda por perfil',
    offline: 'A personalização precisa da API. Suba o back-end para ver os itens de cada perfil.',
  },
}
