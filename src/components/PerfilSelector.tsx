import { useId } from 'react'
import type { Perfil } from '../api/client'
import { simulador } from '../content/simulador'
import styles from './PerfilSelector.module.css'

interface Props {
  perfis: Perfil[]
  selecionado: string | null
  onSelecionar: (id: string) => void
  /** Versão menor, sem cargo e contrato (mini simulador da Arquitetura) */
  compacto?: boolean
  /** API fora: troca o "carregando" por uma orientação */
  erro?: boolean
}

// Rádios nativos com aparência de pílula: setas do teclado e leitor de tela funcionam sem código extra
export function PerfilSelector({ perfis, selecionado, onSelecionar, compacto = false, erro = false }: Props) {
  const t = simulador.perfis
  const id = useId()
  // "Número não cadastrado" sempre por último
  const ordenados = [...perfis].sort((a, b) => Number(b.cadastrado) - Number(a.cadastrado))

  return (
    <div
      className={`${styles.grupo} ${compacto ? styles.compacto : ''}`}
      role="radiogroup"
      aria-labelledby={`${id}-rotulo`}
    >
      <div className={styles.topo}>
        <span id={`${id}-rotulo`} className={styles.rotulo}>
          {t.rotulo}
        </span>
        <span className={styles.selo}>{t.ficticio}</span>
      </div>

      {perfis.length === 0 ? (
        <p className={styles.aviso} role="status">
          {erro ? t.erro : t.carregando}
        </p>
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
                name={`${id}-perfil`}
                value={p.id}
                checked={p.id === selecionado}
                onChange={() => onSelecionar(p.id)}
                className={styles.radio}
              />
              <span className={styles.nome}>{p.primeiroNome ?? p.nome}</span>
              {p.cadastrado && !compacto && (
                <span className={styles.detalhe}>{[p.cargo, p.contrato].filter(Boolean).join(' · ')}</span>
              )}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
