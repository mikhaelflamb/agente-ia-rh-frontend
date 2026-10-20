import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { Pill, type VariantePill } from '../components/Pill'
import { StepList } from '../components/StepList'
import { base, itemExemplo, rotulosStatus, temas, type StatusTema } from '../content/base'
import { comum } from '../content/interface'
import p from './paginas.module.css'
import styles from './Base.module.css'

const variantePorStatus: Record<StatusTema, VariantePill> = {
  piloto: 'llm',
  'a-preencher': 'zero',
  'aguarda-definicoes': 'amber',
}

export default function Base() {
  const c = base
  const item = itemExemplo

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <div className={`${styles.colunas} ${p.bloco}`}>
          <Card variante="outline" rotulo={c.rotuloItem}>
            <dl className={styles.ficha}>
              <div>
                <dt>{c.campos.areaTema}</dt>
                <dd>
                  {item.area} / {item.tema}
                </dd>
              </div>
              <div>
                <dt>{c.campos.pergunta}</dt>
                <dd>{item.pergunta}</dd>
              </div>
              <div>
                <dt>{c.campos.variacoes}</dt>
                <dd>{item.variacoes.join(' · ')}</dd>
              </div>
              <div>
                <dt>{c.campos.resposta}</dt>
                <dd>{item.resposta}</dd>
              </div>
            </dl>
            <ul className={styles.rodape}>
              <li>
                <Pill>
                  {c.campos.publico}: {item.publico}
                </Pill>
              </li>
              <li>
                <Pill>
                  {c.campos.sensivel}: {item.sensivel ? comum.sim : comum.nao}
                </Pill>
              </li>
              <li>
                <Pill>
                  {c.campos.revisao}: {item.revisao}
                </Pill>
              </li>
            </ul>
          </Card>

          <div>
            <p className={styles.rotulo}>{c.rotuloPersonaliza}</p>
            <StepList passos={c.personaliza} />
          </div>
        </div>
      </Section>

      <Section variante="surface">
        <h2 className={p.tituloSecao}>{c.tituloTemas}</h2>
        <ol className={styles.temas}>
          {temas.map((t) => (
            <li key={t.ordem} className={styles.tema}>
              <span className={styles.ordem}>{t.ordem}</span>
              <span className={styles.nomeTema}>{t.tema}</span>
              <Pill variante={variantePorStatus[t.status]}>{rotulosStatus[t.status]}</Pill>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
