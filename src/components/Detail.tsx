type DetailProps = {
  children: React.ReactNode
}

export function Detail({ children }: DetailProps) {
  return (
    <p className="max-w-prose font-inter leading-relaxed text-muted-foreground text-lg">
      {children}
    </p>
  )
}
