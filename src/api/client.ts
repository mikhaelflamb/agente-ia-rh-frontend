// Base das chamadas: vazio significa mesma origem (proxy do Vite em /api)
const BASE_URL = import.meta.env.VITE_API_URL ?? ''

async function request<T>(caminho: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${caminho}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  if (!res.ok) {
    throw new Error(`Falha na requisição ${caminho}: ${res.status} ${res.statusText}`)
  }

  return (await res.json()) as T
}

export type TipoChamadaLlm = 'reescrita' | 'resumo' | 'resposta'

export interface HealthResponse {
  status: string
  servico: string
  versao: string
  llm: 'claude' | 'roteirizado'
  horario: string
}

export interface Perfil {
  id: string
  nome: string
  /** Ausente no "Número não cadastrado" */
  primeiroNome?: string
  telefone: string
  cadastrado: boolean
  cargo?: string
  nivel?: string
  contrato?: string
  area?: string
  unidade?: string
  ficticio: boolean
}

export type NumeroCamada = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export interface PassoTrilha {
  camada: NumeroCamada
  nome: string
  resultado: 'passou' | 'resolveu' | 'pulou'
}

export type ModoLlm = 'claude' | 'roteirizado' | 'fallback' | 'orcamento-esgotado'

export interface ChatRequest {
  perfilId: string
  mensagem: string
  sessaoId?: string
}

export interface ChatResponse {
  sessaoId: string
  respostas: string[]
  camada: NumeroCamada
  trilha: PassoTrilha[]
  estadoSessao: 'aguardando-confirmacao' | 'identificado' | 'bloqueado' | 'com-atendente'
  /** 0 a 1 */
  confianca?: number
  itensUsados?: { id: string; tema: string; perguntaPrincipal: string }[]
  transbordo: boolean
  /** A mensagem gerou um alerta ao RH (conduta ou burla) */
  alerta: boolean
  custo: { mensagensBot: number; llmUsd: number }
  /** Sempre presente: sem chamada à LLM, traz só o modo configurado */
  llm: {
    modo: ModoLlm
    modelo?: string
    tokensEntrada?: number
    tokensSaida?: number
    /** Opcional para aceitar back-ends anteriores a esse campo */
    chamadas?: { tipo: TipoChamadaLlm; custoUsd: number }[]
  }
}

/** Só para a demonstração: o atendente do DP responde ou encerra o transbordo */
export type AtendenteRequest =
  | { sessaoId: string; acao: 'responder'; mensagem: string }
  | { sessaoId: string; acao: 'encerrar' }

export interface AtendenteResponse {
  sessaoId: string
  estadoSessao: ChatResponse['estadoSessao']
  /** Ao encerrar, o autor é o bot */
  mensagem: { autor: 'atendente' | 'bot'; texto: string; horario: string }
}

export interface PublicoItem {
  contratos?: string[]
  niveis?: string[]
  areas?: string[]
  unidades?: string[]
}

export interface ItemBaseApi {
  id: string
  area: string
  tema: string
  perguntaPrincipal: string
  variacoes: string[]
  respostaAprovada: string
  /** Vazio: vale para todos */
  publico: PublicoItem
  sensivel: boolean
  responsavelRevisao: string
  /** AAAA-MM-DD */
  revisadoEm: string
  observacao?: string
}

export interface TemaApi {
  ordem: number
  nome: string
  situacao: 'piloto' | 'a-preencher' | 'aguarda-definicoes'
}

export interface BaseResponse {
  itens: ItemBaseApi[]
  temas: TemaApi[]
}

const post = <T>(caminho: string, corpo: unknown) =>
  request<T>(caminho, { method: 'POST', body: JSON.stringify(corpo) })

export const api = {
  health: () => request<HealthResponse>('/api/health'),
  perfis: () => request<Perfil[]>('/api/perfis'),
  chat: (entrada: ChatRequest) => post<ChatResponse>('/api/chat', entrada),
  base: (perfilId?: string) =>
    request<BaseResponse>(
      perfilId ? `/api/base?perfilId=${encodeURIComponent(perfilId)}` : '/api/base',
    ),
  temas: () => request<TemaApi[]>('/api/temas'),
  atendente: (entrada: AtendenteRequest) => post<AtendenteResponse>('/api/chat/atendente', entrada),
  desbloquear: (perfilId: string) =>
    post<{ perfilId: string; estavaBloqueado: boolean }>('/api/chat/desbloquear', { perfilId }),
  reiniciar: (sessaoId: string) => post<{ apagada: boolean }>('/api/chat/reiniciar', { sessaoId }),
}
