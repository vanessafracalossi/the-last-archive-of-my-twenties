import { EVENT } from '../constants/event'

export function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: EVENT.timeZone,
  }).format(date)
}

/** Ex.: "27.02.2027" */
export function formatDottedDate(date: Date) {
  return formatShortDate(date).replaceAll('/', '.')
}

/** Ex.: "Sábado" */
export function formatWeekday(date: Date) {
  const weekday = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    timeZone: EVENT.timeZone,
  }).format(date)

  return weekday.charAt(0).toUpperCase() + weekday.slice(1)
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
