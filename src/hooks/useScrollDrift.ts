import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'

/** Elementos que se movem; marcados com este atributo dentro do container. */
export const DRIFT_SELECTOR = '[data-drift]'

/** Largura (px) a partir da qual o deslocamento é aplicado por inteiro. */
const REFERENCE_WIDTH = 1000

/**
 * Onde as fotos ficam paradas:
 * - `top`: com a página no topo; elas se afastam conforme a página desce.
 * - `center`: enquanto o container cabe inteiro na tela; elas só se afastam
 *   quando ele começa a sair de cena, para cima ou para baixo.
 */
export type DriftRest = 'top' | 'center'

/**
 * Prepara o movimento lateral das fotos dentro do container:
 *
 * - define `--side` em cada foto: -1 se ela está na metade esquerda do
 *   container, 1 se está na direita (as do centro alternam). A animação de
 *   entrada e o deslocamento na rolagem usam esse lado;
 * - atualiza `--scroll` no container com a distância (px) da posição de
 *   repouso, proporcional à largura da tela, uma vez por frame.
 *
 * Com "reduzir movimento" ativado, a rolagem não move as fotos.
 */
export function useScrollDrift(
  containerRef: RefObject<HTMLElement | null>,
  rest: DriftRest = 'top',
  /** Multiplica o deslocamento (1 = normal, 0.5 = metade). */
  strength = 1,
) {
  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const items = Array.from(
      container.querySelectorAll<HTMLElement>(DRIFT_SELECTOR),
    )

    // offsetLeft ignora transformações, então a posição é a da grade,
    // mesmo com a animação de entrada em andamento.
    function assignSides() {
      if (!container) return
      const middle = container.offsetLeft + container.offsetWidth / 2

      items.forEach((item, index) => {
        if (item.offsetWidth === 0) return

        const center = item.offsetLeft + item.offsetWidth / 2
        const nearMiddle = Math.abs(center - middle) < item.offsetWidth / 2
        const side = nearMiddle
          ? index % 2 === 0
            ? -1
            : 1
          : center < middle
            ? -1
            : 1

        item.style.setProperty('--side', String(side))
      })
    }

    function distanceFromRest() {
      if (!container) return 0
      const box = container.getBoundingClientRect()
      const top = box.top + window.scrollY

      if (rest === 'top') {
        return Math.min(window.scrollY, top + box.height)
      }

      const centered = top + box.height / 2 - window.innerHeight / 2
      // Zona parada: enquanto o container cabe inteiro na tela, nada se move.
      const deadZone = Math.max(0, (window.innerHeight - box.height) / 2)
      const limit = window.innerHeight / 2 + box.height / 2 - deadZone
      const distance = Math.abs(window.scrollY - centered) - deadZone

      return Math.min(Math.max(distance, 0), limit)
    }

    let frame = 0

    function updateScroll() {
      frame = 0
      if (!container) return
      // Em telas estreitas as fotos são menores; o deslocamento diminui na
      // mesma proporção para elas não saírem da tela cedo demais.
      const scale = Math.min(window.innerWidth / REFERENCE_WIDTH, 1)

      container.style.setProperty(
        '--scroll',
        String(distanceFromRest() * scale * strength),
      )
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(updateScroll)
    }

    function handleResize() {
      assignSides()
      handleScroll()
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    assignSides()
    window.addEventListener('resize', handleResize)

    if (!reduceMotion) {
      updateScroll()
      window.addEventListener('scroll', handleScroll, { passive: true })
    }

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [containerRef, rest, strength])
}
