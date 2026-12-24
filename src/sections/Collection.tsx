import { Container } from '../components/Container'
import { Detail } from '../components/Detail'
import { DonationForm } from '../components/DonationForm'
import { SectionLabel } from '../components/SectionLabel'
import { SectionTitle } from '../components/SectionTitle'

export function Collection() {
  return (
    <Container
      as="section"
      id="collection"
      className="grid scroll-mt-4 grid-cols-1 gap-8 pb-12 md:my-9 md:grid-cols-2 md:gap-10 md:pb-20"
    >
      <DonationForm />
      <div className="order-first flex max-w-prose flex-col gap-4 md:order-0">
        <SectionLabel>04 · Chamada aberta</SectionLabel>
        <SectionTitle>Doe uma memória ao acervo</SectionTitle>
        <Detail>
          Tem alguma foto nossa guardada? Envie aqui, as obras doadas serão
          exibidas durante a festa.
        </Detail>
      </div>
    </Container>
  )
}
