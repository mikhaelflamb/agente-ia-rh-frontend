import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { StepList } from '../components/StepList'
import { Callout } from '../components/Callout'
import { seguranca } from '../content/seguranca'
import p from './paginas.module.css'

export default function Seguranca() {
  const c = seguranca

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <div className={`${p.grade2} ${p.bloco}`}>
          {c.fatores.map((f) => (
            <Card key={f.rotulo} rotulo={f.rotulo} titulo={f.titulo} texto={f.texto} />
          ))}
        </div>
        <div className={`${p.estreito} ${p.bloco}`}>
          <StepList passos={c.passos} />
          <div className={p.bloco}>
            <Callout>{c.aviso}</Callout>
          </div>
        </div>
      </Section>

      <Section variante="surface">
        <h2 className={p.tituloSecao}>{c.tituloLgpd}</h2>
        <dl className={`${p.itens} ${p.estreito}`}>
          {c.lgpd.map((i) => (
            <div key={i.titulo} className={p.item}>
              <dt className={p.itemTitulo}>{i.titulo}</dt>
              <dd className={p.itemTexto}>{i.texto}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
