import styles from './BarChart.module.css'

interface Props {
  titulo: string
  rotulos: string[]
  valores: number[]
}

// Gráfico de barras simples em SVG
export function BarChart({ titulo, rotulos, valores }: Props) {
  const largura = 280
  const altura = 96
  const passo = largura / valores.length
  const barra = passo * 0.56
  const maximo = Math.max(...valores, 1)

  return (
    <figure className={styles.grafico}>
      <figcaption className={styles.titulo}>{titulo}</figcaption>
      <svg
        viewBox={`0 0 ${largura} ${altura + 18}`}
        className={styles.svg}
        role="img"
        aria-label={`${titulo}: ${rotulos.map((r, i) => `${r} ${valores[i]}`).join(', ')}`}
      >
        {valores.map((v, i) => {
          const h = (v / maximo) * altura
          const x = i * passo + (passo - barra) / 2
          return (
            <g key={i}>
              <rect className={styles.barra} x={x} y={altura - h} width={barra} height={h} rx={3} />
              <text className={styles.rotulo} x={x + barra / 2} y={altura + 14} textAnchor="middle">
                {rotulos[i]}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}
