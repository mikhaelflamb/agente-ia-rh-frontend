import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { api } from './client'
import { SaudeApiContexto, type EstadoApi } from '../hooks/useApiHealth'

const INTERVALO_MS = 15_000

// Consulta /api/health ao montar e a cada 15 s; o topo e o simulador leem o mesmo estado
export function ApiHealthProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoApi>({ tipo: 'carregando' })
  const montado = useRef(true)

  const verificarAgora = useCallback(() => {
    api
      .health()
      .then((dados) => {
        if (montado.current) setEstado({ tipo: 'ok', dados })
      })
      .catch(() => {
        if (montado.current) setEstado({ tipo: 'erro' })
      })
  }, [])

  useEffect(() => {
    montado.current = true
    verificarAgora()
    const timer = window.setInterval(verificarAgora, INTERVALO_MS)
    return () => {
      montado.current = false
      window.clearInterval(timer)
    }
  }, [verificarAgora])

  const valor = useMemo(() => ({ estado, verificarAgora }), [estado, verificarAgora])
  return <SaudeApiContexto.Provider value={valor}>{children}</SaudeApiContexto.Provider>
}
