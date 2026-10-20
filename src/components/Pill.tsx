import type { ReactNode } from 'react'
import styles from './Pill.module.css'

export type VariantePill = 'zero' | 'embedding' | 'llm' | 'amber'

interface Props {
  variante?: VariantePill
  children: ReactNode
}

export function Pill({ variante = 'zero', children }: Props) {
  return <span className={`${styles.pill} ${styles[variante]}`}>{children}</span>
}
