import type { EtapaJornada, RamoJornada } from '../content/jornada'
import { comum } from '../content/interface'
import styles from './JourneyFlow.module.css'

interface Props {
  etapas: EtapaJornada[]
  ramos: RamoJornada[]
}

function Caixa({ etapa }: { etapa: EtapaJornada }) {
  return (
    <div id={etapa.id} data-etapa={etapa.id} className={`${styles.caixa} ${styles[etapa.tipo]}`}>
      {etapa.texto}
    </div>
  )
}

// Fluxograma da jornada em grid. Cada caixa tem id estável para destaque futuro
export function JourneyFlow({ etapas, ramos }: Props) {
  return (
    <div className={styles.fluxo} role="list" aria-label={comum.fluxoJornada}>
      {etapas.map((etapa, coluna) => {
        const ramo = ramos.find((r) => r.origem === etapa.id)
        return (
          <div key={etapa.id} role="listitem" className={styles.coluna} style={{ gridColumn: coluna + 1 }}>
            <div className={`${styles.principal} ${coluna < etapas.length - 1 ? styles.comLigacao : ''}`}>
              <Caixa etapa={etapa} />
            </div>
            {ramo && (
              <div className={styles.ramo}>
                {ramo.passos.map((passo) => (
                  <div key={passo.etapa.id} className={styles.passo}>
                    <span className={styles.condicao}>{passo.condicao}</span>
                    <Caixa etapa={passo.etapa} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
