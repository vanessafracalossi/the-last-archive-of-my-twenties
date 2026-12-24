import { describe, expect, it } from 'vitest'
import { formatDottedDate, formatHour, formatWeekday } from './formatDate'

// 27/02/2027 às 17h no horário de Brasília, independente do fuso da máquina.
const date = new Date('2027-02-27T17:00:00-03:00')

describe('formatDate', () => {
  it('formata a data com pontos', () => {
    expect(formatDottedDate(date)).toBe('27.02.2027')
  })

  it('formata o dia da semana com inicial maiúscula', () => {
    expect(formatWeekday(date)).toBe('Sábado')
  })

  it('formata a hora', () => {
    expect(formatHour(date)).toBe('17h')
  })
})
