import type { PropsWithChildren } from 'react'

type SectionTitleProps = PropsWithChildren<{
  id?: string
}>

export function SectionTitle({ id, children }: SectionTitleProps) {
  return (
    <h2 id={id} className="font-inter text-2xl font-medium sm:text-3xl">
      {children}
    </h2>
  )
}
