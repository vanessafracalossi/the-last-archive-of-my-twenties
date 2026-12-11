import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { FileInput } from './FileInput'
import { sendDonation } from '../services/archive.service'

type Feedback = {
  type: 'success' | 'error'
  message: string
}

export function DonationForm() {
  const [donor, setDonor] = useState('')
  const [title, setTitle] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const validForm =
    donor.trim() !== '' &&
    files.length > 0

  function handleFilesChange(selectedFiles: File[]) {
    setFeedback(null)
    setFiles(selectedFiles)
  }

  function resetForm() {
    setDonor('')
    setTitle('')
    setFiles([])
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!validForm || loading) return

    setLoading(true)
    setFeedback(null)

    try {
      await sendDonation({
        donor: donor.trim(),
        title: title.trim(),
        files,
      })

      resetForm()

      setFeedback({
        type: 'success',
        message:
          'Sua memória agora faz parte do acervo. Obrigada pela contribuição!',
      })
    } catch (error) {
      console.error(error)

      setFeedback({
        type: 'error',
        message:
          'Não foi possível confirmar sua doação. Tente novamente mais tarde.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      id="archive-form"
      className="flex flex-col gap-6 border bg-card p-5 sm:p-8 sm:gap-8"
      onSubmit={handleSubmit}
      aria-busy={loading}
    >
      <span className="uppercase text-muted-foreground">
        Formulário de doação ao acervo
      </span>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="donor"
          className="uppercase tracking-widest font-medium"
        >
          Doador
        </label>

        <input
          id="donor"
          type="text"
          placeholder="Seu nome"
          className="w-full border-b py-3 focus:outline-none focus:border-primary text-lg font-inter disabled:opacity-60"
          value={donor}
          onChange={(e) => setDonor(e.target.value)}
          disabled={loading}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="artwork-title"
          className="uppercase tracking-widest font-medium"
        >
          Nome da obra (opcional)
        </label>

        <input
          id="artwork-title"
          type="text"
          placeholder="Nome da obra"
          className="w-full border-b py-3 focus:outline-none focus:border-primary text-lg font-inter disabled:opacity-60"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
        />
      </div>

      <FileInput
        name="images"
        files={files}
        maxFiles={5}
        onChange={handleFilesChange}
        disabled={loading}
      />

      <button
        id="archive-submit"
        type="submit"
        className="min-h-12 bg-primary p-4 text-sm uppercase tracking-widest text-primary-foreground disabled:cursor-not-allowed disabled:bg-primary/60 flex items-center justify-center gap-3"
        disabled={!validForm || loading}
      >
        {loading && (
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
        )}

        {loading
          ? 'Catalogando memórias...'
          : 'Enviar para o acervo'}
      </button>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`flex flex-col gap-2 border-l-2 p-4 ${
            feedback.type === 'success'
              ? 'border-primary bg-primary/5 text-primary'
              : 'border-red-700 bg-red-700/5 text-red-700'
          }`}
        >
          <span className="uppercase tracking-widest font-medium text-sm">
            {feedback.type === 'success'
              ? 'Memória catalogada'
              : 'Envio não confirmado'}
          </span>

          <p className="font-inter text-sm">
            {feedback.message}
          </p>
        </div>
      )}
    </form>
  )
}