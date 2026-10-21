import type { Perfil } from '../api/client'
import { simulador } from '../content/simulador'
import styles from './PerfilSelector.module.css'

interface Props {
  perfis: Perfil[]
  selecionado: string | null
  onSelecionar: (id: string) => void
}

// Rádios nativos com aparência de pílula: setas do teclado e leitor de tela funcionam sem código extra
export function PerfilSelector({ perfis, selecionado, onSelecionar }: Props) {
  const t = simulador.perfis
  // "Número não cadastrado" sempre por último
  const ordenados = [...perfis].sort((a, b) => Number(b.cadastrado) - Number(a.cadastrado))

  return (
    <div className={styles.grupo} role="radiogroup" aria-labelledby="perfil-rotulo">
      <div className={styles.topo}>
        <span id="perfil-rotulo" className={styles.rotulo}>
          {t.rotulo}
        </span>
        <span className={styles.selo}>{t.ficticio}</span>
      </div>

      {perfis.length === 0 ? (
        <p className={styles.aviso}>{t.carregando}</p>
      ) : (
        <div className={styles.pilulas}>
          {ordenados.map((p) => (
            <label
              key={p.id}
              className={`${styles.pilula} ${p.cadastrado ? '' : styles.outline} ${
                p.id === selecionado ? styles.ativa : ''
              }`}
            >
              <input
                type="radio"
                name="perfil"
                value={p.id}
                checked={p.id === selecionado}
                onChange={() => onSelecionar(p.id)}
                className={styles.radio}
              />
              <span className={styles.nome}>{p.primeiroNome ?? p.nome}</span>
              {p.cadastrado && (
                <span className={styles.detalhe}>{[p.cargo, p.contrato].filter(Boolean).join(' · ')}</span>
              )}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
