type SectionTitleProps = {
  children: React.ReactNode
}

export function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h2 className="text-5xl font-inter font-medium leading-tight">
      {children}
    </h2>
  )
}
