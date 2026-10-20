import type { ReactNode } from 'react'
import styles from './Pill.module.css'

interface Props {
  variante?: 'zero' | 'embedding' | 'llm'
  children: ReactNode
}

export function Pill({ variante = 'zero', children }: Props) {
  return <span className={`${styles.pill} ${styles[variante]}`}>{children}</span>
}
