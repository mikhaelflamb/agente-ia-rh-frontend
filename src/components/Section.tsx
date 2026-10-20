import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface Props {
  variante?: 'padrao' | 'surface'
  children: ReactNode
}

export function Section({ variante = 'padrao', children }: Props) {
  return (
    <section className={variante === 'surface' ? styles.surface : undefined}>
      <div className={styles.inner}>{children}</div>
    </section>
  )
}
