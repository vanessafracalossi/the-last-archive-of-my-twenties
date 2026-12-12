import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import type { DonationImage } from '../services/archive.service'

const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp']
const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
]

function isAcceptedFile(file: File) {
  const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()

  return (
    ACCEPTED_EXTENSIONS.includes(extension) &&
    ACCEPTED_TYPES.includes(file.type)
  )
}

function isSameFile(a: File, b: File) {
  return (
    a.name === b.name && a.size === b.size && a.lastModified === b.lastModified
  )
}

function ImagePreview({ file }: { file: File }) {
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const url = URL.createObjectURL(file)

    if (imgRef.current) {
      imgRef.current.src = url
    }

    return () => {
      URL.revokeObjectURL(url)
    }
  }, [file])

  return (
    <img
      ref={imgRef}
      alt={file.name}
      className="size-20 shrink-0 bg-muted object-cover"
    />
  )
}

function formatFileSize(bytes: number) {
  const megabytes = bytes / (1024 * 1024)

  return `${Number.isInteger(megabytes) ? megabytes : megabytes.toFixed(1)}MB`
}

type FileInputProps = {
  name: string
  images: DonationImage[]
  disabled?: boolean
  maxFiles?: number
  maxFileSize?: number
  maxTitleLength?: number
  onChange: (images: DonationImage[]) => void
}

export function FileInput({
  name,
  images,
  disabled = false,
  maxFiles,
  maxFileSize,
  maxTitleLength,
  onChange,
}: FileInputProps) {
  const [limitWarning, setLimitWarning] = useState(false)
  const [typeWarning, setTypeWarning] = useState(false)
  const [sizeWarning, setSizeWarning] = useState(false)

  const [prevCount, setPrevCount] = useState(images.length)

  if (images.length !== prevCount) {
    setPrevCount(images.length)

    if (images.length === 0) {
      setLimitWarning(false)
      setTypeWarning(false)
      setSizeWarning(false)
    }
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const allSelected = Array.from(e.target.files ?? [])
    const acceptedTypeFiles = allSelected.filter(isAcceptedFile)
    const selectedFiles =
      maxFileSize !== undefined
        ? acceptedTypeFiles.filter((file) => file.size <= maxFileSize)
        : acceptedTypeFiles

    setTypeWarning(acceptedTypeFiles.length < allSelected.length)
    setSizeWarning(selectedFiles.length < acceptedTypeFiles.length)

    const newImages = selectedFiles
      .filter((selected) => !images.some(({ file }) => isSameFile(file, selected)))
      .map((file) => ({ file, title: '' }))

    if (newImages.length > 0) {
      const combined = [...images, ...newImages]
      const exceeded = maxFiles !== undefined && combined.length > maxFiles

      setLimitWarning(exceeded)
      onChange(exceeded ? combined.slice(0, maxFiles) : combined)
    }

    e.target.value = ''
  }

  function removeImage(index: number) {
    setLimitWarning(false)
    setTypeWarning(false)
    setSizeWarning(false)
    onChange(images.filter((_, i) => i !== index))
  }

  function updateTitle(index: number, title: string) {
    onChange(
      images.map((image, i) => (i === index ? { ...image, title } : image)),
    )
  }

  const full = maxFiles !== undefined && images.length >= maxFiles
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
            : images.length > 0
              ? 'Adicionar imagens'
              : 'Anexar ao acervo'}
        </span>

        <span className="font-inter text-sm text-muted-foreground">
          {images.length > 0
            ? `${images.length}${maxFiles !== undefined ? ` de ${maxFiles}` : ''} ${
                images.length === 1
                  ? 'imagem escolhida'
                  : 'imagens escolhidas'
              }`
            : maxFiles !== undefined
              ? `Clique para escolher até ${maxFiles} imagens`
              : 'Clique para escolher uma ou mais imagens'}
        </span>

        <span className="font-inter text-xs text-muted-foreground">
          Formatos aceitos: JPG, JPEG, PNG e WEBP
          {maxFileSize !== undefined &&
            ` · Tamanho máximo: ${formatFileSize(maxFileSize)} por imagem`}
        </span>
      </label>

      {typeWarning && (
        <p role="alert" className="font-inter text-sm text-destructive">
          Apenas imagens JPG, JPEG, PNG e WEBP são aceitas. Os outros
          arquivos foram ignorados.
        </p>
      )}

      {sizeWarning && maxFileSize !== undefined && (
        <p role="alert" className="font-inter text-sm text-destructive">
          Cada imagem pode ter no máximo {formatFileSize(maxFileSize)}. As
          imagens maiores foram ignoradas.
        </p>
      )}

      {limitWarning && maxFiles !== undefined && (
        <p role="alert" className="font-inter text-sm text-destructive">
          Você pode enviar até {maxFiles} imagens por vez. As imagens
          excedentes não foram adicionadas.
        </p>
      )}

      {images.length > 0 && (
        <ul className="flex flex-col gap-3">
          {images.map((image, index) => (
            <li
              key={`${image.file.name}-${image.file.size}-${image.file.lastModified}`}
              className="flex items-center gap-3"
            >
              <ImagePreview file={image.file} />

              <input
                type="text"
                placeholder="Nome da obra (opcional)"
                aria-label={`Nome da obra para ${image.file.name}`}
                value={image.title}
                onChange={(e) => updateTitle(index, e.target.value)}
                maxLength={maxTitleLength}
                disabled={disabled}
                className="min-w-0 flex-1 border-b py-2 font-inter focus:border-primary focus:outline-none disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => removeImage(index)}
                disabled={disabled}
                aria-label={`Remover ${image.file.name}`}
                className="shrink-0 p-2 text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                >
                  <path d="M3 6h18" />
                  <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
