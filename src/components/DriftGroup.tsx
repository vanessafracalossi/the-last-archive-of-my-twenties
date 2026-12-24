import { useEffect, useRef, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { useScrollDrift } from '../hooks/useScrollDrift'
import type { DriftRest } from '../hooks/useScrollDrift'

type DriftGroupProps = PropsWithChildren<{
  /**
   * Quando as fotos entram deslizando: ao carregar a página (`load`) ou
   * quando o grupo aparece na tela (`view`).
   */
  enter?: 'load' | 'view'
  /** Onde as fotos ficam paradas na rolagem. Ver DriftRest. */
  rest?: DriftRest
  /** Intensidade do deslocamento na rolagem (1 = normal, 0.5 = metade). */
  strength?: number
}>

/**
 * Envolve uma grade de PhotoTile com `enterDelay`/`drift`: as fotos entram
 * vindas de fora da tela e se afastam para os lados na rolagem.
 */
export function DriftGroup({
  enter = 'load',
  rest = 'top',
  strength = 1,
  children,
}: DriftGroupProps) {
  const ref = useRef<HTMLDivElement>(null)
  // Sem IntersectionObserver (navegadores muito antigos), entra direto.
  const [entered, setEntered] = useState(
    () => enter === 'load' || !('IntersectionObserver' in window),
  )

  useScrollDrift(ref, rest, strength)

  useEffect(() => {
    const element = ref.current
    if (entered || !element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [entered])

  return (
    <div ref={ref} data-enter={entered ? 'active' : 'pending'}>
      {children}
    </div>
  )
}
