import { afterEach, describe, expect, it, vi } from 'vitest'
import { postJson } from './http'

function mockFetch(response: Partial<Response>) {
  const fetchMock = vi
    .fn()
    .mockResolvedValue({ ok: true, status: 200, ...response })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('postJson', () => {
  it('envia JSON como text/plain para evitar preflight CORS', async () => {
    const fetchMock = mockFetch({ json: async () => ({ success: true }) })

    await postJson('https://example.test', { a: 1 }, 'falhou')

    expect(fetchMock).toHaveBeenCalledWith('https://example.test', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: '{"a":1}',
    })
  })

  it('falha sem URL configurada', async () => {
    await expect(postJson(undefined, {}, 'falhou')).rejects.toThrow(
      'URL do serviço não configurada.',
    )
  })

  it('falha com status HTTP de erro antes de ler o corpo', async () => {
    const json = vi.fn()
    mockFetch({ ok: false, status: 500, json })

    await expect(
      postJson('https://example.test', {}, 'falhou'),
    ).rejects.toThrow('falhou (HTTP 500)')
    expect(json).not.toHaveBeenCalled()
  })

  it('falha com resposta que não é JSON', async () => {
    mockFetch({
      json: async () => {
        throw new SyntaxError('Unexpected token <')
      },
    })

    await expect(
      postJson('https://example.test', {}, 'falhou'),
    ).rejects.toThrow('falhou (resposta inválida)')
  })

  it('usa a mensagem do servidor quando success é false', async () => {
    mockFetch({
      json: async () => ({ success: false, message: 'Planilha cheia' }),
    })

    await expect(
      postJson('https://example.test', {}, 'falhou'),
    ).rejects.toThrow('Planilha cheia')
  })
})
