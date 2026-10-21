import { createContext, useContext } from 'react'
import type { HealthResponse } from '../api/client'

export type EstadoApi =
  | { tipo: 'carregando' }
  | { tipo: 'ok'; dados: HealthResponse }
  | { tipo: 'erro' }

export interface SaudeApi {
  estado: EstadoApi
  /** Checa já, sem esperar o próximo ciclo (ex.: depois de uma falha no chat) */
  verificarAgora: () => void
}

export const SaudeApiContexto = createContext<SaudeApi | null>(null)

// Estado único de /api/health, checado a cada 15 s pelo ApiHealthProvider
export function useApiHealth(): SaudeApi {
  const saude = useContext(SaudeApiContexto)
  if (!saude) throw new Error('useApiHealth precisa estar dentro de <ApiHealthProvider>')
  return saude
}
