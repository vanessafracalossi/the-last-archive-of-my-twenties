import { useState } from 'react'
import type { Feedback } from '../types/common'

/**
 * Controla o estado de envio de um formulário: `loading` enquanto a ação
 * roda, e o feedback de sucesso (retornado pela ação) ou de erro.
 */
export function useAsyncSubmit() {
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  async function submit(
    action: () => Promise<Feedback>,
    errorFeedback: Feedback,
  ) {
    if (loading) return

    setLoading(true)
    setFeedback(null)

    try {
      setFeedback(await action())
    } catch (error) {
      console.error(error)
      setFeedback(errorFeedback)
    } finally {
      setLoading(false)
    }
  }

  function clearFeedback() {
    setFeedback(null)
  }

  return { loading, feedback, submit, clearFeedback }
}
