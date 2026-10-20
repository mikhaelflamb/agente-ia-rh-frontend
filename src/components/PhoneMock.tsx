import { ArrowUp } from 'lucide-react'
import { celular } from '../content/interface'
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

        <ol className={styles.conversa}>
          {mensagens.map((m, i) => (
            <li key={i} className={`${styles.balao} ${styles[m.de]}`}>
              <span className={styles.oculto}>{celular.autores[m.de]}</span>
              {m.texto}
            </li>
          ))}
        </ol>

        <div className={styles.entrada} aria-hidden="true">
          <span className={styles.campo}>{celular.campo}</span>
          <span className={styles.enviar}>
            <ArrowUp size={16} strokeWidth={2} />
          </span>
        </div>
      </div>
    </figure>
  )
}
