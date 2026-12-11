export type YesNo = 'sim' | 'nao'

export type Option<T extends string> = {
  label: string
  value: T
}