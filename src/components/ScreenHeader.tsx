import type { ReactNode } from 'react'
import styles from './ScreenHeader.module.css'

interface Props {
  rotulo?: string
  titulo: ReactNode
  subtitulo?: ReactNode
}

// Cabeçalho de tela: contém o único h1 da página
export function ScreenHeader({ rotulo, titulo, subtitulo }: Props) {
  return (
    <header className={styles.header}>
      {rotulo && <p className={styles.rotulo}>{rotulo}</p>}
      <h1 className={styles.titulo}>{titulo}</h1>
      {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
    </header>
  )
}
