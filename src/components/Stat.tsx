import type { ReactNode } from 'react'
import styles from './Stat.module.css'

interface Props {
  valor: ReactNode
  legenda: ReactNode
  tamanho?: 'grande' | 'pequeno'
}

export function Stat({ valor, legenda, tamanho = 'grande' }: Props) {
  return (
    <div className={`${styles.stat} ${tamanho === 'pequeno' ? styles.pequeno : ''}`}>
      <p className={styles.valor}>{valor}</p>
      <p className={styles.legenda}>{legenda}</p>
    </div>
  )
}
