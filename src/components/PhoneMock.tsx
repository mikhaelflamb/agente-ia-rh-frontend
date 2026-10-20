import { ArrowUp } from 'lucide-react'
import styles from './PhoneMock.module.css'

export interface Mensagem {
  de: 'colaborador' | 'agente'
  texto: string
}

interface Props {
  mensagens: Mensagem[]
}

// Mockup de celular com a conversa do WhatsApp. O campo é só visual nesta fase
export function PhoneMock({ mensagens }: Props) {
  return (
    <figure className={styles.moldura} aria-label="Exemplo de conversa no WhatsApp">
      <div className={styles.tela}>
        <div className={styles.cabecalho}>
          <span className={styles.avatar} aria-hidden="true">
            GF
          </span>
          <div>
            <p className={styles.nome}>Pessoas Flamboyant</p>
            <p className={styles.conta}>Conta oficial</p>
          </div>
        </div>

        <ol className={styles.conversa}>
          {mensagens.map((m, i) => (
            <li key={i} className={`${styles.balao} ${styles[m.de]}`}>
              <span className={styles.oculto}>{m.de === 'agente' ? 'Agente: ' : 'Colaborador: '}</span>
              {m.texto}
            </li>
          ))}
        </ol>

        <div className={styles.entrada} aria-hidden="true">
          <span className={styles.campo}>Escreva sua dúvida</span>
          <span className={styles.enviar}>
            <ArrowUp size={16} strokeWidth={2} />
          </span>
        </div>
      </div>
    </figure>
  )
}
