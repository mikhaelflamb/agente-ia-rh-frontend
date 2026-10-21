import { useEffect, useState } from 'react'
import { api, type ItemBaseApi, type TemaApi } from '../api/client'

export type EstadoBase =
  | { tipo: 'carregando' }
  | { tipo: 'ok'; itens: ItemBaseApi[]; temas: TemaApi[] }
  | { tipo: 'offline' }

// Base completa e ordem dos temas, uma vez ao montar
export function useBase(): EstadoBase {
  const [estado, setEstado] = useState<EstadoBase>({ tipo: 'carregando' })

  useEffect(() => {
    let ativo = true
    Promise.all([api.base(), api.temas()])
      .then(([base, temas]) => {
        if (ativo) setEstado({ tipo: 'ok', itens: base.itens, temas })
      })
      .catch(() => {
        if (ativo) setEstado({ tipo: 'offline' })
      })
    return () => {
      ativo = false
    }
  }, [])

  return estado
}

export type EstadoItensPerfil =
  | { tipo: 'carregando' }
  | { tipo: 'ok'; itens: ItemBaseApi[] }
  | { tipo: 'erro' }

// Itens que um perfil recebe depois do filtro por público
export function useItensDoPerfil(perfilId: string | null): EstadoItensPerfil {
  const [estado, setEstado] = useState<{ id: string | null; valor: EstadoItensPerfil }>({
    id: null,
    valor: { tipo: 'carregando' },
  })

  useEffect(() => {
    if (!perfilId) return
    let ativo = true
    api
      .base(perfilId)
      .then((r) => {
        if (ativo) setEstado({ id: perfilId, valor: { tipo: 'ok', itens: r.itens } })
      })
      .catch(() => {
        if (ativo) setEstado({ id: perfilId, valor: { tipo: 'erro' } })
      })
    return () => {
      ativo = false
    }
  }, [perfilId])

  // Enquanto a resposta do perfil novo não chega, não mostra a lista do anterior
  return estado.id === perfilId ? estado.valor : { tipo: 'carregando' }
}
