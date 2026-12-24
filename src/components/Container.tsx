import type { PropsWithChildren } from 'react'

type ContainerProps = PropsWithChildren<{
  as?: 'div' | 'section' | 'header' | 'footer'
  id?: string
  className?: string
}>

/** Largura máxima e espaçamento lateral padrão das seções. */
export function Container({
  as: Tag = 'div',
  id,
  className = '',
  children,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </Tag>
  )
}
