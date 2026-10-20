import styles from './Footer.module.css'

const fontes = [
  { rotulo: 'Pricing · Meta', url: 'https://developers.secure.facebook.com/docs/whatsapp/pricing' },
  { rotulo: 'Preços 2026 · respond.io', url: 'https://respond.io/blog/whatsapp-pricing-change-2026' },
  {
    rotulo: 'Política de IA · respond.io',
    url: 'https://respond.io/blog/whatsapp-general-purpose-chatbots-ban',
  },
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.texto}>
          Documento de produto consolidado em 20/10/2026 · Mikhael Maia (TI) · Renata Guimarães (RH)
        </p>
        <ul className={styles.fontes}>
          {fontes.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noreferrer">
                {f.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
