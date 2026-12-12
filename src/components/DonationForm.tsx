import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { FileInput } from './FileInput'
import { sendDonation } from '../services/archive.service'
import type { DonationImage } from '../services/archive.service'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const MAX_TEXT_LENGTH = 150

type Feedback = {
  type: 'success' | 'error'
  message: string
}

export function DonationForm() {
  const [donor, setDonor] = useState('')
  const [images, setImages] = useState<DonationImage[]>([])
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const validForm =
    donor.trim() !== '' &&
    images.length > 0

  function handleImagesChange(nextImages: DonationImage[]) {
    setFeedback(null)
    setImages(nextImages)
  }

  function resetForm() {
    setDonor('')
    setImages([])
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!validForm || loading) return

    setLoading(true)
    setFeedback(null)

    try {
      await sendDonation({
        donor: donor.trim(),
        images: images.map(({ file, title }) => ({
          file,
          title: title.trim(),
        })),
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
          maxLength={MAX_TEXT_LENGTH}
          disabled={loading}
          required
        />
      </div>

      <FileInput
        name="images"
        images={images}
        maxFiles={5}
        maxFileSize={MAX_FILE_SIZE}
        maxTitleLength={MAX_TEXT_LENGTH}
        onChange={handleImagesChange}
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
              : 'border-destructive bg-destructive/5 text-destructive'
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
