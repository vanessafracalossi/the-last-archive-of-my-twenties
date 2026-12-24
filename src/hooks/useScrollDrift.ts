import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'

/** Elementos que se movem; marcados com este atributo dentro do container. */
export const DRIFT_SELECTOR = '[data-drift]'

/** Largura (px) a partir da qual o deslocamento é aplicado por inteiro. */
const REFERENCE_WIDTH = 1000

/**
 * Prepara o movimento lateral das fotos dentro do container:
 *
 * - define `--side` em cada foto: -1 se ela está na metade esquerda do
 *   container, 1 se está na direita (as do centro alternam). A animação de
 *   entrada e o deslocamento na rolagem usam esse lado;
 * - atualiza `--scroll` no container com quantos pixels a página rolou,
 *   limitado à altura do container e proporcional à largura da tela, uma
 *   vez por frame.
 *
 * Com "reduzir movimento" ativado, a rolagem não move as fotos.
 */
export function useScrollDrift(containerRef: RefObject<HTMLElement | null>) {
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

    let frame = 0

    function updateScroll() {
      frame = 0
      if (!container) return
      const limit = container.offsetTop + container.offsetHeight
      // Em telas estreitas as fotos são menores; o deslocamento diminui na
      // mesma proporção para elas não saírem da tela cedo demais.
      const scale = Math.min(window.innerWidth / REFERENCE_WIDTH, 1)
      const scrolled = Math.min(window.scrollY, limit) * scale

      container.style.setProperty('--scroll', String(scrolled))
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(updateScroll)
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    function handleResize() {
      assignSides()
      handleScroll()
    }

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
  }, [containerRef])
}
