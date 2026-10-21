export interface ItemProduto {
  rotulo: string
  titulo: string
  texto: string
}

export interface Indicador {
  nome: string
  descricao: string
}

export const produto = {
  rotulo: 'VISÃO DO PRODUTO',
  titulo: ['Começa pelo DP.', 'Cresce por conteúdo.'],
  subtitulo: 'Sempre respondendo só com base no conteúdo do RH.',
  cards: [
    {
      rotulo: 'PROBLEMA',
      titulo: 'Dúvidas repetitivas, equipe enxuta.',
      texto: 'Benefícios, prazos e regras chegam por vários canais e nada fica registrado.',
    },
    {
      rotulo: 'PÚBLICO',
      titulo: 'Cerca de 510 colaboradores.',
      texto:
        'CLT e PJ, do administrativo às obras e à conservação. Candidatos externos ficam fora.',
    },
    {
      rotulo: 'ÁREAS',
      titulo: 'DP primeiro.',
      texto: 'Depois, DHO, Comunicação, Segurança do Trabalho e Recrutamento & Seleção.',
    },
  ] satisfies ItemProduto[],
  tituloIndicadores: 'Indicadores de sucesso',
  subtituloIndicadores: 'Metas a validar com o RH após o piloto.',
  indicadores: [
    { nome: 'Resolução sem humano', descricao: '% de conversas encerradas sem transbordo' },
    { nome: 'Precisão validada', descricao: '% de respostas auditadas corretas' },
    { nome: 'Dúvidas sem resposta', descricao: 'Temas que viram conteúdo novo' },
    { nome: 'Adoção', descricao: 'Colaboradores únicos por mês e recorrência' },
    { nome: 'Custo por conversa', descricao: 'LLM + WhatsApp dividido pelo volume' },
    { nome: 'Demanda no DP', descricao: 'Contatos por e-mail e telefone antes e depois' },
  ] satisfies Indicador[],
}
