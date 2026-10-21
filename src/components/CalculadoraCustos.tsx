import { useId, useState, type CSSProperties } from 'react'
import { custos } from '../content/custos'
import {
  CAMBIO_REFERENCIA,
  PREMISSAS,
  calcularCusto,
  formatarNumero,
  formatarReal,
  formatarRealFracao,
} from '../lib/custos'
import styles from './CalculadoraCustos.module.css'

interface Valores {
  perguntas: number
  mensagensPorPergunta: number
  /** 0 a 100 */
  pctLlm: number
  identificacoes: number
  numerosWhatsapp: 1 | 2
}

const cenarioMedio = custos.cenarios.find((c) => c.destaque) ?? custos.cenarios[1]

const PADRAO: Valores = {
  perguntas: cenarioMedio.perguntas,
  mensagensPorPergunta: PREMISSAS.mensagensPorPergunta,
  pctLlm: Math.round(PREMISSAS.fracaoLlm * 100),
  identificacoes: cenarioMedio.identificacoes,
  numerosWhatsapp: 1,
}

const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })
const pct = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 0 })

interface PropsControle {
  rotulo: string
  valor: number
  min: number
  max: number
  passo: number
  unidade?: string
  formatar: (v: number) => string
  onMudar: (v: number) => void
}

// Range + campo numérico ligados: arrasta, usa as setas ou digita o valor
function Controle({ rotulo, valor, min, max, passo, unidade, formatar, onMudar }: PropsControle) {
  const id = useId()
  // Texto em edição no campo numérico; só vira valor ao sair do campo ou com Enter
  const [rascunho, setRascunho] = useState<string | null>(null)
  const preenchido = ((valor - min) / (max - min)) * 100

  function aplicar(bruto: number) {
    if (Number.isNaN(bruto)) return
    const preso = Math.min(max, Math.max(min, bruto))
    onMudar(Math.round(preso / passo) * passo)
  }

  function confirmar() {
    if (rascunho !== null) aplicar(Number(rascunho.replace(/\./g, '').replace(',', '.')))
    setRascunho(null)
  }

  return (
    <div className={styles.controle}>
      <div className={styles.cabecalho}>
        <label htmlFor={id} className={styles.rotulo}>
          {rotulo}
        </label>
        <span className={styles.valorCampo}>
          <input
            type="text"
            inputMode="decimal"
            className={styles.numero}
            value={rascunho ?? String(valor).replace('.', ',')}
            onChange={(e) => setRascunho(e.target.value)}
            onBlur={confirmar}
            onKeyDown={(e) => {
              if (e.key === 'Enter') confirmar()
              if (e.key === 'Escape') setRascunho(null)
            }}
            aria-label={`${rotulo} (valor)`}
          />
          {unidade && <span className={styles.unidade}>{unidade}</span>}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className={styles.range}
        value={valor}
        min={min}
        max={max}
        step={passo}
        onChange={(e) => aplicar(e.target.valueAsNumber)}
        aria-valuetext={formatar(valor)}
        style={{ '--preenchido': `${preenchido}%` } as CSSProperties}
      />
      <div className={styles.limites} aria-hidden="true">
        <span>{formatar(min)}</span>
        <span>{formatar(max)}</span>
      </div>
    </div>
  )
}

export function CalculadoraCustos() {
  const t = custos.calculadora
  const [v, setV] = useState<Valores>(PADRAO)
  const idNumeros = useId()

  const r = calcularCusto({
    perguntas: v.perguntas,
    identificacoes: v.identificacoes,
    mensagensPorPergunta: v.mensagensPorPergunta,
    fracaoLlm: v.pctLlm / 100,
    numerosWhatsapp: v.numerosWhatsapp,
  })

  const fatiaWhatsapp = r.total > 0 ? r.whatsapp / r.total : 0
  const fatiaLlm = r.total > 0 ? r.llm / r.total : 0
  const mudar = (campo: keyof Valores) => (valor: number) => setV((atual) => ({ ...atual, [campo]: valor }))
  const ehPadrao = JSON.stringify(v) === JSON.stringify(PADRAO)

  return (
    <section className={styles.calculadora} aria-labelledby="calculadora-titulo">
      <div className={styles.topo}>
        <h2 id="calculadora-titulo" className={styles.titulo}>
          {t.titulo}
        </h2>
        <button
          type="button"
          data-imprimir="nao"
          className={styles.voltar}
          onClick={() => setV(PADRAO)}
          disabled={ehPadrao}
        >
          {t.voltar}
        </button>
      </div>

      <div className={styles.colunas}>
        <div className={styles.controles} data-imprimir="nao">
          <Controle
            rotulo={t.perguntas}
            valor={v.perguntas}
            min={100}
            max={10000}
            passo={100}
            formatar={formatarNumero}
            onMudar={mudar('perguntas')}
          />
          <Controle
            rotulo={t.mensagensPorPergunta}
            valor={v.mensagensPorPergunta}
            min={1}
            max={4}
            passo={0.5}
            formatar={(n) => decimal.format(n)}
            onMudar={mudar('mensagensPorPergunta')}
          />
          <Controle
            rotulo={t.pctLlm}
            valor={v.pctLlm}
            min={0}
            max={100}
            passo={1}
            unidade="%"
            formatar={(n) => `${n}%`}
            onMudar={mudar('pctLlm')}
          />
          <Controle
            rotulo={t.identificacoes}
            valor={v.identificacoes}
            min={0}
            max={1000}
            passo={10}
            formatar={formatarNumero}
            onMudar={mudar('identificacoes')}
          />

          <div className={styles.controle}>
            <span id={idNumeros} className={styles.rotulo}>
              {t.numeros}
            </span>
            <div className={styles.segmentos} role="radiogroup" aria-labelledby={idNumeros}>
              {([1, 2] as const).map((n) => (
                <label key={n} className={`${styles.segmento} ${v.numerosWhatsapp === n ? styles.ativo : ''}`}>
                  <input
                    type="radio"
                    name={`${idNumeros}-numeros`}
                    checked={v.numerosWhatsapp === n}
                    onChange={() => setV((atual) => ({ ...atual, numerosWhatsapp: n }))}
                  />
                  {t.opcaoNumeros(n, formatarNumero(PREMISSAS.franquiaWhatsapp * n))}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.resultado} aria-live="polite">
          <p className={styles.totalRotulo}>{t.total}</p>
          <p className={styles.total}>{formatarReal(r.total)}</p>
          <p className={styles.porPergunta}>{t.porPergunta(formatarRealFracao(r.porPergunta))}</p>

          <div
            className={styles.barra}
            role="img"
            aria-label={t.rotuloBarra(pct.format(fatiaWhatsapp), pct.format(fatiaLlm))}
          >
            {r.whatsapp > 0 && (
              <span
                className={styles.segWhatsapp}
                style={{ flexGrow: r.whatsapp }}
                title={`${t.whatsapp}: ${formatarReal(r.whatsapp)} (${pct.format(fatiaWhatsapp)})`}
              />
            )}
            {r.llm > 0 && (
              <span
                className={styles.segLlm}
                style={{ flexGrow: r.llm }}
                title={`${t.llm}: ${formatarReal(r.llm)} (${pct.format(fatiaLlm)})`}
              />
            )}
          </div>

          <dl className={styles.linhas}>
            <div>
              <dt>{t.mensagensPagas}</dt>
              <dd>
                {formatarNumero(r.mensagensPagas)}
                <span className={styles.detalhe}>{t.deMensagens(formatarNumero(r.mensagensBot))}</span>
              </dd>
            </div>
            <div>
              <dt>
                <span className={`${styles.marca} ${styles.segWhatsapp}`} aria-hidden="true" />
                {t.whatsapp}
              </dt>
              <dd>
                {formatarReal(r.whatsapp)}
                <span className={styles.detalhe}>{pct.format(fatiaWhatsapp)}</span>
              </dd>
            </div>
            <div>
              <dt>
                <span className={`${styles.marca} ${styles.segLlm}`} aria-hidden="true" />
                {t.llm}
              </dt>
              <dd>
                {formatarReal(r.llm)}
                <span className={styles.detalhe}>{pct.format(fatiaLlm)}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <p className={styles.nota}>
        {t.nota(
          formatarNumero(PREMISSAS.franquiaWhatsapp),
          formatarRealFracao(PREMISSAS.precoMensagem),
          formatarReal(CAMBIO_REFERENCIA),
        )}
      </p>
    </section>
  )
}
