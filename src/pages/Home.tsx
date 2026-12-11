import { Detail } from '../components/Detail'
import cover from '../assets/cover.png'
import { EVENT } from '../constants/event'
import { formatShortDate, formatHour } from '../utils/formatDate'
import { Eyebrow } from '../components/Eyebrow'

const INFO_ITEMS = [
  { label: 'Data', data: formatShortDate(EVENT.date) },
  { label: 'Abertura', data: formatHour(EVENT.date) },
  { label: 'Entrada', data: 'Franca' },
]

export function Home() {
  return (
    <div className="mx-auto mb-12 mt-5 flex max-w-6xl flex-col gap-8 px-4 sm:mb-16 sm:px-6 md:mt-9 md:flex-row md:items-center md:gap-9 lg:px-8">
      <div className="flex flex-1 flex-col gap-7">
        <Eyebrow>
          Exposição individual · Edição única
        </Eyebrow>
        <h1 className="text-6xl font-inter font-medium leading-[0.95] lg:text-8xl">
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
    </div>
  )
}
