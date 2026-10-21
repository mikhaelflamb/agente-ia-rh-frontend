// Cálculo do custo variável mensal (WhatsApp + LLM). Funções puras: alimentam os cenários e a calculadora

/** R$ por US$, para converter o custo da LLM (preços conferidos em 21/10/2026) */
export const CAMBIO_REFERENCIA = 5.15

export const PREMISSAS = {
  /** Mensagens do bot por pergunta, em média */
  mensagensPorPergunta: 2,
  /** Mensagens de atendimento grátis por mês por número */
  franquiaWhatsapp: 1000,
  /** Números de WhatsApp; cada um tem a sua franquia */
  numerosWhatsapp: 1,
  /** R$ por mensagem de atendimento acima da franquia */
  precoMensagem: 0.035,
  /** Fração das perguntas que chegam à LLM */
  fracaoLlm: 0.6,
  /** US$ por resposta do Claude Haiku 5.5 (3.500 tokens de entrada, 250 de saída, +30% pelo tokenizador) */
  precoLlm: 0.0006,
  /** R$ por US$ */
  cambio: CAMBIO_REFERENCIA,
}

export type Premissas = typeof PREMISSAS

export interface EntradaCusto {
  perguntas: number
  identificacoes: number
  /** Ausentes, valem as PREMISSAS (é o caso dos cenários) */
  mensagensPorPergunta?: number
  fracaoLlm?: number
  numerosWhatsapp?: number
}

export interface ResultadoCusto {
  perguntas: number
  mensagensBot: number
  /** Mensagens acima da franquia somada dos números */
  mensagensPagas: number
  whatsapp: number
  llm: number
  total: number
  /** Total ÷ perguntas (0 sem perguntas) */
  porPergunta: number
}

export function calcularCusto(entrada: EntradaCusto, p: Premissas = PREMISSAS): ResultadoCusto {
  const { perguntas, identificacoes } = entrada
  const mensagensPorPergunta = entrada.mensagensPorPergunta ?? p.mensagensPorPergunta
  const fracaoLlm = entrada.fracaoLlm ?? p.fracaoLlm
  const numeros = entrada.numerosWhatsapp ?? p.numerosWhatsapp

  const mensagensBot = perguntas * mensagensPorPergunta + identificacoes
  const mensagensPagas = Math.max(0, mensagensBot - p.franquiaWhatsapp * numeros)
  const whatsapp = mensagensPagas * p.precoMensagem
  const llm = perguntas * fracaoLlm * p.precoLlm * p.cambio
  const total = whatsapp + llm
  return {
    perguntas,
    mensagensBot,
    mensagensPagas,
    whatsapp,
    llm,
    total,
    porPergunta: perguntas > 0 ? total / perguntas : 0,
  }
}

const inteiro = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })
const centavos = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const fracao = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
})

/** 1500 → "1.500" */
export function formatarNumero(valor: number): string {
  return inteiro.format(valor)
}

/** Valor em reais com 2 casas, como a fórmula calcula: 83,28 → "R$ 83,28" */
export function formatarReal(valor: number): string {
  return `R$ ${centavos.format(valor)}`
}

/** Frações de centavo com até 4 casas: 0,0555 → "R$ 0,0555" */
export function formatarRealFracao(valor: number): string {
  return `R$ ${fracao.format(valor)}`
}
