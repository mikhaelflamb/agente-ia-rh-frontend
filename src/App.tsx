import { useEffect, useState } from 'react'
import { api, type HealthResponse } from './api/client'
import './App.css'

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'ok'; dados: HealthResponse }
  | { tipo: 'erro' }

function App() {
  const [estado, setEstado] = useState<Estado>({ tipo: 'carregando' })

  useEffect(() => {
    let ativo = true
    api
      .health()
      .then((dados) => {
        if (ativo) setEstado({ tipo: 'ok', dados })
      })
      .catch(() => {
        if (ativo) setEstado({ tipo: 'erro' })
      })
    return () => {
      ativo = false
    }
  }, [])

  return (
    <main className="fase0">
      <img className="fase0__logo" src="/logo-flamboyant-icone.png" alt="Grupo Flamboyant" />
      <p className="fase0__rotulo">Fase 0, preparação</p>
      <h1 className="fase0__titulo">Agente de IA de Pessoas</h1>

      <div className="fase0__status" aria-live="polite">
        {estado.tipo === 'carregando' && <p className="fase0__texto">Verificando a API...</p>}

        {estado.tipo === 'ok' && (
          <div className="fase0__card">
            <p className="fase0__servico">{estado.dados.servico}</p>
            <p className="fase0__texto">Versão {estado.dados.versao}</p>
            <p className="fase0__texto">
              {estado.dados.llm === 'claude' ? 'Claude configurado' : 'Modo roteirizado (sem chave)'}
            </p>
          </div>
        )}

        {estado.tipo === 'erro' && (
          <p className="fase0__erro">
            Não foi possível falar com a API. Suba o back-end com <code>npm run dev</code> na porta
            3333 e recarregue a página.
          </p>
        )}
      </div>
    </main>
  )
}

export default App
