import { createContext, useContext } from 'react'
import type { ChatResponse, Perfil } from '../api/client'

export type AutorMensagem = 'colaborador' | 'agente' | 'atendente' | 'sistema'

export interface MensagemSimulador {
  id: number
  autor: AutorMensagem
  texto: string
  /** "14:05" */
  hora: string
  /** Só nas respostas do agente: de onde veio a resposta */
  origem?: Pick<ChatResponse, 'camada' | 'confianca' | 'llm'> & { nomeCamada: string }
}

/** Último resultado do /api/chat, lido pelo painel (e pela Jornada e Arquitetura na 5B) */
export type ResultadoSimulador = Pick<
  ChatResponse,
  'camada' | 'trilha' | 'confianca' | 'custo' | 'llm' | 'itensUsados' | 'estadoSessao' | 'transbordo' | 'alerta'
> & {
  /** Mensagem do colaborador que gerou este resultado */
  pergunta: string
  perfil: Pick<Perfil, 'id' | 'nome' | 'cadastrado'>
}

export interface Simulador {
  perfis: Perfil[]
  perfil: Perfil | null
  sessaoId: string | null
  mensagens: MensagemSimulador[]
  resultado: ResultadoSimulador | null
  carregando: boolean
  erro: string | null
  /** /api/health falhou: o celular mostra o aviso até a API voltar */
  apiOffline: boolean
  selecionarPerfil: (id: string) => void
  enviar: (texto: string) => void
  reiniciar: () => void
  /** Simulação do atendente do DP: só com a sessão em 'com-atendente' */
  responderComoAtendente: (texto: string) => void
  encerrarAtendimento: () => void
}

export const SimuladorContexto = createContext<Simulador | null>(null)

export function useSimulador(): Simulador {
  const simulador = useContext(SimuladorContexto)
  if (!simulador) throw new Error('useSimulador precisa estar dentro de <SimuladorProvider>')
  return simulador
}
