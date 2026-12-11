type EyebrowProps = {
  children: React.ReactNode
}

export function Eyebrow({ children }: EyebrowProps) {
  return (
    <span className="text-xs uppercase text-muted-foreground tracking-wider">
      {children}
    </span>
  )
}
