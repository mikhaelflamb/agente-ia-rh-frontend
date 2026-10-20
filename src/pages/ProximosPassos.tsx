import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { StepList } from '../components/StepList'
import { Pill } from '../components/Pill'
import { proximosPassos } from '../content/proximosPassos'
import p from './paginas.module.css'
import styles from './ProximosPassos.module.css'

export default function ProximosPassos() {
  const c = proximosPassos

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <div className={`${p.grade3} ${p.bloco}`}>
          {c.riscos.map((r) => (
            <Card key={r.titulo} rotulo={c.rotuloRisco} titulo={r.titulo} texto={r.mitigacao} />
          ))}
        </div>
      </Section>

      <Section variante="surface">
        <h2 className={p.tituloSecao}>{c.tituloPassos}</h2>
        <div className={p.grade3}>
          {c.colunas.map((col) => (
            <div key={col.titulo}>
              <h3 className={styles.coluna}>{col.titulo}</h3>
              <StepList passos={col.passos} />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={p.tituloSecao}>{c.tituloDecisoes}</h2>
        <ul className={styles.decisoes}>
          {c.decisoes.map((d) => (
            <li key={d}>
              <Pill>{d}</Pill>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
