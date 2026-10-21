import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { arquitetura } from '../content/arquitetura'
import { useSimulador } from '../simulador/contexto'
import { confirmacoesDemo } from '../simulador/confirmacoes-demo'
import { PerfilSelector } from './PerfilSelector'
import styles from './MiniSimulador.module.css'

// Campo de teste da Arquitetura: usa a mesma conversa do celular da Visão geral
export function MiniSimulador() {
  const { perfis, perfil, mensagens, resultado, carregando, apiOffline, selecionarPerfil, enviar } =
    useSimulador()
  const [texto, setTexto] = useState('')
  const t = arquitetura.mini

  const ultima = [...mensagens].reverse().find((m) => m.autor !== 'colaborador')
  const confirmacao =
    perfil?.cadastrado && resultado?.estadoSessao === 'aguardando-confirmacao'
      ? confirmacoesDemo[perfil.id]
      : undefined

  function aoEnviar(e: FormEvent) {
    e.preventDefault()
    if (carregando || !perfil || !texto.trim()) return
    enviar(texto)
    setTexto('')
  }

  return (
    <section className={styles.mini} aria-labelledby="mini-titulo">
      <h2 id="mini-titulo" className={styles.titulo}>
        {t.titulo}
      </h2>

      <PerfilSelector
        perfis={perfis}
        selecionado={perfil?.id ?? null}
        onSelecionar={selecionarPerfil}
        compacto
        erro={apiOffline}
      />

      <form className={styles.form} onSubmit={aoEnviar}>
        <label htmlFor="mini-campo" className={styles.oculto}>
          {t.rotuloCampo}
        </label>
        <input
          id="mini-campo"
          className={styles.campo}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={t.placeholder}
          autoComplete="off"
          disabled={!perfil}
        />
        <button type="submit" className={styles.enviar} disabled={carregando || !perfil || !texto.trim()}>
          {carregando ? t.aguardando : t.enviar}
        </button>
      </form>

      {confirmacao && (
        <button
          type="button"
          className={styles.confirmacao}
          onClick={() => enviar(confirmacao)}
          disabled={carregando}
        >
          {t.confirmacao}
        </button>
      )}

      <div aria-live="polite">
        {ultima && (
          <div className={styles.resposta}>
            <p className={styles.rotulo}>{t.resposta}</p>
            <p className={ultima.autor === 'sistema' ? styles.sistema : styles.balao}>{ultima.texto}</p>
          </div>
        )}
      </div>

      {mensagens.length > 0 && (
        <Link to="/" className={styles.link}>
          {t.abrirSimulador} →
        </Link>
      )}
    </section>
  )
}
