import type { ItemBaseApi, PublicoItem } from '../api/client'
import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { Pill, type VariantePill } from '../components/Pill'
import { StepList } from '../components/StepList'
import { PersonalizacaoBase } from '../components/PersonalizacaoBase'
import { Esqueleto } from '../components/Esqueleto'
import {
  base,
  itemExemplo,
  rotulosStatus,
  temas as temasExemplo,
  type ItemBase,
  type StatusTema,
  type TemaBase,
} from '../content/base'
import { comum } from '../content/interface'
import { useBase } from '../hooks/useBase'
import p from './paginas.module.css'
import styles from './Base.module.css'

const variantePorStatus: Record<StatusTema, VariantePill> = {
  piloto: 'llm',
  'a-preencher': 'zero',
  'aguarda-definicoes': 'amber',
}

// "CLT, PJ · analista" ou "todos" quando o item não restringe o público
function formatarPublico(publico: PublicoItem): string {
  const partes = [publico.contratos, publico.niveis, publico.areas, publico.unidades]
    .filter((lista): lista is string[] => !!lista?.length)
    .map((lista) => lista.join(', '))
  return partes.length ? partes.join(' · ') : base.publicoTodos
}

function paraFicha(item: ItemBaseApi): ItemBase {
  return {
    area: item.area,
    tema: item.tema,
    pergunta: item.perguntaPrincipal,
    variacoes: item.variacoes,
    resposta: item.respostaAprovada,
    publico: formatarPublico(item.publico),
    sensivel: item.sensivel,
    revisao: item.responsavelRevisao,
  }
}

export default function Base() {
  const c = base
  const estado = useBase()
  const online = estado.tipo === 'ok'
  const carregando = estado.tipo === 'carregando'

  const itemApi = online ? estado.itens.find((i) => i.tema.startsWith(c.temaFicha)) : undefined
  const item = itemApi ? paraFicha(itemApi) : itemExemplo
  const temas: TemaBase[] = online
    ? estado.temas.map((t) => ({ ordem: t.ordem, tema: t.nome, status: t.situacao }))
    : temasExemplo

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        {estado.tipo === 'offline' && (
          <p className={styles.offline} role="status">
            {c.offline}
          </p>
        )}
        <div className={`${styles.colunas} ${p.bloco}`}>
          <Card variante="outline" rotulo={c.rotuloItem}>
            {carregando ? (
              <Esqueleto linhas={[45, 90, 70, 85, 60, 95, 40]} rotulo={c.carregando} />
            ) : (
              <>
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
              </>
            )}
          </Card>

          <div>
            <p className={styles.rotulo}>{c.rotuloPersonaliza}</p>
            <StepList passos={c.personaliza} />
          </div>
        </div>
      </Section>

      <Section variante="surface">
        <h2 className={p.tituloSecao}>{c.personalizacao.titulo}</h2>
        <p className={styles.subtituloSecao}>{c.personalizacao.subtitulo}</p>
        {estado.tipo === 'offline' ? (
          <p className={styles.offline}>{c.personalizacao.offline}</p>
        ) : (
          <PersonalizacaoBase temas={online ? estado.temas : []} />
        )}
      </Section>

      <Section>
        <h2 className={p.tituloSecao}>{c.tituloTemas}</h2>
        {carregando ? (
          <div className={styles.temas}>
            <Esqueleto linhas={[100, 100, 100, 100, 100, 100, 100, 100, 100]} rotulo={c.carregando} />
          </div>
        ) : (
          <ol className={styles.temas}>
            {temas.map((t) => (
              <li key={t.ordem} className={styles.tema}>
                <span className={styles.ordem}>{t.ordem}</span>
                <span className={styles.nomeTema}>{t.tema}</span>
                <Pill variante={variantePorStatus[t.status]}>{rotulosStatus[t.status]}</Pill>
              </li>
            ))}
          </ol>
        )}
      </Section>
    </>
  )
}
