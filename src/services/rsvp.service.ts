import type { YesNo } from '../types/common'

const RSVP_URL = import.meta.env.VITE_RSVP_URL

type RsvpData = {
  nome: string
  presenca: YesNo
  crianca: YesNo | ''
}

type RsvpResponse = {
  success: boolean
  message?: string
}

export async function sendRsvp(
  data: RsvpData,
): Promise<RsvpResponse> {
  if (!RSVP_URL) {
    throw new Error('URL do RSVP não configurada.')
  }

  const response = await fetch(RSVP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=UTF-8',
    },
    body: JSON.stringify(data),
  })

  const result: RsvpResponse = await response.json()

  if (!response.ok || result.success !== true) {
    throw new Error(
      result.message || 'Não foi possível registrar a resposta.',
    )
  }

  return result
}