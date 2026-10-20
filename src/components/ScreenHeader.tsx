import type { ReactNode } from 'react'
import styles from './ScreenHeader.module.css'

interface Props {
  rotulo?: string
  /** Uma string por linha, ou conteúdo livre */
  titulo: string[] | ReactNode
  subtitulo?: ReactNode
  /** Título de capa, no tamanho display */
  capa?: boolean
  children?: ReactNode
}

// Cabeçalho de tela: contém o único h1 da página
export function ScreenHeader({ rotulo, titulo, subtitulo, capa = false, children }: Props) {
  const linhas = Array.isArray(titulo)
    ? titulo.map((linha, i) => (
        <span key={i} className={styles.linha}>
          {linha}
        </span>
      ))
    : titulo

  return (
    <header className={styles.header}>
      {rotulo && <p className={styles.rotulo}>{rotulo}</p>}
      <h1 className={`${styles.titulo} ${capa ? styles.capa : ''}`}>{linhas}</h1>
      {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
      {children && <div className={styles.extra}>{children}</div>}
    </header>
  )
}
