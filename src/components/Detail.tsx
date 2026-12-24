import type { PropsWithChildren } from 'react'

export function Detail({ children }: PropsWithChildren) {
  return (
    <p className="max-w-prose font-inter text-lg leading-relaxed text-muted-foreground">
      {children}
    </p>
  )
}
