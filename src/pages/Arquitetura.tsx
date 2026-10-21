import { useState } from 'react'
import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { Pill } from '../components/Pill'
import { Card } from '../components/Card'
import { LayerPipeline } from '../components/LayerPipeline'
import { MiniSimulador } from '../components/MiniSimulador'
import { SimulacaoPainel } from '../components/SimulacaoPainel'
import { arquitetura } from '../content/arquitetura'
import { comum } from '../content/interface'
import { useSimulador } from '../simulador/contexto'
import p from './paginas.module.css'
import styles from './Arquitetura.module.css'

export default function Arquitetura() {
  const c = arquitetura
  const { resultado, mensagens } = useSimulador()
  const [aberta, setAberta] = useState<number | null>(null)

  return (
    <>
      <Section>
        <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo} />
        <ul className={styles.legenda} aria-label={comum.legendaCusto}>
          {c.legenda.map((l) => (
            <li key={l.custo}>
              <Pill variante={l.custo}>{l.rotulo}</Pill>
            </li>
          ))}
        </ul>
        <div className={styles.colunas}>
          <div>
            <LayerPipeline
              camadas={c.camadas}
              rotulosCusto={c.rotulosCusto}
              detalhes={c.detalhes}
              rotulosDetalhe={c.detalhe}
              rotulosResultado={c.ultimaMensagem}
              aberta={aberta}
              onAbrir={(n) => setAberta((atual) => (atual === n ? null : n))}
              trilha={resultado?.trilha}
              rodada={mensagens.length}
            />
          </div>
          <div className={styles.lateral} data-imprimir="nao">
            <MiniSimulador />
            {resultado && <SimulacaoPainel resultado={resultado} rodada={mensagens.length} comEsteira={false} />}
          </div>
        </div>
      </Section>

      <Section variante="surface">
        <div className={p.grade3}>
          {c.destaques.map((d) => (
            <Card key={d.titulo} variante="outline" titulo={d.titulo} texto={d.texto} />
          ))}
        </div>
      </Section>
    </>
  )
}
