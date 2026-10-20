import type { ReactNode } from 'react'
import styles from './StepList.module.css'

export interface Passo {
  titulo: ReactNode
  texto?: ReactNode
}

interface Props {
  passos: Passo[]
  /** Passos lado a lado no desktop (empilhados no celular) */
  horizontal?: boolean
}

export function StepList({ passos, horizontal = false }: Props) {
  return (
    <ol className={`${styles.lista} ${horizontal ? styles.horizontal : ''}`}>
      {passos.map((passo, i) => (
        <li key={i} className={styles.item}>
          <span className={styles.numero} aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <p className={styles.titulo}>{passo.titulo}</p>
            {passo.texto && <p className={styles.texto}>{passo.texto}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
