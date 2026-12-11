import { Detail } from '../components/Detail'
import { SectionTitle } from '../components/SectionTitle'
import { RsvpForm } from '../components/RsvpForm'

export function Attendance() {
  return (
    <section
      id="attendance"
      className="mx-auto grid max-w-6xl scroll-mt-4 grid-cols-1 gap-8 px-4 pt-12 sm:px-6 md:grid-cols-2 md:gap-10"
    >
      <div className="flex max-w-prose flex-col gap-4">
        <span className="uppercase text-muted-foreground">
          Confirmação de presença
        </span>
        <SectionTitle>Assine o livro de visitantes</SectionTitle>
        <Detail>
          Conte se você vem para a abertura, assim a curadoria prepara comida e
          espaço pra todo mundo.
        </Detail>
      </div>
      <RsvpForm />
    </section>
  )
}
