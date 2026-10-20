// Base das chamadas: vazio significa mesma origem (proxy do Vite em /api)
const BASE_URL = import.meta.env.VITE_API_URL ?? ''

export async function request<T>(caminho: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${caminho}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  if (!res.ok) {
    throw new Error(`Falha na requisição ${caminho}: ${res.status} ${res.statusText}`)
  }

  return (await res.json()) as T
}

export interface HealthResponse {
  status: string
  servico: string
  versao: string
  llm: 'claude' | 'roteirizado'
  horario: string
}

export const api = {
  health: () => request<HealthResponse>('/api/health'),
}
