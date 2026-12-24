type ApiResponse = {
  success: boolean
  message?: string
}

/**
 * Envia um corpo JSON para um Web App do Google Apps Script.
 *
 * O Content-Type é `text/plain` de propósito: com `application/json` o
 * navegador faria um preflight CORS (OPTIONS), que o Apps Script não responde.
 * O corpo continua sendo JSON e é lido com `JSON.parse` no script.
 */
export async function postJson(
  url: string | undefined,
  body: unknown,
  fallbackMessage: string,
): Promise<void> {
  if (!url) {
    throw new Error('URL do serviço não configurada.')
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=UTF-8',
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    throw new Error(`${fallbackMessage} (HTTP ${response.status})`)
  }

  let result: ApiResponse

  try {
    result = await response.json()
  } catch {
    throw new Error(`${fallbackMessage} (resposta inválida)`)
  }

  if (result.success !== true) {
    throw new Error(result.message || fallbackMessage)
  }
}
