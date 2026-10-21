import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { StepList } from '../components/StepList'
import { Stat } from '../components/Stat'
import { CalculadoraCustos } from '../components/CalculadoraCustos'
import { custos } from '../content/custos'
import { calcularCusto, formatarReal, formatarNumero } from '../lib/custos'
import p from './paginas.module.css'
import styles from './Custos.module.css'

export default function Custos() {
  const c = custos

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <div className={`${p.grade3} ${p.bloco}`}>
          {c.cenarios.map((cenario) => {
            const r = calcularCusto(cenario)
            return (
              <Card key={cenario.rotulo} variante={cenario.destaque ? 'wine' : 'padrao'} rotulo={cenario.rotulo}>
                <p className={styles.valor}>{formatarReal(r.total)}</p>
                <p className={styles.periodo}>{c.porMes(formatarNumero(r.perguntas))}</p>
                <dl className={styles.linhas}>
                  <div>
                    <dt>{c.linhas.mensagensBot}</dt>
                    <dd>{formatarNumero(r.mensagensBot)}</dd>
                  </div>
                  <div>
                    <dt>{c.linhas.whatsapp}</dt>
                    <dd>{formatarReal(r.whatsapp)}</dd>
                  </div>
                  <div>
                    <dt>{c.linhas.llm}</dt>
                    <dd>{formatarReal(r.llm)}</dd>
                  </div>
                </dl>
              </Card>
            )
          })}
        </div>
        <div className={p.bloco}>
          <CalculadoraCustos />
        </div>
      </Section>

      <Section variante="surface">
        <div className={p.duasColunas}>
          <div>
            <h2 className={styles.titulo}>{c.tituloMeta}</h2>
            <StepList passos={c.passosMeta} />
          </div>
          <div>
            <h2 className={styles.titulo}>{c.tituloPremissas}</h2>
            <div className={styles.premissas}>
              {c.premissas.map((s) => (
                <Stat key={s.valor} valor={s.valor} legenda={s.legenda} tamanho="pequeno" />
              ))}
            </div>
          </div>
        </div>
        <p className={styles.nota}>{c.nota}</p>
      </Section>
    </>
  )
}
