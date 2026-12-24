import { EVENT } from '../constants/event'

export function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: EVENT.timeZone,
  }).format(date)
}

export function formatLongDate(date: Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    timeZone: EVENT.timeZone,
  }).format(date)
}

export function formatHour(date: Date) {
  const hour = new Intl.DateTimeFormat('pt-BR', {
    hour: 'numeric',
    timeZone: EVENT.timeZone,
  }).format(date)

  return `${hour}h`
}
