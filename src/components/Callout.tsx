import type { ReactNode } from 'react'
import styles from './Callout.module.css'

interface Props {
  /** Trecho inicial em negrito */
  destaque?: string
  children: ReactNode
}

// Aviso em âmbar com "!" num círculo
export function Callout({ destaque, children }: Props) {
  return (
    <div className={styles.callout} role="note">
      <span className={styles.icone} aria-hidden="true">
        !
      </span>
      <p className={styles.texto}>
        {destaque && <strong>{destaque} </strong>}
        {children}
      </p>
    </div>
  )
}
