import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowUp,
  BatteryFull,
  Camera,
  CheckCheck,
  ChevronLeft,
  Lock,
  LockOpen,
  Mic,
  Phone,
  Plus,
  RotateCcw,
  Signal,
  Sticker,
  Video,
  Wifi,
} from 'lucide-react'
import { api } from '../api/client'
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

// Cor do ponto junto da hora: Claude (camada 7), resposta aprovada (camada 6) ou regra
function corCamada(camada: number) {
  if (camada === 7) return styles.pontoClaude
  if (camada === 6) return styles.pontoAprovada
  return styles.pontoRegra
}

// Balões seguidos do mesmo autor formam um grupo; só o último leva a cauda
function grupo(autores: string[], i: number) {
  const classes = []
  if (i > 0 && autores[i - 1] === autores[i]) classes.push(styles.seguida)
  if (autores[i + 1] !== autores[i]) classes.push(styles.ultima)
  return classes.join(' ')
}

const icone = { size: 22, strokeWidth: 1.8, 'aria-hidden': true } as const

// Celular com visual de conversa de mensageiro no iPhone, ligado ao /api/chat pelo SimuladorContext
export function PhoneMock({ exemplo }: Props) {
  const { perfil, mensagens, resultado, carregando, apiOffline, enviar, reiniciar } = useSimulador()
  const [texto, setTexto] = useState('')
  const [desbloqueando, setDesbloqueando] = useState(false)
  const [erroDesbloqueio, setErroDesbloqueio] = useState(false)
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
  // O balão "digitando" conta como mais uma mensagem do agente no agrupamento
  const autores = [...mensagens.map((m) => m.autor), ...(carregando ? ['agente'] : [])]
  const autoresExemplo = exemplo.map((m) => m.de)

  // Só na demonstração: faz o papel do RH liberando o número e abre uma conversa nova
  async function desbloquear() {
    if (!perfil) return
    setDesbloqueando(true)
    setErroDesbloqueio(false)
    try {
      await api.desbloquear(perfil.id)
      reiniciar()
    } catch {
      setErroDesbloqueio(true)
    } finally {
      setDesbloqueando(false)
    }
  }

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
          <span className={styles.ilha} aria-hidden="true" />
          <div className={styles.status} aria-hidden="true">
            <span>{celular.hora}</span>
            <span className={styles.statusIcones}>
              <Signal size={16} strokeWidth={2.4} />
              <Wifi size={16} strokeWidth={2.4} />
              <BatteryFull size={22} strokeWidth={1.8} />
            </span>
          </div>

          <div className={styles.cabecalho}>
            <ChevronLeft size={28} strokeWidth={2} aria-hidden="true" className={styles.azul} />
            <img className={styles.avatar} src="/logo-flamboyant-icone.png" alt="" />
            <div className={styles.contato}>
              <p className={styles.nome}>{celular.nome}</p>
              <p className={styles.conta}>{carregando ? celular.digitando : celular.conta}</p>
            </div>
            <span className={styles.acoes} aria-hidden="true">
              <Video {...icone} />
              <Phone size={20} strokeWidth={1.8} />
            </span>
          </div>

          <div role="status">
            {apiOffline && <p className={styles.offline}>{t.offline}</p>}
          </div>

          <div ref={conversaRef} className={styles.rolagem}>
            <p className={styles.data}>{celular.hoje}</p>
            <p className={styles.aviso}>{celular.aviso}</p>

            {vazio && (
              <ol className={`${styles.conversa} ${styles.exemplo}`} aria-hidden="true">
                {exemplo.map((m, i) => (
                  <li key={i} className={`${styles.item} ${styles[m.de]} ${grupo(autoresExemplo, i)}`}>
                    <div className={styles.balao}>{m.texto}</div>
                  </li>
                ))}
              </ol>
            )}

            <ol className={styles.conversa} role="log" aria-live="polite" aria-label={celular.rotulo}>
              {mensagens.map((m, i) =>
                m.autor === 'sistema' ? (
                  <li key={m.id} className={styles.sistema}>
                    {m.texto}
                  </li>
                ) : (
                  <li key={m.id} className={`${styles.item} ${styles[m.autor]} ${grupo(autores, i)}`}>
                    <div className={styles.balao}>
                      <span className={styles.oculto}>{celular.autores[m.autor]}</span>
                      {m.autor === 'atendente' && (
                        <span className={styles.etiqueta} aria-hidden="true">
                          {t.etiquetaAtendente}
                        </span>
                      )}
                      {m.texto}
                      <span className={styles.rodape}>
                        {m.origem && (
                          <span
                            className={`${styles.ponto} ${corCamada(m.origem.camada)}`}
                            title={linhaOrigem(m.origem)}
                            aria-hidden="true"
                          />
                        )}
                        {m.hora}
                        {m.autor === 'colaborador' && (
                          <CheckCheck size={16} strokeWidth={2} className={styles.tiques} aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </li>
                ),
              )}
              {carregando && (
                <li className={`${styles.item} ${styles.agente} ${grupo(autores, autores.length - 1)}`}>
                  <div className={`${styles.balao} ${styles.digitando}`}>
                    <span className={styles.oculto}>{t.digitando}</span>
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                  </div>
                </li>
              )}
            </ol>
          </div>

          <form className={styles.entrada} onSubmit={aoEnviar}>
            <Plus size={26} strokeWidth={1.8} aria-hidden="true" className={styles.azul} />
            <label htmlFor="simulador-campo" className={styles.oculto}>
              {t.rotuloCampo}
            </label>
            <span className={styles.pilula}>
              <input
                id="simulador-campo"
                className={styles.campo}
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder={celular.campo}
                autoComplete="off"
                disabled={!perfil}
              />
              <Sticker size={20} strokeWidth={1.8} aria-hidden="true" className={styles.azul} />
            </span>
            {texto.trim() ? (
              <button type="submit" className={styles.enviar} disabled={bloqueado}>
                <ArrowUp size={18} strokeWidth={2.6} aria-hidden="true" />
                <span className={styles.oculto}>{t.enviar}</span>
              </button>
            ) : (
              <span className={`${styles.acoes} ${styles.azul}`} aria-hidden="true">
                <Camera {...icone} />
                <Mic {...icone} />
              </span>
            )}
          </form>
          <span className={styles.home} aria-hidden="true" />
        </div>
      </figure>

      {resultado?.estadoSessao === 'com-atendente' && <AtendenteDP />}

      {resultado?.estadoSessao === 'bloqueado' && (
        <div className={styles.bloqueio} role="status">
          <p className={styles.bloqueioTexto}>
            <Lock size={16} strokeWidth={2} aria-hidden="true" />
            {t.bloqueio}
          </p>
          <button type="button" className={styles.desbloquear} onClick={desbloquear} disabled={desbloqueando}>
            <LockOpen size={14} strokeWidth={2} aria-hidden="true" />
            {t.desbloquear}
          </button>
          {erroDesbloqueio && <p className={styles.bloqueioErro}>{t.erroDesbloquear}</p>}
        </div>
      )}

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
