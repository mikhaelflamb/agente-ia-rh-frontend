import type { IdEtapa } from '../content/jornada'
import type { ResultadoSimulador } from './contexto'

/** Tom do destaque da camada que resolveu: 7 (LLM) vermelho, 6 (aprovadas) pink, demais vinho */
export type TomCamada = 'llm' | 'aprovada' | 'regra'

export function tomResolveu(camada: number): TomCamada {
  if (camada === 7) return 'llm'
  if (camada === 6) return 'aprovada'
  return 'regra'
}

export interface CaminhoJornada {
  etapas: IdEtapa[]
  /** Camadas 1, 4 e 5 resolvem antes da jornada de resposta: sem caminho, só a nota */
  camadaAntes?: number
}

const INICIO: IdEtapa[] = ['inicio', 'numero-rm']
const IDENTIFICADO: IdEtapa[] = [...INICIO, 'confirmacao']
const ATE_ATENDENTE: IdEtapa[] = [...IDENTIFICADO, 'certeza', 'oferece-atendente', 'atendente']

// Caminho da última mensagem no fluxograma da Jornada, a partir da camada e do estado da sessão
export function caminhoJornada(r: ResultadoSimulador): CaminhoJornada {
  // O back marca o não cadastrado como "bloqueado": o cadastro é checado antes do estado
  if (!r.perfil.cadastrado) return { etapas: [...INICIO, 'nao-cadastrado'] }
  if (r.transbordo || r.camada === 3) return { etapas: ATE_ATENDENTE }
  if (r.estadoSessao === 'bloqueado') return { etapas: [...IDENTIFICADO, 'bloqueio'] }
  if (r.camada === 2) return { etapas: IDENTIFICADO }
  if (r.camada === 6 || r.camada === 7) return { etapas: [...IDENTIFICADO, 'certeza', 'resposta'] }
  if (r.camada === 8) return { etapas: [...IDENTIFICADO, 'certeza', 'oferece-atendente'] }
  return { etapas: [], camadaAntes: r.camada }
}
