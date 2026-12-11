import { useState } from 'react'
import { FileInput } from './FileInput'

export function DonationForm() {
  const [name, setName] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [images, setImages] = useState<File[]>([])

  const validForm = name.trim() !== '' && images.length > 0

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
  }

  return (
    <form
      className="flex flex-col gap-6 border bg-card p-5 sm:p-8 sm:gap-8"
      onSubmit={handleSubmit}
    >
      <span className="uppercase text-muted-foreground">
        Formulário de doação ao acervo
      </span>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="uppercase tracking-widest font-medium">
          Doador
        </label>
        <input
          id="name"
          type="text"
          placeholder="Seu nome"
          className="w-full border-b py-3 focus:outline-none focus:border-primary text-lg font-inter"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="subtitle"
          className="uppercase tracking-widest font-medium"
        >
          Nome da obra (opcional)
        </label>
        <input
          id="subtitle"
          type="text"
          placeholder="Nome da obra"
          className="w-full border-b py-3 focus:outline-none focus:border-primary text-lg font-inter"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
        />
      </div>
      <FileInput
        name="images"
        accept="image/*"
        onChange={setImages}
      />
      <button
        type="submit"
        className="min-h-12 bg-primary p-4 text-sm uppercase tracking-widest text-primary-foreground disabled:cursor-not-allowed disabled:bg-primary/60"
        disabled={!validForm}
      >
        Enviar para o acervo
      </button>
    </form>
  )
}
