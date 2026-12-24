import { Container } from '../components/Container'
import { EVENT } from '../constants/event'
import { formatHour, formatLongDate } from '../utils/formatDate'

const SERVICE_INFO = [
  { title: 'Local', text: EVENT.address },
  {
    title: 'Abertura',
    text: `${formatLongDate(EVENT.date)}, às ${formatHour(EVENT.date)}`,
  },
  { title: 'Da casa', text: 'Comidas e bebidas não alcoólicas' },
  {
    title: 'Dresscode',
    text: 'Vá com a roupa em que você se sinta confortável',
  },
]

function InfoLabel({ children }: { children: string }) {
  return <dt className="text-xs uppercase text-white/70">{children}</dt>
}

export function Service() {
  return (
    <section
      id="service"
      aria-labelledby="service-title"
      className="scroll-mt-4 bg-[#104d88] py-10 font-inter text-white sm:py-14"
    >
      <Container className="flex flex-col gap-6">
        <div className="flex text-xs uppercase text-white/80">
          <span>02 · Serviço</span>
        </div>

        <h2 id="service-title" className="text-2xl font-semibold sm:text-3xl">
          Planeje sua visita
        </h2>

        <dl className="flex flex-col">
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 border-t border-white/40 py-6 sm:grid-cols-2">
            {SERVICE_INFO.map((item) => (
              <div key={item.title} className="flex flex-col gap-1.5">
                <InfoLabel>{item.title}</InfoLabel>
                <dd className="text-base">{item.text}</dd>
              </div>
            ))}
          </div>
        </dl>
      </Container>
    </section>
  )
}
