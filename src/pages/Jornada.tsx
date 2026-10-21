import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { JourneyFlow } from '../components/JourneyFlow'
import { jornada, type EtapaJornada, type IdEtapa } from '../content/jornada'
import { useSimulador } from '../simulador/contexto'
import { caminhoJornada } from '../simulador/trilha'
import styles from './Jornada.module.css'

const ID_DETALHE = 'jornada-detalhe'

// Todas as etapas (principais e desvios), para achar o texto da caixa aberta
const todasEtapas: EtapaJornada[] = [
  ...jornada.etapas,
  ...jornada.ramos.flatMap((r) => r.passos.map((p) => p.etapa)),
]

export default function Jornada() {
  const c = jornada
  const { resultado } = useSimulador()
  const [aberta, setAberta] = useState<IdEtapa | null>(null)

  const caminho = resultado ? caminhoJornada(resultado) : null
  const etapa = todasEtapas.find((e) => e.id === aberta)
  const detalhe = aberta ? c.detalhes[aberta] : null

  return (
    <Section>
      <div className={`${styles.faixa} ${resultado ? styles.faixaAtiva : ''}`} data-imprimir="nao">
        <p>
          {resultado ? c.faixa.comResultado(resultado.pergunta, resultado.perfil.nome) : c.faixa.semResultado}
          {caminho?.camadaAntes !== undefined && (
            <span className={styles.antes}>{c.faixa.antes(caminho.camadaAntes)}</span>
          )}
        </p>
        <Link to="/" className={styles.faixaLink}>
          {c.faixa.link} →
        </Link>
      </div>

      <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />

      <div className={styles.conteudo}>
        <JourneyFlow
          etapas={c.etapas}
          ramos={c.ramos}
          aberta={aberta}
          onAbrir={(id) => setAberta((atual) => (atual === id ? null : id))}
          caminho={caminho?.etapas}
          idDetalhe={ID_DETALHE}
        />

        <aside id={ID_DETALHE} className={styles.detalhe} aria-label={c.detalhe.rotulo} aria-live="polite">
          {etapa && detalhe ? (
            <>
              <h2 className={styles.detalheTitulo}>{etapa.texto}</h2>
              <dl className={styles.detalheLista}>
                <div>
                  <dt>{c.detalhe.oQue}</dt>
                  <dd>{detalhe.oQue}</dd>
                </div>
                <div>
                  <dt>{c.detalhe.ia}</dt>
                  <dd>{detalhe.ia}</dd>
                </div>
                <div>
                  <dt>{c.detalhe.exemplo}</dt>
                  <dd>
                    {detalhe.exemplo ? (
                      <span className={styles.balao}>{detalhe.exemplo}</span>
                    ) : (
                      <span className={styles.muted}>{c.detalhe.semExemplo}</span>
                    )}
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <p className={styles.muted}>{c.detalhe.ajuda}</p>
          )}
        </aside>
      </div>

      <p className={styles.nota}>{c.nota}</p>
    </Section>
  )
}
