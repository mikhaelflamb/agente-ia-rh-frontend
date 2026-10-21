import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { telas } from '../routes'
import { topo } from '../content/interface'
import { useApiHealth } from '../hooks/useApiHealth'
import styles from './Topbar.module.css'

export function Topbar() {
  const [aberto, setAberto] = useState(false)
  const saude = useApiHealth()

  const online = saude.tipo === 'ok'
  const rotuloApi =
    saude.tipo === 'carregando'
      ? topo.api.carregando
      : online
        ? `${topo.api.online} · ${topo.camada7(saude.dados.llm)}`
        : topo.api.offline

  return (
    <header className={styles.topbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.marca}>
          <img
            src="/logo-flamboyant-icone.png"
            alt=""
            width={20}
            height={20}
            onError={(e) => {
              e.currentTarget.hidden = true
            }}
          />
          <span>{topo.marca}</span>
        </Link>

        <button
          type="button"
          className={styles.botaoMenu}
          aria-expanded={aberto}
          aria-controls="menu-telas"
          onClick={() => setAberto((v) => !v)}
        >
          {topo.menu}
        </button>

        <nav
          id="menu-telas"
          aria-label={topo.rotuloNav}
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

        <div className={styles.status} role="status" title={rotuloApi} aria-label={rotuloApi}>
          <span className={`${styles.ponto} ${online ? styles.pontoOk : ''}`} aria-hidden="true" />
          <span>{topo.api.sigla}</span>
        </div>
      </div>
    </header>
  )
}
