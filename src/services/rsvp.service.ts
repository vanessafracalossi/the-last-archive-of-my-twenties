import type { Rsvp } from '../types/rsvp'
import { postJson } from './http'

export async function sendRsvp({ name, attendance }: Rsvp): Promise<void> {
  await postJson(
    import.meta.env.VITE_RSVP_URL,
    { nome: name.trim(), presenca: attendance },
    'Não foi possível registrar a resposta.',
  )
}
