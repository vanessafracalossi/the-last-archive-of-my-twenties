import cover from '../assets/cover.webp'
import { Container } from '../components/Container'
import { Detail } from '../components/Detail'
import { Eyebrow } from '../components/Eyebrow'
import { EVENT } from '../constants/event'
import { formatHour, formatShortDate } from '../utils/formatDate'

const INFO_ITEMS = [
  { label: 'Data', data: formatShortDate(EVENT.date) },
  { label: 'Abertura', data: formatHour(EVENT.date) },
  { label: 'Entrada', data: EVENT.city },
]

export function Home() {
  return (
    <Container className="mb-12 mt-5 flex flex-col gap-8 sm:mb-16 md:mt-9 md:flex-row md:items-center md:gap-9">
      <div className="flex flex-1 flex-col gap-7">
        <Eyebrow>Exposição individual · Edição única</Eyebrow>
        <h1 className="font-inter text-6xl font-medium leading-[0.95] lg:text-8xl">
          The last archive of my twenties
        </h1>
        <Detail>
          Quase três décadas de registros pessoais. Acervo aberto para visitação
          por uma única noite, em comemoração aos 30 anos da artista.
        </Detail>
        <hr />
        <dl className="grid grid-cols-3 gap-3">
          {INFO_ITEMS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="text-muted-foreground">{item.label}</dt>
              <dd>{item.data}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex-1">
        <img
          src={cover}
          alt="Capa da exposição"
          className="w-full object-cover"
        />
      </div>
    </Container>
  )
}
