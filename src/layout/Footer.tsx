import { rodape } from '../content/interface'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.texto}>{rodape.texto}</p>
        <ul className={styles.fontes}>
          {rodape.fontes.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noreferrer">
                {f.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
