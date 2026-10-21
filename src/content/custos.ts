import type { EntradaCusto } from '../lib/custos'

export interface Cenario extends EntradaCusto {
  rotulo: string
  destaque?: boolean
}

export const custos = {
  rotulo: 'CUSTOS OPERACIONAIS',
  titulo: 'Menos de R$ 200 por mês.',
  subtitulo:
    'Com até 550 colaboradores, o custo variável fica baixo mesmo em uso alto. O WhatsApp é quase todo o custo; a IA fica abaixo de R$ 6 por mês.',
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
        '1.000 mensagens de atendimento grátis por mês por número; acima disso, cerca de R$ 0,035 por mensagem, com desconto por volume.',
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
      valor: '0,0006',
      legenda: 'US$ por resposta (Claude Haiku 5.5).',
    },
  ],
  calculadora: {
    titulo: 'Calcule com os seus números',
    voltar: 'Voltar ao cenário médio',
    perguntas: 'Perguntas por mês',
    mensagensPorPergunta: 'Mensagens do bot por pergunta',
    pctLlm: '% que chega à LLM',
    identificacoes: 'Identificações por mês',
    numeros: 'Números de WhatsApp',
    opcaoNumeros: (n: number, gratis: string) =>
      `${n} ${n === 1 ? 'número' : 'números'} · ${gratis} grátis`,
    total: 'Total por mês',
    porPergunta: (valor: string) => `${valor} por pergunta`,
    rotuloBarra: (whatsapp: string, llm: string) =>
      `Composição do total: WhatsApp ${whatsapp}, LLM ${llm}`,
    mensagensPagas: 'Mensagens pagas',
    deMensagens: (total: string) => `de ${total} enviadas`,
    whatsapp: 'WhatsApp',
    llm: 'LLM',
    nota: (franquia: string, tarifa: string, cambio: string) =>
      `Cada número tem ${franquia} mensagens de atendimento grátis por mês; acima disso, ${tarifa} por mensagem. O custo da LLM, em dólar, é convertido a ${cambio} por US$. Preços conferidos em 21/10/2026.`,
  },
  nota:'Custos fixos a levantar: número dedicado, verificação no Meta Business, hospedagem com HTTPS público, banco com busca vetorial e horas do RH. Preços conferidos em 21/10/2026.',
}
