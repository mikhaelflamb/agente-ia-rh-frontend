import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { produto } from '../content/produto'
import styles from './Produto.module.css'

export default function Produto() {
  const c = produto

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <div className={styles.cards}>
          {c.cards.map((card) => (
            <Card key={card.rotulo} rotulo={card.rotulo} titulo={card.titulo} texto={card.texto} />
          ))}
        </div>
      </Section>

      <Section variante="surface">
        <div className={styles.cabecalho}>
          <h2 className={styles.tituloSecao}>{c.tituloIndicadores}</h2>
          <p className={styles.subtituloSecao}>{c.subtituloIndicadores}</p>
        </div>
        <dl className={styles.indicadores}>
          {c.indicadores.map((i) => (
            <div key={i.nome} className={styles.indicador}>
              <dt className={styles.nome}>{i.nome}</dt>
              <dd className={styles.descricao}>{i.descricao}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
