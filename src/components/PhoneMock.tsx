import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUp, RotateCcw } from 'lucide-react'
import { celular } from '../content/interface'
import { simulador as textos } from '../content/simulador'
import { useSimulador, type MensagemSimulador } from '../simulador/contexto'
import { confirmacoesDemo } from '../simulador/confirmacoes-demo'
import { AtendenteDP } from './AtendenteDP'
import styles from './PhoneMock.module.css'

export interface Mensagem {
  de: 'colaborador' | 'agente'
  texto: string
}

interface Props {
  /** Conversa roteirizada mostrada como estado vazio até a primeira mensagem real */
  exemplo: Mensagem[]
}

const porcentagem = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 0 })

// "Camada 6 · Respostas aprovadas · confiança 82% · Claude"
function linhaOrigem({ camada, nomeCamada, confianca, llm }: NonNullable<MensagemSimulador['origem']>) {
  const partes = [textos.origem(camada, nomeCamada)]
  if (confianca !== undefined) partes.push(textos.confianca(porcentagem.format(confianca)))
  // O modo só faz sentido quando a resposta foi gerada (camada 7)
  if (camada === 7) partes.push(llm.modo === 'claude' ? textos.modos.claude : textos.modos.roteirizado)
  return partes.join(' · ')
}

// Celular do WhatsApp ligado ao /api/chat pelo SimuladorContext
export function PhoneMock({ exemplo }: Props) {
  const { perfil, mensagens, resultado, carregando, apiOffline, enviar, reiniciar } = useSimulador()
  const [texto, setTexto] = useState('')
  const conversaRef = useRef<HTMLDivElement>(null)
  const t = textos.celular

  // Rola só a área da conversa (scrollIntoView rolaria a página inteira)
  useEffect(() => {
    const el = conversaRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [mensagens.length, carregando])

  const vazio = mensagens.length === 0
  const bloqueado = carregando || !perfil
  const confirmacao =
    perfil?.cadastrado && resultado?.estadoSessao === 'aguardando-confirmacao'
      ? confirmacoesDemo[perfil.id]
      : undefined

  function aoEnviar(e: FormEvent) {
    e.preventDefault()
    if (bloqueado || !texto.trim()) return
    enviar(texto)
    setTexto('')
  }

  return (
    <div className={styles.simulador}>
      <button type="button" className={styles.reiniciar} onClick={reiniciar} disabled={vazio}>
        <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
        {t.reiniciar}
      </button>

      <figure className={styles.moldura} aria-label={celular.rotulo}>
        <div className={styles.tela}>
          <div className={styles.cabecalho}>
            <span className={styles.avatar} aria-hidden="true">
              {celular.avatar}
            </span>
            <div>
              <p className={styles.nome}>{celular.nome}</p>
              <p className={styles.conta}>{celular.conta}</p>
            </div>
          </div>

          <div role="status">
            {apiOffline && <p className={styles.offline}>{t.offline}</p>}
          </div>

          <div ref={conversaRef} className={styles.rolagem}>
            {vazio && (
              <div className={styles.exemplo}>
                <p className={styles.aviso}>{t.exemplo}</p>
                <ol className={styles.conversa} aria-hidden="true">
                  {exemplo.map((m, i) => (
                    <li key={i} className={`${styles.balao} ${styles[m.de]}`}>
                      {m.texto}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <ol className={styles.conversa} role="log" aria-live="polite" aria-label={celular.rotulo}>
              {mensagens.map((m) =>
                m.autor === 'sistema' ? (
                  <li key={m.id} className={styles.sistema}>
                    {m.texto}
                  </li>
                ) : (
                  <li key={m.id} className={`${styles.item} ${styles[m.autor]}`}>
                    {m.autor === 'atendente' && (
                      <span className={styles.etiqueta} aria-hidden="true">
                        {t.etiquetaAtendente}
                      </span>
                    )}
                    <div className={`${styles.balao} ${styles[m.autor]}`}>
                      <span className={styles.oculto}>{celular.autores[m.autor]}</span>
                      {m.texto}
                      <span className={styles.hora}>{m.hora}</span>
                    </div>
                    {m.origem && <p className={styles.origem}>{linhaOrigem(m.origem)}</p>}
                  </li>
                ),
              )}
              {carregando && (
                <li className={`${styles.balao} ${styles.agente} ${styles.digitando}`}>
                  <span className={styles.oculto}>{t.digitando}</span>
                  <span aria-hidden="true" />
                  <span aria-hidden="true" />
                  <span aria-hidden="true" />
                </li>
              )}
            </ol>
          </div>

          <form className={styles.entrada} onSubmit={aoEnviar}>
            <label htmlFor="simulador-campo" className={styles.oculto}>
              {t.rotuloCampo}
            </label>
            <input
              id="simulador-campo"
              className={styles.campo}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder={celular.campo}
              autoComplete="off"
              disabled={!perfil}
            />
            <button type="submit" className={styles.enviar} disabled={bloqueado || !texto.trim()}>
              <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
              <span className={styles.oculto}>{t.enviar}</span>
            </button>
          </form>
        </div>
      </figure>

      {resultado?.estadoSessao === 'com-atendente' && <AtendenteDP />}

      <div className={styles.sugestoes} role="group" aria-label={t.rotuloSugestoes}>
        {confirmacao && (
          <button
            type="button"
            className={`${styles.sugestao} ${styles.destaque}`}
            onClick={() => enviar(confirmacao)}
            disabled={bloqueado}
          >
            {t.confirmacao}
          </button>
        )}
        {textos.sugestoes.map((s) => (
          <button
            key={s}
            type="button"
            className={styles.sugestao}
            onClick={() => enviar(s)}
            disabled={bloqueado}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
