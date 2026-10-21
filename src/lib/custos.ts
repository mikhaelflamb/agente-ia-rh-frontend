// Cálculo do custo variável mensal (WhatsApp + LLM). Funções puras: na Fase 5 alimentam a calculadora

/** R$ por US$, para converter o custo da LLM (preços conferidos em 21/10/2026) */
export const CAMBIO_REFERENCIA = 5.15

export const PREMISSAS = {
  /** Mensagens do bot por pergunta, em média */
  mensagensPorPergunta: 2,
  /** Mensagens de atendimento grátis por mês por número */
  franquiaWhatsapp: 1000,
  /** R$ por mensagem de atendimento acima da franquia */
  precoMensagem: 0.035,
  /** Fração das perguntas que chegam à LLM */
  fracaoLlm: 0.6,
  /** US$ por resposta do Claude Haiku 5.5 (3.500 tokens de entrada, 250 de saída, +30% pelo tokenizador) */
  precoLlm: 0.0006,
  /** R$ por US$ */
  cambio: CAMBIO_REFERENCIA,
} as const

export interface EntradaCusto {
  perguntas: number
  identificacoes: number
}

export interface ResultadoCusto {
  perguntas: number
  mensagensBot: number
  whatsapp: number
  llm: number
  total: number
}

export function calcularCusto(
  { perguntas, identificacoes }: EntradaCusto,
  p: typeof PREMISSAS = PREMISSAS,
): ResultadoCusto {
  const mensagensBot = perguntas * p.mensagensPorPergunta + identificacoes
  const whatsapp = Math.max(0, mensagensBot - p.franquiaWhatsapp) * p.precoMensagem
  const llm = perguntas * p.fracaoLlm * p.precoLlm * p.cambio
  return { perguntas, mensagensBot, whatsapp, llm, total: whatsapp + llm }
}

const inteiro = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })
const centavos = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** 1500 → "1.500" */
export function formatarNumero(valor: number): string {
  return inteiro.format(valor)
}

/** Valor em reais com 2 casas, como a fórmula calcula: 83,28 → "R$ 83,28" */
export function formatarReal(valor: number): string {
  return `R$ ${centavos.format(valor)}`
}
