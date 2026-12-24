import { useState } from 'react'
import type { SubmitEvent } from 'react'
import {
  MAX_DONATION_FILES,
  MAX_FILE_SIZE,
  MAX_TEXT_LENGTH,
} from '../constants/form'
import { useAsyncSubmit } from '../hooks/useAsyncSubmit'
import { sendDonation } from '../services/archive.service'
import type { Feedback } from '../types/common'
import type { DonationImage } from '../types/donation'
import { FileInput } from './FileInput'
import { FormFeedback } from './form/FormFeedback'
import { SubmitButton } from './form/SubmitButton'
import { TextField } from './form/TextField'

const SUCCESS_FEEDBACK: Feedback = {
  type: 'success',
  title: 'Memória catalogada',
  message: 'Sua memória agora faz parte do acervo. Obrigada pela contribuição!',
}

const ERROR_FEEDBACK: Feedback = {
  type: 'error',
  title: 'Envio não confirmado',
  message: 'Não foi possível confirmar sua doação. Tente novamente mais tarde.',
}

export function DonationForm() {
  const [donor, setDonor] = useState('')
  const [images, setImages] = useState<DonationImage[]>([])
  // Trocar a key remonta o FileInput e limpa seus avisos após o envio.
  const [fileInputKey, setFileInputKey] = useState(0)
  const { loading, feedback, submit, clearFeedback } = useAsyncSubmit()

  const validForm = donor.trim() !== '' && images.length > 0

  function handleImagesChange(nextImages: DonationImage[]) {
    clearFeedback()
    setImages(nextImages)
  }

  function resetForm() {
    setDonor('')
    setImages([])
    setFileInputKey((key) => key + 1)
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!validForm) return

    submit(async () => {
      await sendDonation({ donor, images })
      resetForm()
      return SUCCESS_FEEDBACK
    }, ERROR_FEEDBACK)
  }

  return (
    <form
      className="flex flex-col gap-6 border bg-card p-5 sm:gap-8 sm:p-8"
      onSubmit={handleSubmit}
      aria-busy={loading}
    >
      <span className="uppercase text-muted-foreground">
        Formulário de doação ao acervo
      </span>

      <TextField
        label="Doador"
        placeholder="Seu nome"
        value={donor}
        onChange={setDonor}
        disabled={loading}
        required
      />

      <FileInput
        key={fileInputKey}
        name="images"
        images={images}
        maxFiles={MAX_DONATION_FILES}
        maxFileSize={MAX_FILE_SIZE}
        maxTitleLength={MAX_TEXT_LENGTH}
        onChange={handleImagesChange}
        disabled={loading}
      />

      <SubmitButton
        loading={loading}
        loadingText="Catalogando memórias..."
        disabled={!validForm}
      >
        Enviar para o acervo
      </SubmitButton>

      {feedback && <FormFeedback feedback={feedback} />}
    </form>
  )
}
