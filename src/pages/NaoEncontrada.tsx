import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { ButtonLink } from '../components/ButtonLink'
import { naoEncontrada } from '../content/interface'

export default function NaoEncontrada() {
  const c = naoEncontrada

  return (
    <Section>
      <ScreenHeader rotulo={c.rotulo} titulo={c.titulo} subtitulo={c.subtitulo}>
        <ButtonLink to="/">{c.botao}</ButtonLink>
      </ScreenHeader>
    </Section>
  )
}
