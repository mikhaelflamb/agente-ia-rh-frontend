import type { ReactNode } from 'react'
import styles from './Stat.module.css'

interface Props {
  valor: ReactNode
  legenda: ReactNode
}

export function Stat({ valor, legenda }: Props) {
  return (
    <div className={styles.stat}>
      <p className={styles.valor}>{valor}</p>
      <p className={styles.legenda}>{legenda}</p>
    </div>
  )
}
