import type { Rsvp } from '../types/rsvp'
import { postJson } from './http'

export async function sendRsvp({
  name,
  attendance,
  children,
}: Rsvp): Promise<void> {
  await postJson(
    import.meta.env.VITE_RSVP_URL,
    {
      nome: name.trim(),
      presenca: attendance,
      crianca: attendance === 'sim' ? children : '',
    },
    'Não foi possível registrar a resposta.',
  )
}
