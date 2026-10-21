import type { EtapaJornada, IdEtapa, RamoJornada } from '../content/jornada'
import { comum } from '../content/interface'
import styles from './JourneyFlow.module.css'

interface Props {
  etapas: EtapaJornada[]
  ramos: RamoJornada[]
  /** Etapa com o detalhe aberto */
  aberta: IdEtapa | null
  onAbrir: (id: IdEtapa) => void
  /** Caminho da última mensagem do simulador; vazio ou ausente, nada é destacado */
  caminho?: IdEtapa[]
  /** id do painel de detalhe, para aria-controls */
  idDetalhe: string
}

interface PropsCaixa {
  etapa: EtapaJornada
  aberta: boolean
  /** undefined: sem destaque; true/false: dentro ou fora do caminho */
  noCaminho?: boolean
  idDetalhe: string
  onAbrir: (id: IdEtapa) => void
}

function Caixa({ etapa, aberta, noCaminho, idDetalhe, onAbrir }: PropsCaixa) {
  const estado = noCaminho === undefined ? '' : noCaminho ? styles.noCaminho : styles.fora
  return (
    <button
      type="button"
      id={etapa.id}
      data-etapa={etapa.id}
      className={`${styles.caixa} ${styles[etapa.tipo]} ${estado}`}
      aria-pressed={aberta}
      aria-controls={idDetalhe}
      onClick={() => onAbrir(etapa.id)}
    >
      {etapa.texto}
    </button>
  )
}

// Fluxograma da jornada em grid. Cada caixa é um botão que abre o detalhe da etapa
export function JourneyFlow({ etapas, ramos, aberta, onAbrir, caminho = [], idDetalhe }: Props) {
  const destacando = caminho.length > 0
  const noCaminho = (id: IdEtapa) => caminho.includes(id)

  return (
    <div className={styles.fluxo} role="list" aria-label={comum.fluxoJornada}>
      {etapas.map((etapa, coluna) => {
        const ramo = ramos.find((r) => r.origem === etapa.id)
        const proxima = etapas[coluna + 1]
        const ligacaoAtiva = proxima && noCaminho(etapa.id) && noCaminho(proxima.id)
        return (
          <div key={etapa.id} role="listitem" className={styles.coluna} style={{ gridColumn: coluna + 1 }}>
            <div
              className={`${styles.principal} ${proxima ? styles.comLigacao : ''} ${
                ligacaoAtiva ? styles.ligacaoAtiva : ''
              }`}
            >
              <Caixa
                etapa={etapa}
                aberta={aberta === etapa.id}
                noCaminho={destacando ? noCaminho(etapa.id) : undefined}
                idDetalhe={idDetalhe}
                onAbrir={onAbrir}
              />
            </div>
            {ramo && (
              <div className={`${styles.ramo} ${noCaminho(ramo.passos[0].etapa.id) ? styles.ramoAtivo : ''}`}>
                {ramo.passos.map((passo) => (
                  <div
                    key={passo.etapa.id}
                    className={`${styles.passo} ${noCaminho(passo.etapa.id) ? styles.passoAtivo : ''} ${
                      destacando && !noCaminho(passo.etapa.id) ? styles.passoFora : ''
                    }`}
                  >
                    <span className={styles.condicao}>{passo.condicao}</span>
                    <Caixa
                      etapa={passo.etapa}
                      aberta={aberta === passo.etapa.id}
                      noCaminho={destacando ? noCaminho(passo.etapa.id) : undefined}
                      idDetalhe={idDetalhe}
                      onAbrir={onAbrir}
                    />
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
