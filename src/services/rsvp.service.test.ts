import { afterEach, describe, expect, it, vi } from 'vitest'
import { sendRsvp } from './rsvp.service'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('sendRsvp', () => {
  it('converte os campos para o formato da API', async () => {
    vi.stubEnv('VITE_RSVP_URL', 'https://example.test/rsvp')
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    })
    vi.stubGlobal('fetch', fetchMock)

    await sendRsvp({ name: '  Ana  ', attendance: 'sim' })

    expect(fetchMock.mock.calls[0][0]).toBe('https://example.test/rsvp')
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      nome: 'Ana',
      presenca: 'sim',
    })
  })
})
