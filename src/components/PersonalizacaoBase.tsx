import { useState } from 'react'
import type { ItemBaseApi, TemaApi } from '../api/client'
import { base } from '../content/base'
import { useItensDoPerfil } from '../hooks/useBase'
import { useSimulador } from '../simulador/contexto'
import { PerfilSelector } from './PerfilSelector'
import { Pill } from './Pill'
import styles from './PersonalizacaoBase.module.css'

interface Props {
  /** Ordem oficial dos temas (de /api/temas) */
  temas: TemaApi[]
}

// Agrupa por tema na ordem oficial; temas fora da lista vão para o fim
function agrupar(itens: ItemBaseApi[], temas: TemaApi[]) {
  const ordem = (tema: string) => {
    const achado = temas.find((t) => t.nome === tema)
    return achado ? achado.ordem : Number.MAX_SAFE_INTEGER
  }
  const grupos = new Map<string, ItemBaseApi[]>()
  for (const item of itens) grupos.set(item.tema, [...(grupos.get(item.tema) ?? []), item])
  return [...grupos.entries()].sort(([a], [b]) => ordem(a) - ordem(b))
}

export function PersonalizacaoBase({ temas }: Props) {
  const t = base.personalizacao
  // Perfis vêm do simulador, mas a escolha aqui é local: não reinicia a conversa do celular
  const { perfis, apiOffline } = useSimulador()
  const [escolhido, setEscolhido] = useState<string | null>(null)
  const perfilId = escolhido ?? perfis.find((p) => p.id === 'bruno')?.id ?? perfis[0]?.id ?? null
  const estado = useItensDoPerfil(perfilId)

  if (!perfilId) {
    return <PerfilSelector perfis={perfis} selecionado={null} onSelecionar={setEscolhido} erro={apiOffline} />
  }

  return (
    <div className={styles.bloco}>
      <div data-imprimir="nao">
        <PerfilSelector perfis={perfis} selecionado={perfilId} onSelecionar={setEscolhido} erro={apiOffline} />
      </div>

      <div aria-live="polite" aria-busy={estado.tipo === 'carregando'}>
        {estado.tipo === 'carregando' && <p className={styles.aviso}>{t.carregando}</p>}
        {estado.tipo === 'erro' && <p className={styles.aviso}>{t.erro}</p>}
        {estado.tipo === 'ok' && estado.itens.length === 0 && <p className={styles.aviso}>{t.vazio}</p>}
        {estado.tipo === 'ok' && estado.itens.length > 0 && (
          <>
            <p className={styles.total}>{t.total(estado.itens.length)}</p>
            <ul className={styles.grupos}>
              {agrupar(estado.itens, temas).map(([tema, itens]) => {
                const destaque = tema === t.temaDestaque
                return (
                  <li key={tema} className={`${styles.grupo} ${destaque ? styles.destaque : ''}`}>
                    <div className={styles.cabecalho}>
                      <h3 className={styles.tema}>{tema}</h3>
                      <span className={styles.contagem}>{t.total(itens.length)}</span>
                      {destaque && <Pill variante="llm">{t.destaque}</Pill>}
                    </div>
                    <ul className={styles.itens}>
                      {itens.map((item) => (
                        <li key={item.id} data-item={item.id}>
                          <span className={styles.pergunta}>{item.perguntaPrincipal}</span>
                          {destaque && <span className={styles.resposta}>{item.respostaAprovada}</span>}
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
