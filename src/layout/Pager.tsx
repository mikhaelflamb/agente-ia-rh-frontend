import { Link, useLocation } from 'react-router-dom'
import { telas } from '../routes'
import { paginacao } from '../content/interface'
import styles from './Pager.module.css'

export function Pager() {
  const { pathname } = useLocation()
  const indice = telas.findIndex((t) => t.path === pathname)
  if (indice < 0) return null

  const anterior = telas[indice - 1]
  const proxima = telas[indice + 1]

  return (
    <nav className={styles.pager} aria-label={paginacao.rotuloNav} data-imprimir="nao">
      <div className={styles.lado}>
        {anterior && (
          <Link to={anterior.path} className={styles.botao}>
            ‹ {anterior.titulo}
          </Link>
        )}
      </div>
      <p className={styles.contador}>{paginacao.contador(indice + 1, telas.length)}</p>
      <div className={`${styles.lado} ${styles.direita}`}>
        {proxima && (
          <Link to={proxima.path} className={styles.botao}>
            {proxima.titulo} ›
          </Link>
        )}
      </div>
    </nav>
  )
}
