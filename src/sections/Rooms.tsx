import { Container } from '../components/Container'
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
    <section
      id="rooms"
      className="scroll-mt-4 border-y bg-card py-6 font-inter sm:py-10"
    >
      <Container className="flex flex-col gap-6 py-6 sm:py-9">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle>Roteiro da exposição</SectionTitle>
          <span className="hidden shrink-0 uppercase text-muted-foreground lg:block">
            {ROOMS.length} salas
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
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
      </Container>
    </section>
  )
}
