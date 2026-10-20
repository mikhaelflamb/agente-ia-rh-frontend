import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Pill } from '../components/Pill'
import { Card } from '../components/Card'
import { LayerPipeline } from '../components/LayerPipeline'
import { arquitetura } from '../content/arquitetura'
import { comum } from '../content/interface'
import p from './paginas.module.css'
import styles from './Arquitetura.module.css'

export default function Arquitetura() {
  const c = arquitetura

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <ul className={styles.legenda} aria-label={comum.legendaCusto}>
          {c.legenda.map((l) => (
            <li key={l.custo}>
              <Pill variante={l.custo}>{l.rotulo}</Pill>
            </li>
          ))}
        </ul>
        <div className={styles.esteira}>
          <LayerPipeline camadas={c.camadas} rotulosCusto={c.rotulosCusto} />
        </div>
      </Section>

      <Section variante="surface">
        <div className={p.grade3}>
          {c.destaques.map((d) => (
            <Card key={d.titulo} variante="outline" titulo={d.titulo} texto={d.texto} />
          ))}
        </div>
      </Section>
    </>
  )
}
