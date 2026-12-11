import { SectionTitle } from '../components/SectionTitle'

const ROOMS = [
  {
    title: 'Arquivo fotográfico',
    text: 'Trinta anos de história documentados através de retratos, paisagens e fragmentos do cotidiano.',
  },
  {
    title: 'Estúdio aberto',
    text: 'Um cantinho para você virar parte do acervo. Pose à vontade (a curadoria não é garantida).',
  },
  {
    title: 'Pintura colaborativa',
    text: 'Uma tela em branco esperando cada convidado. Ao fim da noite, a obra que encerra a década.',
  },
  {
    title: 'Café da galeria',
    text: 'Comidinhas e bebidas não alcoólicas por conta da casa.',
  },
]

export function Rooms() {
  return (
    <section id="rooms" className="scroll-mt-4 border-y bg-card py-6 font-inter sm:py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle>Roteiro da exposição</SectionTitle>
          <span className="shrink-0 uppercase text-muted-foreground hidden lg:block">{ROOMS.length} salas</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x">
          {ROOMS.map((item, index) => (
            <div
              key={item.title}
              className="flex flex-1 flex-col gap-1 bg-background p-5 sm:p-7"
            >
              <span className="font-sans uppercase text-primary">
                Sala {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-medium sm:text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
