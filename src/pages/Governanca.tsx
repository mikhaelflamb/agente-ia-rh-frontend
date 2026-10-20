import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { Pill } from '../components/Pill'
import { BulletList } from '../components/BulletList'
import { BarChart } from '../components/BarChart'
import { governanca, MOCK_PAINEL } from '../content/governanca'
import p from './paginas.module.css'
import styles from './Governanca.module.css'

export default function Governanca() {
  const c = governanca

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <div className={`${p.grade3} ${p.bloco}`}>
          {c.papeis.map((papel) => (
            <Card key={papel.rotulo} rotulo={papel.rotulo} titulo={papel.nome} texto={papel.texto} />
          ))}
        </div>
      </Section>

      <Section variante="surface">
        <div className={p.duasColunas}>
          <div>
            <h2 className={styles.titulo}>{c.tituloPainel}</h2>
            <p className={styles.texto}>{c.textoPainel}</p>
            <BulletList itens={c.itensPainel} />
          </div>

          <Card variante="outline">
            <div className={styles.mockTopo}>
              <p className={styles.mockTitulo}>{c.mockup.titulo}</p>
              <Pill>{c.mockup.selo}</Pill>
            </div>
            <dl className={styles.indicadores}>
              {MOCK_PAINEL.indicadores.map((i) => (
                <div key={i.rotulo} className={styles.indicador}>
                  <dt>{i.rotulo}</dt>
                  <dd>{i.valor}</dd>
                </div>
              ))}
            </dl>
            <BarChart
              titulo={c.mockup.tituloGrafico}
              rotulos={MOCK_PAINEL.dias}
              valores={MOCK_PAINEL.conversasPorDia}
            />
            <p className={styles.aviso}>{c.mockup.aviso}</p>
          </Card>
        </div>
      </Section>
    </>
  )
}
