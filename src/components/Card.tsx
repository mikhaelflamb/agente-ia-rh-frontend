import type { ReactNode } from 'react'
import styles from './Card.module.css'

interface Props {
  variante?: 'padrao' | 'wine' | 'dark' | 'outline'
  icone?: ReactNode
  rotulo?: string
  titulo?: ReactNode
  texto?: ReactNode
  children?: ReactNode
}

export function Card({ variante = 'padrao', icone, rotulo, titulo, texto, children }: Props) {
  return (
    <div className={`${styles.card} ${styles[variante]}`}>
      {icone && (
        <span className={styles.icone} aria-hidden="true">
          {icone}
        </span>
      )}
      {rotulo && <p className={styles.rotulo}>{rotulo}</p>}
      {titulo && <p className={styles.titulo}>{titulo}</p>}
      {texto && <p className={styles.texto}>{texto}</p>}
      {children}
    </div>
  )
}
