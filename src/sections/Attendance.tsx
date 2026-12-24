import { Container } from '../components/Container'
import { Detail } from '../components/Detail'
import { RsvpForm } from '../components/RsvpForm'
import { SectionLabel } from '../components/SectionLabel'
import { SectionTitle } from '../components/SectionTitle'

export function Attendance() {
  return (
    <Container
      as="section"
      id="attendance"
      className="grid scroll-mt-4 grid-cols-1 gap-8 pt-12 md:grid-cols-2 md:gap-10"
    >
      <div className="flex max-w-prose flex-col gap-4">
        <SectionLabel>03 · Confirmação de presença</SectionLabel>
        <SectionTitle>Assine o livro de visitantes</SectionTitle>
        <Detail>
          Conte se você vem para a abertura, assim a curadoria prepara comida e
          espaço pra todo mundo.
        </Detail>
      </div>
      <RsvpForm />
    </Container>
  )
}
