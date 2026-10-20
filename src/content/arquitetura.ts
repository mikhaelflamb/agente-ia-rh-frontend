import type { Camada, CustoCamada } from '../components/LayerPipeline'

export const arquitetura = {
  rotulo: 'PROGRAMADO × IA',
  titulo: ['Oito camadas.', 'Uma chamada de LLM.'],
  subtitulo:
    'Cada mensagem desce a esteira, da camada mais barata para a mais cara. A LLM só entra quando nenhuma regra resolve.',
  legenda: [
    { custo: 'zero', rotulo: 'Zero · sem LLM' },
    { custo: 'embedding', rotulo: 'Só embedding' },
    { custo: 'llm', rotulo: 'Modelo leve · 1 chamada' },
  ] satisfies { custo: CustoCamada; rotulo: string }[],
  rotulosCusto: {
    zero: 'Zero',
    embedding: 'Só embedding',
    llm: 'Modelo leve',
  } satisfies Record<CustoCamada, string>,
  camadas: [
    {
      numero: 1,
      titulo: 'Recepção e controle',
      descricao: 'Webhook, limite por minuto, mídia não suportada',
      custo: 'zero',
    },
    { numero: 2, titulo: 'Identificação', descricao: 'Base local sincronizada do RM', custo: 'zero' },
    {
      numero: 3,
      titulo: 'Atendimento humano ativo',
      descricao: 'Mensagem vai direto ao painel',
      custo: 'zero',
    },
    {
      numero: 4,
      titulo: 'Comandos e mensagens padrão',
      descricao: '“Oi”, “obrigado”, “falar com atendente”',
      custo: 'zero',
    },
    { numero: 5, titulo: 'Filtro de segurança', descricao: 'Ofensas, tentativas de burla', custo: 'zero' },
    {
      numero: 6,
      titulo: 'Respostas aprovadas',
      descricao: 'Busca por similaridade nas perguntas do RH',
      custo: 'embedding',
    },
    {
      numero: 7,
      titulo: 'Resposta gerada (RAG)',
      descricao: 'Trechos filtrados pelo perfil + LLM leve',
      custo: 'llm',
    },
    {
      numero: 8,
      titulo: 'Sem certeza',
      descricao: 'Mensagem padrão + atendente + registro da lacuna',
      custo: 'zero',
    },
  ] satisfies Camada[],
  destaques: [
    {
      titulo: 'Uma chamada faz tudo.',
      texto: 'Redige, classifica o tema e devolve a confiança em formato estruturado.',
    },
    { titulo: 'Cache que aprende.', texto: 'Respostas validadas pelo RH sobem da camada 7 para a 6.' },
    {
      titulo: 'Modelo leve por padrão.',
      texto: 'Trocar de modelo é configuração, não reconstrução.',
    },
  ],
}
