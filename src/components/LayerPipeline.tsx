import type { CSSProperties } from 'react'
import { Pill } from './Pill'
import styles from './LayerPipeline.module.css'

export type CustoCamada = 'zero' | 'embedding' | 'llm'

export interface Camada {
  numero: number
  titulo: string
  descricao: string
  custo: CustoCamada
}

interface Props {
  camadas: Camada[]
  rotulosCusto: Record<CustoCamada, string>
}

// Recuo em funil: cresce até a camada 7; a 8 volta ao recuo da 6
function recuo(numero: number) {
  const nivel = numero === 8 ? 5 : numero - 1
  return nivel * 20
}

// Esteira de camadas. Cada faixa tem id estável (camada-N) para o simulador acender
export function LayerPipeline({ camadas, rotulosCusto }: Props) {
  return (
    <ol className={styles.esteira}>
      {camadas.map((c) => (
        <li
          key={c.numero}
          id={`camada-${c.numero}`}
          data-camada={c.numero}
          className={`${styles.faixa} ${c.numero === 6 ? styles.embedding : ''} ${c.numero === 7 ? styles.llm : ''}`}
          style={{ '--recuo': `${recuo(c.numero)}px` } as CSSProperties}
        >
          <span className={styles.numero} aria-hidden="true">
            {c.numero}
          </span>
          <div className={styles.corpo}>
            <p className={styles.titulo}>{c.titulo}</p>
            <p className={styles.descricao}>{c.descricao}</p>
          </div>
          <span className={styles.custo}>
            <Pill variante={c.custo}>{rotulosCusto[c.custo]}</Pill>
          </span>
        </li>
      ))}
    </ol>
  )
}
