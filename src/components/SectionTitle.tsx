import type { PropsWithChildren } from 'react'

export function SectionTitle({ children }: PropsWithChildren) {
  return (
    <h2 className="font-inter text-5xl font-medium leading-tight">
      {children}
    </h2>
  )
}
