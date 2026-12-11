import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'

const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.svg', '.webp']
const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/svg+xml',
  'image/webp',
]

function isAcceptedFile(file: File) {
  const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()

  return (
    ACCEPTED_EXTENSIONS.includes(extension) &&
    ACCEPTED_TYPES.includes(file.type)
  )
}

type Preview = {
  file: File
  url: string
}

type FileInputProps = {
  name: string
  files: File[]
  disabled?: boolean
  maxFiles?: number
  onChange: (files: File[]) => void
}

export function FileInput({
  name,
  files,
  disabled = false,
  maxFiles,
  onChange,
}: FileInputProps) {
  const [previews, setPreviews] = useState<Preview[]>([])
  const [limitWarning, setLimitWarning] = useState(false)
  const [typeWarning, setTypeWarning] = useState(false)

  useEffect(() => {
    const nextPreviews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }))

    setPreviews(nextPreviews)

    if (files.length === 0) {
      setLimitWarning(false)
      setTypeWarning(false)
    }

    return () => {
      nextPreviews.forEach(({ url }) => {
        URL.revokeObjectURL(url)
      })
    }
  }, [files])

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const allSelected = Array.from(e.target.files ?? [])
    const selectedFiles = allSelected.filter(isAcceptedFile)

    setTypeWarning(selectedFiles.length < allSelected.length)

    const newFiles = selectedFiles.filter(
      (selected) =>
        !files.some(
          (file) =>
            file.name === selected.name &&
            file.size === selected.size &&
            file.lastModified === selected.lastModified,
        ),
    )

    if (newFiles.length > 0) {
      const combined = [...files, ...newFiles]
      const exceeded = maxFiles !== undefined && combined.length > maxFiles

      setLimitWarning(exceeded)
      onChange(exceeded ? combined.slice(0, maxFiles) : combined)
    }

    e.target.value = ''
  }

  function removeFile(index: number) {
    setLimitWarning(false)
    setTypeWarning(false)
    onChange(files.filter((_, i) => i !== index))
  }

  const full = maxFiles !== undefined && files.length >= maxFiles
  const inputDisabled = disabled || full

  return (
    <div className="flex flex-col gap-4">
      <label
        className={`
          flex flex-col items-center gap-2 border border-dashed px-6 py-10 text-center
          has-focus-visible:ring-2 has-focus-visible:ring-primary
          has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background
          ${
            inputDisabled
              ? 'cursor-not-allowed opacity-60'
              : 'cursor-pointer hover:border-primary hover:bg-primary/5'
          }
        `}
      >
        <input
          type="file"
          name={name}
          multiple
          accept={[...ACCEPTED_EXTENSIONS, ...ACCEPTED_TYPES].join(',')}
          disabled={inputDisabled}
          onChange={handleChange}
          className="sr-only"
        />

        <span className="tracking-widest text-primary uppercase">
          {full
            ? 'Limite atingido'
            : files.length > 0
              ? 'Adicionar imagens'
              : 'Anexar ao acervo'}
        </span>

        <span className="font-inter text-sm text-muted-foreground">
          {files.length > 0
            ? `${files.length}${maxFiles !== undefined ? ` de ${maxFiles}` : ''} ${
                files.length === 1
                  ? 'imagem escolhida'
                  : 'imagens escolhidas'
              }`
            : maxFiles !== undefined
              ? `Clique para escolher até ${maxFiles} imagens`
              : 'Clique para escolher uma ou mais imagens'}
        </span>

        <span className="font-inter text-xs text-muted-foreground">
          Formatos aceitos: JPG, JPEG, PNG, SVG e WEBP
        </span>
      </label>

      {typeWarning && (
        <p role="alert" className="font-inter text-sm text-red-700">
          Apenas imagens JPG, JPEG, PNG, SVG ou WEBP são aceitas. Os outros
          arquivos foram ignorados.
        </p>
      )}

      {limitWarning && maxFiles !== undefined && (
        <p role="alert" className="font-inter text-sm text-red-700">
          Você pode enviar até {maxFiles} imagens por vez. As imagens
          excedentes não foram adicionadas.
        </p>
      )}

      {previews.length > 0 && (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {previews.map((preview, index) => (
            <li key={preview.url} className="relative">
              <img
                src={preview.url}
                alt={preview.file.name}
                className="aspect-square w-full object-cover"
              />

              <button
                type="button"
                onClick={() => removeFile(index)}
                disabled={disabled}
                aria-label={`Remover ${preview.file.name}`}
                className="absolute top-1 right-1 bg-foreground/70 px-2 text-background disabled:cursor-not-allowed disabled:opacity-50"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}