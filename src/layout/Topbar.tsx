import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { telas } from '../routes'
import { useApiHealth } from '../hooks/useApiHealth'
import styles from './Topbar.module.css'

export function Topbar() {
  const [aberto, setAberto] = useState(false)
  const saude = useApiHealth()

  const online = saude.tipo === 'ok'
  const rotuloApi =
    saude.tipo === 'carregando' ? 'Verificando API' : online ? 'API conectada' : 'API offline'

  return (
    <header className={styles.topbar}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.marca}>
          <img src="/logo-flamboyant-icone.png" alt="" width={20} height={20} />
          <span>Pessoas Flamboyant</span>
        </NavLink>

        <button
          type="button"
          className={styles.botaoMenu}
          aria-expanded={aberto}
          aria-controls="menu-telas"
          onClick={() => setAberto((v) => !v)}
        >
          Menu
        </button>

        <nav
          id="menu-telas"
          aria-label="Telas"
          className={`${styles.nav} ${aberto ? styles.navAberto : ''}`}
        >
          <ul className={styles.lista}>
            {telas.map((tela) => (
              <li key={tela.path}>
                <NavLink
                  to={tela.path}
                  end
                  onClick={() => setAberto(false)}
                  className={({ isActive }) => `${styles.link} ${isActive ? styles.ativo : ''}`}
                >
                  {tela.titulo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.status} role="status" title={rotuloApi}>
          <span className={`${styles.ponto} ${online ? styles.pontoOk : ''}`} aria-hidden="true" />
          <span className={styles.statusTexto}>{rotuloApi}</span>
          {online && (
            <span className={styles.modo}>
              Camada 7: {saude.dados.llm === 'claude' ? 'Claude' : 'Roteirizado'}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
