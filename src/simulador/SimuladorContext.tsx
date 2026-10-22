import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { api, type AtendenteRequest, type Perfil } from '../api/client'
import { simulador as textos } from '../content/simulador'
import { useApiHealth } from '../hooks/useApiHealth'
import {
  SimuladorContexto,
  type AutorMensagem,
  type MensagemSimulador,
  type ResultadoSimulador,
  type Simulador,
} from './contexto'

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

const formatoHora = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })

let proximoId = 1
function novaMensagem(
  autor: AutorMensagem,
  texto: string,
  origem?: MensagemSimulador['origem'],
): MensagemSimulador {
  return { id: proximoId++, autor, texto, hora: formatoHora.format(new Date()), origem }
}

// Estado do simulador fica acima das rotas: sobrevive à troca de tela
export function SimuladorProvider({ children }: { children: ReactNode }) {
  const [perfis, setPerfis] = useState<Perfil[]>([])
  const [perfil, setPerfil] = useState<Perfil | null>(null)
  const [sessaoId, setSessaoId] = useState<string | null>(null)
  const [mensagens, setMensagens] = useState<MensagemSimulador[]>([])
  const [resultado, setResultado] = useState<ResultadoSimulador | null>(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  // Cada troca de perfil ou reinício abre uma nova "conversa"; respostas da anterior são descartadas
  const conversa = useRef(0)

  const { estado: saude, verificarAgora } = useApiHealth()
  const apiOffline = saude.tipo === 'erro'

  // Carrega os perfis quando a API responde; se ela estava fora, tenta de novo quando voltar
  const semPerfis = perfis.length === 0
  useEffect(() => {
    if (saude.tipo !== 'ok' || !semPerfis) return
    let ativo = true
    api
      .perfis()
      .then((lista) => {
        if (!ativo) return
        setPerfis(lista)
        setPerfil((atual) => atual ?? lista[0] ?? null)
      })
      .catch(() => verificarAgora())
    return () => {
      ativo = false
    }
  }, [saude.tipo, semPerfis, verificarAgora])

  const limpar = useCallback(() => {
    conversa.current += 1
    if (sessaoId) api.reiniciar(sessaoId).catch(() => {})
    setSessaoId(null)
    setMensagens([])
    setResultado(null)
    setCarregando(false)
    setErro(null)
  }, [sessaoId])

  const selecionarPerfil = useCallback(
    (id: string) => {
      const novo = perfis.find((p) => p.id === id)
      if (!novo || novo.id === perfil?.id) return
      limpar()
      setPerfil(novo)
    },
    [perfis, perfil, limpar],
  )

  const enviar = useCallback(
    (texto: string) => {
      const mensagem = texto.trim()
      if (!mensagem || !perfil || carregando) return

      const atual = conversa.current
      setMensagens((m) => [...m, novaMensagem('colaborador', mensagem)])
      setCarregando(true)
      setErro(null)

      api
        .chat({ perfilId: perfil.id, mensagem, sessaoId: sessaoId ?? undefined })
        .then((r) => {
          if (conversa.current !== atual) return
          const nomeCamada = r.trilha.find((p) => p.camada === r.camada)?.nome ?? ''
          const origem = { camada: r.camada, nomeCamada, confianca: r.confianca, llm: r.llm }
          setSessaoId(r.sessaoId)
          setResultado({
            camada: r.camada,
            trilha: r.trilha,
            confianca: r.confianca,
            custo: r.custo,
            llm: r.llm,
            itensUsados: r.itensUsados,
            estadoSessao: r.estadoSessao,
            transbordo: r.transbordo,
            alerta: r.alerta,
            pergunta: mensagem,
            perfil: { id: perfil.id, nome: perfil.nome, cadastrado: perfil.cadastrado },
          })
          setMensagens((m) => [
            ...m,
            // A origem vale para a resposta inteira: fica só sob o último balão
            ...r.respostas.map((t, i) =>
              novaMensagem('agente', t, i === r.respostas.length - 1 ? origem : undefined),
            ),
            ...(r.transbordo ? [novaMensagem('sistema', textos.sistema.transbordo)] : []),
          ])
        })
        .catch(() => {
          if (conversa.current !== atual) return
          setErro(textos.sistema.erroRede)
          setMensagens((m) => [...m, novaMensagem('sistema', textos.sistema.erroRede)])
          // Confirma já se a API caiu: o topo e o aviso do celular mudam sem esperar o ciclo de 15 s
          verificarAgora()
        })
        .finally(() => {
          if (conversa.current === atual) setCarregando(false)
        })
    },
    [perfil, sessaoId, carregando, verificarAgora],
  )

  // O atendente fala pela mesma conversa; ao encerrar, a sessão volta ao bot e a caixa some
  const atender = useCallback(
    (entrada: DistributiveOmit<AtendenteRequest, 'sessaoId'>) => {
      if (!sessaoId || carregando) return

      const atual = conversa.current
      setCarregando(true)
      setErro(null)

      api
        .atendente({ ...entrada, sessaoId })
        .then(({ mensagem, estadoSessao }) => {
          if (conversa.current !== atual) return
          setMensagens((m) => [
            ...m,
            novaMensagem(mensagem.autor === 'atendente' ? 'atendente' : 'agente', mensagem.texto),
          ])
          setResultado((r) => r && { ...r, estadoSessao })
        })
        .catch(() => {
          if (conversa.current !== atual) return
          setErro(textos.sistema.erroRede)
          setMensagens((m) => [...m, novaMensagem('sistema', textos.sistema.erroRede)])
          verificarAgora()
        })
        .finally(() => {
          if (conversa.current === atual) setCarregando(false)
        })
    },
    [sessaoId, carregando, verificarAgora],
  )

  const responderComoAtendente = useCallback(
    (texto: string) => {
      const mensagem = texto.trim()
      if (mensagem) atender({ acao: 'responder', mensagem })
    },
    [atender],
  )
  const encerrarAtendimento = useCallback(() => atender({ acao: 'encerrar' }), [atender])

  const valor = useMemo<Simulador>(
    () => ({
      perfis,
      perfil,
      sessaoId,
      mensagens,
      resultado,
      carregando,
      erro,
      apiOffline,
      selecionarPerfil,
      enviar,
      reiniciar: limpar,
      responderComoAtendente,
      encerrarAtendimento,
    }),
    [
      perfis,
      perfil,
      sessaoId,
      mensagens,
      resultado,
      carregando,
      erro,
      apiOffline,
      selecionarPerfil,
      enviar,
      limpar,
      responderComoAtendente,
      encerrarAtendimento,
    ],
  )

  return <SimuladorContexto.Provider value={valor}>{children}</SimuladorContexto.Provider>
}
