import shadow from '../assets/shadow.png'
import { EVENT } from '../constants/event'
import { formatLongDate, formatHour } from '../utils/formatDate'

const SERVICE_INFO = [
  { title: 'Local', text: 'Endereço a confirmar' },
  { title: 'Quando', text: `${formatLongDate(EVENT.date)}, ${formatHour(EVENT.date)}` },
  { title: 'Da casa', text: 'Comidas e bebidas não alcoólicas' },
  { title: 'Por sua conta', text: 'Bebidas alcoólicas, se quiser' },
  { title: 'Dresscode', text: 'Vá com a roupa em que você se sinta confortável' }
]

export function Service() {
  return (
    <section id="service" className="font-inter text-base scroll-mt-4 brush-texture after:bg-bottom lg:after:bg-center">
      <div className="mx-auto flex max-w-6xl flex-col-reverse px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="flex-1 content-end hidden lg:block">
          <img src={shadow} alt="" className="mx-auto w-full object-contain" />
        </div>
        <dl className="grid flex-1 grid-cols-1 content-center gap-6 py-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 md:py-20 lg:gap-x-10">
          {SERVICE_INFO.map((item) => (
            <div key={item.title} className="flex flex-col">
              <dt className="text-background/60">{item.title}</dt>
              <dd className="text-background/80">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
