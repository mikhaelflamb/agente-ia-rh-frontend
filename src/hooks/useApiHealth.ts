import { useEffect, useState } from 'react'
import { api, type HealthResponse } from '../api/client'

export type EstadoApi =
  | { tipo: 'carregando' }
  | { tipo: 'ok'; dados: HealthResponse }
  | { tipo: 'erro' }

// Consulta /api/health uma vez ao montar
export function useApiHealth(): EstadoApi {
  const [estado, setEstado] = useState<EstadoApi>({ tipo: 'carregando' })

  useEffect(() => {
    let ativo = true
    api
      .health()
      .then((dados) => {
        if (ativo) setEstado({ tipo: 'ok', dados })
      })
      .catch(() => {
        if (ativo) setEstado({ tipo: 'erro' })
      })
    return () => {
      ativo = false
    }
  }, [])

  return estado
}
