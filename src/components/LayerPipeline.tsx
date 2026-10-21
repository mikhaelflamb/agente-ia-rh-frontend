import type { CSSProperties } from 'react'
import { ChevronDown } from 'lucide-react'
import type { PassoTrilha } from '../api/client'
import { tomResolveu } from '../simulador/trilha'
import { Pill } from './Pill'
import styles from './LayerPipeline.module.css'

export type CustoCamada = 'zero' | 'embedding' | 'llm'

export interface Camada {
  numero: number
  titulo: string
  descricao: string
  custo: CustoCamada
}

export interface DetalheCamada {
  exemplos: string[]
  como: string
  custo: string
}

interface Props {
  camadas: Camada[]
  rotulosCusto: Record<CustoCamada, string>
  detalhes: Record<number, DetalheCamada>
  rotulosDetalhe: { exemplos: string; como: string; custo: string }
  rotulosResultado: Record<PassoTrilha['resultado'], string>
  aberta: number | null
  onAbrir: (numero: number) => void
  /** Trilha da última mensagem do simulador: acende o caminho */
  trilha?: PassoTrilha[]
  /** Muda a cada resposta: reinicia a animação */
  rodada?: number
}

// Recuo em funil: cresce até a camada 7; a 8 volta ao recuo da 6
function recuo(numero: number) {
  const nivel = numero === 8 ? 5 : numero - 1
  return nivel * 20
}

const tons = { llm: styles.tomLlm, aprovada: styles.tomAprovada, regra: styles.tomRegra }

// Esteira de camadas. Cada faixa abre o detalhe e acende com a trilha do simulador
export function LayerPipeline({
  camadas,
  rotulosCusto,
  detalhes,
  rotulosDetalhe,
  rotulosResultado,
  aberta,
  onAbrir,
  trilha,
  rodada,
}: Props) {
  return (
    <ol key={rodada} className={`${styles.esteira} ${trilha ? styles.comTrilha : ''}`}>
      {camadas.map((c, i) => {
        const passo = trilha?.find((p) => p.camada === c.numero)
        const estado = trilha ? (passo?.resultado ?? 'pulou') : null
        const cor = trilha
          ? estado === 'resolveu'
            ? `${styles.resolveu} ${tons[tomResolveu(c.numero)]}`
            : styles[estado ?? 'pulou']
          : `${c.numero === 6 ? styles.embedding : ''} ${c.numero === 7 ? styles.llm : ''}`
        const detalhe = detalhes[c.numero]
        const idDetalhe = `camada-${c.numero}-detalhe`
        const expandida = aberta === c.numero

        return (
          <li
            key={c.numero}
            id={`camada-${c.numero}`}
            data-camada={c.numero}
            className={`${styles.faixa} ${cor} ${expandida ? styles.aberta : ''}`}
            style={{ '--recuo': `${recuo(c.numero)}px`, '--atraso': `${i * 80}ms` } as CSSProperties}
          >
            <button
              type="button"
              className={styles.cabeca}
              aria-expanded={expandida}
              aria-controls={idDetalhe}
              onClick={() => onAbrir(c.numero)}
            >
              <span className={styles.numero} aria-hidden="true">
                {c.numero}
              </span>
              <span className={styles.corpo}>
                <span className={styles.titulo}>{c.titulo}</span>
                <span className={styles.descricao}>{c.descricao}</span>
              </span>
              {estado && <span className={styles.estado}>{rotulosResultado[estado]}</span>}
              <span className={styles.custo}>
                <Pill variante={c.custo}>{rotulosCusto[c.custo]}</Pill>
              </span>
              <ChevronDown
                size={18}
                strokeWidth={2}
                className={`${styles.seta} ${expandida ? styles.setaAberta : ''}`}
                aria-hidden="true"
              />
            </button>

            {expandida && detalhe && (
              <div id={idDetalhe} className={styles.detalhe}>
                <div>
                  <p className={styles.rotulo}>{rotulosDetalhe.exemplos}</p>
                  <ul className={styles.exemplos}>
                    {detalhe.exemplos.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className={styles.rotulo}>{rotulosDetalhe.como}</p>
                  <p className={styles.texto}>{detalhe.como}</p>
                </div>
                <div>
                  <p className={styles.rotulo}>{rotulosDetalhe.custo}</p>
                  <p className={styles.texto}>{detalhe.custo}</p>
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
