import type { EntradaCusto } from '../lib/custos'

export interface Cenario extends EntradaCusto {
  rotulo: string
  destaque?: boolean
}

export const custos = {
  rotulo: 'CUSTOS OPERACIONAIS',
  titulo: 'Dezenas de dólares por mês.',
  subtitulo:
    'Com até 550 colaboradores, o custo variável (WhatsApp + LLM) fica baixo mesmo em uso alto. O custo relevante está no desenvolvimento, na hospedagem e nas horas do RH.',
  cenarios: [
    { rotulo: 'CENÁRIO BAIXO', perguntas: 500, identificacoes: 200 },
    { rotulo: 'CENÁRIO MÉDIO · REFERÊNCIA', perguntas: 1500, identificacoes: 300, destaque: true },
    { rotulo: 'CENÁRIO ALTO', perguntas: 3000, identificacoes: 400 },
  ] satisfies Cenario[],
  porMes: (perguntas: string) => `por mês · ${perguntas} perguntas`,
  linhas: {
    mensagensBot: 'Mensagens do bot',
    whatsapp: 'WhatsApp',
    llm: 'LLM',
  },
  tituloMeta: 'Como a Meta cobra',
  passosMeta: [
    {
      titulo:
        'Cobra por mensagem entregue pela empresa. Mensagens do colaborador são grátis.',
    },
    {
      titulo:
        '1.000 mensagens de atendimento grátis por mês por número; acima disso, cerca de US$ 0,0068 por mensagem.',
    },
    {
      titulo:
        'Resposta livre só na janela de 24 h. Fora dela, mensagem de modelo aprovada, cobrada.',
    },
  ],
  tituloPremissas: 'Premissas',
  premissas: [
    { valor: '2', legenda: 'mensagens do bot por pergunta, em média.' },
    {
      valor: '60%',
      legenda: 'das perguntas chegam à LLM; o resto é regra ou resposta aprovada.',
    },
    {
      valor: '0,005',
      legenda: 'US$ por resposta de LLM leve (3.500 tokens de entrada, 250 de saída).',
    },
  ],
  nota: 'Custos fixos a levantar: número dedicado, verificação no Meta Business, hospedagem com HTTPS público, banco com busca vetorial e horas do RH.',
}
