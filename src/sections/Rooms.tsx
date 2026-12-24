import { Container } from '../components/Container'
import { SectionLabel } from '../components/SectionLabel'
import { SectionTitle } from '../components/SectionTitle'

const ROOMS = [
  {
    title: 'Arquivo fotográfico',
    text: 'Trinta anos de história em retratos e fragmentos do cotidiano.',
  },
  {
    title: 'Estúdio aberto',
    text: 'Um cantinho para você virar parte do acervo.',
  },
  {
    title: 'Pintura colaborativa',
    text: 'Uma tela em branco esperando a contribuição de cada visitante.',
  },
  {
    title: 'Lounge da galeria',
    text: 'Comidinhas e bebidas não alcoólicas por conta da casa.',
  },
]

function padNumber(value: number) {
  return String(value).padStart(2, '0')
}

export function Rooms() {
  return (
    <section
      id="rooms"
      aria-labelledby="rooms-title"
      className="scroll-mt-4 border-t py-10 font-inter sm:py-14"
    >
      <Container className="flex flex-col gap-6">
        <SectionLabel>01 · Programação</SectionLabel>
        <SectionTitle id="rooms-title">Roteiro da exposição</SectionTitle>

        <ol className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          {ROOMS.map((room, index) => (
            <li key={room.title} className="flex flex-col border-t pt-5">
              <span
                aria-hidden="true"
                className="text-2xl font-medium text-primary"
              >
                {padNumber(index + 1)}
              </span>
              <h3 className="mt-3 text-base font-semibold">{room.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {room.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
