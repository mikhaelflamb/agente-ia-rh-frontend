export const atendente = {
  rotulo: 'TRANSBORDO',
  titulo: ['Quando o bot não sabe,', 'uma pessoa assume.'],
  subtitulo: 'No mesmo número de WhatsApp, pela fila da área responsável.',
  rotuloGatilho: 'GATILHO',
  gatilhos: ['Colaborador pede', 'Sem certeza duas vezes', 'Tema sensível', 'Insatisfação explícita'],
  passos: [
    { titulo: 'Bot avisa e informa o horário.' },
    { titulo: 'Conversa entra na fila com nome, perfil e resumo.' },
    { titulo: 'Atendente assume; o bot silencia.' },
    { titulo: 'Ao encerrar, pode sugerir a resposta para a base.' },
  ],
  aviso: {
    destaque: 'Ponto a alinhar com o RH.',
    texto:
      'O consolidado de 20/10 prevê só o envio do contato da área. Este modelo exige pessoas escaladas, horário e um painel, e precisa ser confirmado com a Renata antes do desenvolvimento.',
  },
  tituloPainel: 'Painel de atendimento',
  opcoesPainel: [
    {
      rotulo: 'RECOMENDADO PARA O PILOTO',
      titulo: 'Painel próprio, mínimo',
      texto:
        'Fila, assumir, responder, encerrar. Sem mensalidade, integrado ao RM. Mais escopo para a TI.',
      recomendado: true,
    },
    {
      rotulo: 'ALTERNATIVA',
      titulo: 'Plataforma de mercado',
      texto:
        'Painel pronto, app móvel, relatórios. Mensalidade por usuário e dados em mais um fornecedor.',
      recomendado: false,
    },
  ],
}
