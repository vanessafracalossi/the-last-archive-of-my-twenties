import { Detail } from '../components/Detail'
import { DonationForm } from '../components/DonationForm'
import { SectionTitle } from '../components/SectionTitle'

export function Collection() {
  return (
    <section
      id="collection"
      className="mx-auto grid max-w-6xl scroll-mt-4 grid-cols-1 gap-8 px-4 pb-12 sm:px-6 md:my-9 md:grid-cols-2 md:gap-10 md:pb-20 lg:px-8"
    >
      <DonationForm />
      <div className="order-first flex max-w-prose flex-col gap-4 md:order-0">
        <span className="uppercase text-muted-foreground">Chamada aberta</span>
        <SectionTitle>Doe uma memória ao acervo</SectionTitle>
        <Detail>
          Tem alguma foto nossa guardada? Envie aqui, as obras doadas serão
          exibidas durante a festa.
        </Detail>

      </div>
    </section>
  )
}
