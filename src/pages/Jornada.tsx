import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { JourneyFlow } from '../components/JourneyFlow'
import { jornada } from '../content/jornada'
import styles from './Jornada.module.css'

export default function Jornada() {
  const c = jornada

  return (
    <Section>
      <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
      <div className={styles.fluxo}>
        <JourneyFlow etapas={c.etapas} ramos={c.ramos} />
      </div>
      <p className={styles.nota}>{c.nota}</p>
    </Section>
  )
}
