import styles from './Esqueleto.module.css'

interface Props {
  /** Larguras das linhas, em % */
  linhas: number[]
  /** Lido pelo leitor de tela no lugar das linhas */
  rotulo: string
}

// Linhas cinza no lugar do conteúdo enquanto a API responde
export function Esqueleto({ linhas, rotulo }: Props) {
  return (
    <div className={styles.esqueleto} role="status" aria-label={rotulo}>
      {linhas.map((largura, i) => (
        <span key={i} className={styles.linha} style={{ width: `${largura}%` }} />
      ))}
    </div>
  )
}
