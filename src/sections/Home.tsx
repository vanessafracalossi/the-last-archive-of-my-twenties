import { useRef } from 'react'
import { Container } from '../components/Container'
import { Eyebrow } from '../components/Eyebrow'
import { PhotoTile } from '../components/PhotoTile'
import { EVENT } from '../constants/event'
import { HOME_PHOTOS } from '../constants/photos'
import { useScrollDrift } from '../hooks/useScrollDrift'
import {
  formatDottedDate,
  formatHour,
  formatWeekday,
} from '../utils/formatDate'

/** No celular (3 colunas) a grade comporta 12 fotos; a 13ª é só do desktop. */
const MOBILE_PHOTO_COUNT = 12

/** Intervalo (ms) entre a entrada de uma foto e a seguinte. */
const PHOTO_STAGGER = 70

/**
 * Velocidade de cada foto na rolagem (px por px rolado). Variar entre as
 * fotos dá a sensação de profundidade.
 */
function driftFor(index: number) {
  return 0.15 + (index % 4) * 0.07
}

/*
 * Grade de 3 colunas no celular e 5 no desktop. Os blocos de texto têm
 * posição fixa (col-start/row-start) e as fotos preenchem as células livres
 * na ordem, então a numeração 001, 002... segue a leitura da grade:
 *
 *   celular          desktop
 *   1  2  3          1  2  3  4  5
 *   T  T  4          6  T  T  T  7
 *   5  6  7          8  9  S  S  10
 *   8  S  S          11 12 13 A  A
 *   9  10 11
 *   A  A  12         T = título, S = sobre, A = abertura
 */
export function Home() {
  const gridRef = useRef<HTMLDivElement>(null)
  useScrollDrift(gridRef)

  return (
    <div ref={gridRef}>
      <Container className="mb-12 mt-5 grid grid-cols-3 gap-2 sm:mb-16 sm:gap-3 md:mt-9 lg:grid-cols-5">
        <div className="col-span-2 col-start-1 row-start-2 flex flex-col justify-center gap-1 lg:col-span-3 lg:col-start-2 lg:row-start-2">
          <Eyebrow>
            Exposição individual
            <span className="hidden lg:inline"> · Edição única</span>
          </Eyebrow>
          <h1 className="text-balance font-inter text-[40px] font-medium leading-[0.95] sm:text-5xl lg:text-6xl xl:text-7xl text-primary">
            The last archive of my twenties
          </h1>
        </div>

        <div className="col-span-2 col-start-2 row-start-4 flex flex-col justify-center gap-1 lg:col-start-3 lg:row-start-3">
          <span className="lg:invisible">
            <Eyebrow>Sobre a exposição</Eyebrow>
          </span>
          <p className="max-w-[36ch] font-inter text-sm leading-snug sm:text-base lg:text-lg">
            Quase três décadas de registros pessoais. Acervo aberto para
            visitação por uma única noite, em comemoração aos 30 anos da
            artista.
          </p>
        </div>

        <div className="col-span-2 col-start-1 row-start-6 flex flex-col justify-center text-center lg:text-left gap-1 lg:col-start-4 lg:row-start-4 lg:justify-center lg:pt-5">
          <Eyebrow>Abertura do acervo</Eyebrow>
          <p className="font-inter text-4xl text-primary sm:text-5xl">
            <time dateTime={EVENT.date.toISOString()}>
              {formatDottedDate(EVENT.date)}
            </time>
          </p>
          <p className="font-inter text-muted-foreground lg:font-sans lg:uppercase">
            {formatWeekday(EVENT.date)} · {formatHour(EVENT.date)}
            <span className="lg:hidden"> · {EVENT.entry}</span>
          </p>
        </div>

        {HOME_PHOTOS.map((photo, index) => (
          <PhotoTile
            key={index}
            photo={photo}
            index={index}
            enterDelay={index * PHOTO_STAGGER}
            drift={driftFor(index)}
            desktopOnly={index >= MOBILE_PHOTO_COUNT}
          />
        ))}
      </Container>
    </div>
  )
}
