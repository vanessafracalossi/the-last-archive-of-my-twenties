import type { PropsWithChildren } from 'react'

export function Eyebrow({ children }: PropsWithChildren) {
  return (
    <span className="text-xs uppercase tracking-wider text-muted-foreground">
      {children}
    </span>
  )
}
