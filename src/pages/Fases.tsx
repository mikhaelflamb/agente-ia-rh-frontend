import { Fragment } from 'react'
import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Pill } from '../components/Pill'
import { fases } from '../content/fases'
import { comum } from '../content/interface'
import styles from './Fases.module.css'

export default function Fases() {
  const c = fases

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <ol className={styles.linha}>
          {c.lista.map((fase) => (
            <Fragment key={fase.rotulo}>
              <li className={`${styles.fase} ${fase.destaque ? styles.destaque : ''}`}>
                <p className={styles.rotulo}>{fase.rotulo}</p>
                <p className={styles.nome}>{fase.nome}</p>
                <p className={styles.texto}>{fase.texto}</p>
              </li>
              {fase.portao && (
                <li className={styles.portao} aria-label={comum.portao(fase.portao)}>
                  <span className={styles.losango} aria-hidden="true" />
                  <span className={styles.nomePortao}>{fase.portao}</span>
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </Section>

      <Section variante="surface">
        <h2 className={styles.tituloSecao}>{c.tituloForaEscopo}</h2>
        <ul className={styles.pills}>
          {c.foraEscopo.map((item) => (
            <li key={item}>
              <Pill variante="zero">{item}</Pill>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
