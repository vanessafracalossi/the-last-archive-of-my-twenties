import type { CSSProperties } from 'react'
import type { Photo } from '../types/photo'

const PLACEHOLDER_TONES = ['#a9a296', '#bdb1a0', '#a2a69b', '#a59d93']

/** Silhueta de pessoa ou paisagem, usada enquanto a foto não é adicionada. */
function PhotoPlaceholder({ index }: { index: number }) {
  const landscape = index % 3 === 1

  if (landscape) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="size-full"
      >
        <rect width="100" height="100" fill="#7f9db2" />
        <path
          d="M0 66 C22 52 42 80 66 64 C80 55 92 58 100 56 V100 H0 Z"
          fill="#b9c4c8"
        />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full">
      <rect
        width="100"
        height="100"
        fill={PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length]}
      />
      <circle cx="50" cy="40" r="16" fill="#ddd5c7" />
      <path
        d="M16 100 C16 72 33 62 50 62 C67 62 84 72 84 100 Z"
        fill="#ddd5c7"
      />
    </svg>
  )
}

type PhotoTileProps = {
  photo: Photo
  index: number
  /** Esconde o quadro abaixo do breakpoint lg. */
  desktopOnly?: boolean
  /**
   * Atraso (ms) da animação de entrada. Sem valor, o quadro aparece sem
   * animação. Quem prefere movimento reduzido também não vê a animação.
   */
  enterDelay?: number
  /**
   * Velocidade do deslocamento lateral na rolagem (px por px rolado).
   * Sem valor, o quadro não se move com a rolagem. Ver useScrollDrift.
   */
  drift?: number
}

export function PhotoTile({
  photo,
  index,
  desktopOnly = false,
  enterDelay,
  drift,
}: PhotoTileProps) {
  const animated = enterDelay !== undefined
  const drifting = drift !== undefined

  const className = [
    desktopOnly ? 'hidden lg:flex' : 'flex',
    'flex-col gap-1',
    animated && 'motion-safe:animate-slide-in',
    drifting && 'scroll-drift',
  ]
    .filter(Boolean)
    .join(' ')

  const style = {
    ...(animated && { animationDelay: `${enterDelay}ms` }),
    ...(drifting && { '--drift': drift }),
  } as CSSProperties

  return (
    <figure
      className={className}
      style={style}
      data-drift={animated || drifting ? '' : undefined}
    >
      <figcaption className="text-[10px] text-muted-foreground">
        {String(index + 1).padStart(3, '0')}
      </figcaption>

      <div className="aspect-square overflow-hidden bg-card">
        {photo.src ? (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <PhotoPlaceholder index={index} />
        )}
      </div>
    </figure>
  )
}
