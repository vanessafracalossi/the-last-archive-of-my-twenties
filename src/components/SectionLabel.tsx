import type { PropsWithChildren } from 'react'

/** Etiqueta numerada acima do título da seção, ex.: "01 · Programação". */
export function SectionLabel({ children }: PropsWithChildren) {
  return (
    <span className="font-inter text-xs uppercase text-primary">
      {children}
    </span>
  )
}
