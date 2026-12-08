import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'
import type { TipoChamadaLlm } from '../api/client'
import { arquitetura } from '../content/arquitetura'
import { simulador as textos } from '../content/simulador'
import { CAMBIO_REFERENCIA, PREMISSAS } from '../lib/custos'
import type { ResultadoSimulador } from '../simulador/contexto'
import { tomResolveu } from '../simulador/trilha'
import styles from './SimulacaoPainel.module.css'

interface Props {
  resultado: ResultadoSimulador | null
  /** Muda a cada resposta: reinicia a animação da esteira */
  rodada: number
  /** false na Arquitetura, onde a esteira grande já acende */
  comEsteira?: boolean
}

const porcentagem = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 0 })
// Custos por mensagem são frações de centavo: mostra até 4 casas
const reais = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
})

const tons = { llm: styles.llm, aprovada: styles.aprovada, regra: styles.regra }

export function SimulacaoPainel({ resultado, rodada, comEsteira = true }: Props) {
  const t = textos.painel

  return (
    <aside className={styles.painel} aria-labelledby="painel-titulo">
      <h2 id="painel-titulo" className={styles.titulo}>
        {t.titulo}
      </h2>

      {comEsteira && (
        <ol key={rodada} className={styles.esteira} aria-label={t.rotuloEsteira}>
          {arquitetura.camadas.map((c, i) => {
            const passo = resultado?.trilha.find((p) => p.camada === c.numero)
            const estado = passo?.resultado ?? 'pulou'
            const classe =
              estado === 'resolveu' ? `${styles.resolveu} ${tons[tomResolveu(c.numero)]}` : styles[estado]
            return (
              <li
                key={c.numero}
                className={`${styles.camada} ${resultado ? classe : ''}`}
                style={{ '--atraso': `${i * 70}ms` } as CSSProperties}
              >
                <span className={styles.numero}>{c.numero}</span>
                <span className={styles.nome}>{c.titulo}</span>
                {resultado && <span className={styles.estado}>{t.resultados[estado]}</span>}
              </li>
            )
          })}
        </ol>
      )}

      {resultado?.alerta && (
        <p className={styles.alerta}>
          <TriangleAlert size={16} strokeWidth={2} aria-hidden="true" />
          {t.alerta}
        </p>
      )}

      {resultado ? (
        <dl className={styles.detalhes}>
          <div>
            <dt>{t.camada}</dt>
            <dd>
              {textos.origem(
                resultado.camada,
                resultado.trilha.find((p) => p.camada === resultado.camada)?.nome ?? '',
              )}
            </dd>
          </div>

          <div>
            <dt>{t.confianca}</dt>
            {resultado.confianca !== undefined ? (
              <dd className={styles.confianca}>
                <span className={styles.barra} aria-hidden="true">
                  <span style={{ width: `${Math.round(resultado.confianca * 100)}%` }} />
                </span>
                {porcentagem.format(resultado.confianca)}
              </dd>
            ) : (
              <dd className={styles.muted}>{t.semConfianca}</dd>
            )}
          </div>

          <div>
            <dt>{t.itens}</dt>
            {resultado.itensUsados?.length ? (
              <dd>
                <ul className={styles.itens}>
                  {resultado.itensUsados.map((item) => (
                    <li key={item.id}>
                      <strong>{item.tema}</strong> · {item.perguntaPrincipal}
                    </li>
                  ))}
                </ul>
              </dd>
            ) : (
              <dd className={styles.muted}>{t.semItens}</dd>
            )}
          </div>

          <div>
            <dt>{t.custo}</dt>
            <dd>
              <Custo resultado={resultado} />
            </dd>
          </div>

          <div>
            <dt>{t.modo}</dt>
            <dd>
              {usouResposta(resultado) ? (
                <>
                  {textos.modos[resultado.llm.modo]}
                  {resultado.llm.modelo && ` · ${resultado.llm.modelo}`}
                  {resultado.llm.tokensEntrada !== undefined && resultado.llm.tokensSaida !== undefined && (
                    <span className={styles.muted}>
                      {' '}
                      ({t.tokens(resultado.llm.tokensEntrada, resultado.llm.tokensSaida)})
                    </span>
                  )}
                </>
              ) : (
                usosAuxiliares(resultado) || t.naoUsada
              )}
            </dd>
          </div>
        </dl>
      ) : (
        <p className={styles.vazio}>{t.vazio}</p>
      )}

      {comEsteira && (
        <Link to="/arquitetura" className={styles.link}>
          {t.verEsteira} →
        </Link>
      )}
    </aside>
  )
}

const ordemTipos: TipoChamadaLlm[] = ['resposta', 'resumo', 'reescrita']

// Sem `chamadas` (back-end antigo), vale a regra anterior: LLM só na camada 7
function usouResposta(resultado: ResultadoSimulador) {
  const { chamadas } = resultado.llm
  return chamadas ? chamadas.some((c) => c.tipo === 'resposta') : resultado.camada === 7
}

function usosAuxiliares(resultado: ResultadoSimulador) {
  const chamadas = resultado.llm.chamadas ?? []
  return (['resumo', 'reescrita'] as const)
    .filter((tipo) => chamadas.some((c) => c.tipo === tipo))
    .map((tipo) => textos.painel.usadaPara[tipo])
    .join(' · ')
}

// WhatsApp: mensagens do bot × tarifa; LLM: custo em US$ por tipo de chamada, convertido pelo câmbio de referência
function Custo({ resultado }: { resultado: ResultadoSimulador }) {
  const t = textos.painel
  const whatsapp = resultado.custo.mensagensBot * PREMISSAS.precoMensagem
  const chamadas = resultado.llm.chamadas ?? []
  const linhasLlm =
    chamadas.length > 0
      ? ordemTipos
          .map((tipo) => ({
            rotulo: t.llmTipos[tipo],
            valor: chamadas.filter((c) => c.tipo === tipo).reduce((s, c) => s + c.custoUsd, 0) * CAMBIO_REFERENCIA,
          }))
          .filter((l) => l.valor > 0)
      : [{ rotulo: t.llm, valor: resultado.custo.llmUsd * CAMBIO_REFERENCIA }]
  const llm = linhasLlm.reduce((s, l) => s + l.valor, 0)

  return (
    <table className={styles.custo}>
      <tbody>
        <tr>
          <th scope="row">{t.whatsapp(resultado.custo.mensagensBot)}</th>
          <td>{reais.format(whatsapp)}</td>
        </tr>
        {linhasLlm.map((l) => (
          <tr key={l.rotulo}>
            <th scope="row">{l.rotulo}</th>
            <td>{reais.format(l.valor)}</td>
          </tr>
        ))}
        <tr className={styles.total}>
          <th scope="row">{t.total}</th>
          <td>{reais.format(whatsapp + llm)}</td>
        </tr>
      </tbody>
    </table>
  )
}
