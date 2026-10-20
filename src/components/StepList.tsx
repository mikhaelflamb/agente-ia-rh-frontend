import type { ReactNode } from 'react'
import styles from './StepList.module.css'

export interface Passo {
  titulo: ReactNode
  texto?: ReactNode
}

interface Props {
  passos: Passo[]
}

export function StepList({ passos }: Props) {
  return (
    <ol className={styles.lista}>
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
