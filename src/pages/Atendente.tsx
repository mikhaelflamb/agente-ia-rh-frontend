import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { StepList } from '../components/StepList'
import { Callout } from '../components/Callout'
import { atendente } from '../content/atendente'
import p from './paginas.module.css'
import styles from './Atendente.module.css'

export default function Atendente() {
  const c = atendente

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <div className={`${p.grade4} ${p.bloco}`}>
          {c.gatilhos.map((g) => (
            <Card key={g} rotulo={c.rotuloGatilho} titulo={g} />
          ))}
        </div>
        <div className={p.bloco}>
          <StepList passos={c.passos} horizontal />
        </div>
        <div className={`${p.estreito} ${p.bloco}`}>
          <Callout destaque={c.aviso.destaque}>{c.aviso.texto}</Callout>
        </div>
      </Section>

      <Section variante="surface">
        <h2 className={p.tituloSecao}>{c.tituloPainel}</h2>
        <div className={p.grade2}>
          {c.opcoesPainel.map((o) => (
            <div key={o.titulo} className={o.recomendado ? styles.recomendado : undefined}>
              <Card variante="outline" rotulo={o.rotulo} titulo={o.titulo} texto={o.texto} />
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
