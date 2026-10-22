import { useState, type FormEvent } from 'react'
import { Headset } from 'lucide-react'
import { simulador as textos } from '../content/simulador'
import { useSimulador } from '../simulador/contexto'
import styles from './AtendenteDP.module.css'

// Só na demonstração: com a conversa transferida, quem apresenta faz o papel do atendente do DP
export function AtendenteDP() {
  const { carregando, responderComoAtendente, encerrarAtendimento } = useSimulador()
  const [texto, setTexto] = useState('')
  const t = textos.atendente

  function aoResponder(e: FormEvent) {
    e.preventDefault()
    if (carregando || !texto.trim()) return
    responderComoAtendente(texto)
    setTexto('')
  }

  return (
    <section className={styles.caixa} aria-labelledby="atendente-titulo">
      <h3 id="atendente-titulo" className={styles.titulo}>
        <Headset size={16} strokeWidth={2} aria-hidden="true" />
        {t.titulo}
      </h3>
      <p className={styles.explicacao}>{t.explicacao}</p>

      <form className={styles.form} onSubmit={aoResponder}>
        <label htmlFor="atendente-campo" className={styles.oculto}>
          {t.rotuloCampo}
        </label>
        <textarea
          id="atendente-campo"
          className={styles.campo}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={t.placeholder}
          rows={2}
        />
        <div className={styles.botoes}>
          <button type="submit" className={styles.responder} disabled={carregando || !texto.trim()}>
            {t.responder}
          </button>
          <button type="button" className={styles.encerrar} onClick={encerrarAtendimento} disabled={carregando}>
            {t.encerrar}
          </button>
        </div>
      </form>
    </section>
  )
}
