import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './ButtonLink.module.css'

interface Props {
  to: string
  variante?: 'cheio' | 'contorno'
  children: ReactNode
}

// Botão em pílula que navega entre telas
export function ButtonLink({ to, variante = 'cheio', children }: Props) {
  return (
    <Link to={to} className={`${styles.botao} ${styles[variante]}`} data-imprimir="nao">
      {children}
    </Link>
  )
}
