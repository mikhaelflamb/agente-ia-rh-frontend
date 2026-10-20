// Cálculo do custo variável mensal (WhatsApp + LLM). Funções puras: na Fase 5 alimentam a calculadora

export const PREMISSAS = {
  /** Mensagens do bot por pergunta, em média */
  mensagensPorPergunta: 2,
  /** Mensagens de atendimento grátis por mês por número */
  franquiaWhatsapp: 1000,
  /** US$ por mensagem de atendimento acima da franquia */
  precoMensagem: 0.0068,
  /** Fração das perguntas que chegam à LLM */
  fracaoLlm: 0.6,
  /** US$ por resposta de LLM leve */
  precoLlm: 0.005,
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
  const llm = perguntas * p.fracaoLlm * p.precoLlm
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

/** Valor de linha, arredondado a 10 centavos: 15,64 → "US$ 15,60" */
export function formatarDolar(valor: number): string {
  return `US$ ${centavos.format(Math.round(valor * 10) / 10)}`
}

/** Total aproximado em dólares inteiros: 20,14 → "~US$ 20" */
export function formatarTotal(valor: number): string {
  return `~US$ ${inteiro.format(Math.round(valor))}`
}
