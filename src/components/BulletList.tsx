import styles from './BulletList.module.css'

interface Props {
  itens: string[]
}

// Lista com marcador vermelho
export function BulletList({ itens }: Props) {
  return (
    <ul className={styles.lista}>
      {itens.map((item) => (
        <li key={item} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  )
}
