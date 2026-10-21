import type { ReactNode } from 'react'
import { BookCheck, History, Layers, MessageCircle, Sparkles, UserRound } from 'lucide-react'
import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { ButtonLink } from '../components/ButtonLink'
import { PhoneMock } from '../components/PhoneMock'
import { PerfilSelector } from '../components/PerfilSelector'
import { SimulacaoPainel } from '../components/SimulacaoPainel'
import { useSimulador } from '../simulador/contexto'
import { Stat } from '../components/Stat'
import { Card } from '../components/Card'
import { visaoGeral, type IconePrincipio } from '../content/visaoGeral'
import styles from './VisaoGeral.module.css'

const tracoFino = { size: 20, strokeWidth: 1.5 }

const icones: Record<IconePrincipio, ReactNode> = {
  base: <BookCheck {...tracoFino} />,
  conversa: <MessageCircle {...tracoFino} />,
  ia: <Sparkles {...tracoFino} />,
  perfil: <UserRound {...tracoFino} />,
  incremental: <Layers {...tracoFino} />,
  rastreavel: <History {...tracoFino} />,
}

export default function VisaoGeral() {
  const c = visaoGeral
  const sim = useSimulador()

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} capa>
          {c.botoes.map((b) => (
            <ButtonLink key={b.to} to={b.to} variante={b.variante}>
              {b.rotulo}
            </ButtonLink>
          ))}
        </ScreenHeader>
        <div className={styles.simulador} data-imprimir="nao">
          <PerfilSelector
            perfis={sim.perfis}
            selecionado={sim.perfil?.id ?? null}
            onSelecionar={sim.selecionarPerfil}
            erro={sim.apiOffline}
          />
          <div className={styles.colunas}>
            <PhoneMock exemplo={c.conversa} />
            <SimulacaoPainel resultado={sim.resultado} rodada={sim.mensagens.length} />
          </div>
        </div>
      </Section>

      <Section variante="surface">
        <div className={styles.numeros}>
          {c.numeros.map((n) => (
            <Stat key={n.valor + n.legenda} valor={n.valor} legenda={n.legenda} />
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={styles.tituloSecao}>{c.tituloPrincipios}</h2>
        <div className={styles.principios}>
          {c.principios.map((p) => (
            <Card
              key={p.titulo}
              variante={p.variante}
              icone={icones[p.icone]}
              titulo={p.titulo}
              texto={p.texto}
            />
          ))}
        </div>
      </Section>
    </>
  )
}
