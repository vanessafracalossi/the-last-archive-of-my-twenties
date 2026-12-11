const NAV_ITEMS = [
  { label: 'Salas', href: '#rooms' },
  { label: 'Serviço', href: '#service' },
  { label: 'Presença', href: '#attendance' },
  { label: 'Acervo', href: '#collection' },
]

export function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
      <span className="uppercase">Vanessa / 30</span>

      <a
        href="#attendance"
        className="min-h-11 border border-primary px-4 py-3 text-xs uppercase text-primary lg:hidden"
      >
        Confirmar presença
      </a>

      <nav className="hidden lg:block" aria-label="Navegação principal">
        <ul className="flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a className="block min-h-11 py-3 text-xs uppercase" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
