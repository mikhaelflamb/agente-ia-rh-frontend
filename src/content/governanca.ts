export const governanca = {
  rotulo: 'GOVERNANÇA',
  titulo: ['RH dono do conteúdo.', 'TI dona da plataforma.'],
  subtitulo: 'Papéis propostos, ainda sem todos os nomes.',
  papeis: [
    {
      rotulo: 'DONO DO PRODUTO',
      nome: 'Renata (Pessoas)',
      texto: 'Prioriza temas, aprova mudanças de comportamento.',
    },
    {
      rotulo: 'CURADOR POR ÁREA',
      nome: 'Um por área de Pessoas',
      texto: 'Escreve, revisa e mantém a base do seu tema.',
    },
    { rotulo: 'VALIDADORES', nome: 'A indicar pelo RH', texto: 'Auditam conversas no piloto.' },
    { rotulo: 'ATENDENTES', nome: 'Equipe do DP', texto: 'Assumem os transbordos da fila.' },
    {
      rotulo: 'RESPONSÁVEL TÉCNICO',
      nome: 'Mikhael (TI)',
      texto: 'Plataforma, integrações, custos, segurança.',
    },
    { rotulo: 'JURÍDICO', nome: 'A formalizar', texto: 'Identificação, retenção, aviso de privacidade.' },
  ],
  tituloPainel: 'Painel do RH',
  textoPainel: 'O que o RH acompanha toda semana no piloto e, depois, todo mês.',
  itensPainel: [
    'Volume por tema e unidade',
    'Resolução sem humano',
    'Dúvidas sem resposta',
    'Conversas para auditoria',
    'Alertas de conduta',
    'Itens com revisão vencida',
    'Custo do mês',
  ],
  mockup: {
    titulo: 'Painel do RH',
    selo: 'Ilustrativo',
    tituloGrafico: 'Conversas por dia',
    aviso: 'Números fictícios, só para ilustrar.',
  },
}

/** Dados FICTÍCIOS do mockup do painel. Não representam nenhuma medição real */
export const MOCK_PAINEL = {
  indicadores: [
    { rotulo: 'Conversas', valor: '312' },
    { rotulo: 'Sem humano', valor: '81%' },
    { rotulo: 'Lacunas', valor: '14' },
  ],
  dias: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
  conversasPorDia: [58, 64, 49, 71, 52, 11, 7],
}
