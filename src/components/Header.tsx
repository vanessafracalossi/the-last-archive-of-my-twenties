import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { EVENT } from '../constants/event'
import { Container } from './Container'

const NAV_ITEMS = [
  { label: 'Programação', href: '#rooms' },
  { label: 'Serviço', href: '#service' },
  { label: 'Acervo', href: '#collection' },
]

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className="size-5"
    >
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M10 15h10" />}
    </svg>
  )
}

/** Fecha o menu ao clicar/tocar fora dele ou ao apertar Esc. */
function useDismiss(
  open: boolean,
  refs: RefObject<HTMLElement | null>[],
  onDismiss: () => void,
) {
  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node
      const inside = refs.some((ref) => ref.current?.contains(target))

      if (!inside) onDismiss()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onDismiss()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, refs, onDismiss])
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileNavRef = useRef<HTMLElement>(null)

  useDismiss(menuOpen, [menuButtonRef, mobileNavRef], () => setMenuOpen(false))

  return (
    <Container
      as="header"
      className="relative flex items-center justify-between gap-4 py-5"
    >
      <span className="uppercase">{EVENT.host}</span>

      <div className="flex items-center gap-3 lg:gap-8">
        <nav className="hidden lg:block" aria-label="Navegação principal">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  className="block min-h-11 py-3 text-xs uppercase"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#attendance"
          className="flex min-h-11 items-center bg-primary px-4 text-xs font-medium uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Confirmar presença
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {menuOpen && (
        <nav
          ref={mobileNavRef}
          id="mobile-nav"
          aria-label="Navegação principal"
          className="absolute inset-x-0 top-full z-10 border-y bg-background lg:hidden"
        >
          <ul className="flex flex-col px-4 sm:px-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  className="block min-h-11 py-3 text-xs uppercase"
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </Container>
  )
}
