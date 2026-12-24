import { useState } from 'react'
import type { ChangeEvent } from 'react'
import type { DonationImage } from '../types/donation'
import {
  ACCEPTED_IMAGE_ATTRIBUTE,
  ACCEPTED_IMAGE_LABEL,
  NO_FILE_WARNINGS,
  formatFileSize,
  selectFiles,
} from '../utils/files'
import type { FileWarnings } from '../utils/files'
import { ImageList } from './ImageList'

type FileInputProps = {
  name: string
  images: DonationImage[]
  disabled?: boolean
  maxFiles?: number
  maxFileSize?: number
  maxTitleLength?: number
  onChange: (images: DonationImage[]) => void
}

function getHeading(count: number, full: boolean) {
  if (full) return 'Limite atingido'
  if (count > 0) return 'Adicionar imagens'
  return 'Anexar ao acervo'
}

function getHint(count: number, maxFiles?: number) {
  if (count === 0) {
    return maxFiles !== undefined
      ? `Clique para escolher até ${maxFiles} imagens`
      : 'Clique para escolher uma ou mais imagens'
  }

  const total = maxFiles !== undefined ? ` de ${maxFiles}` : ''
  const noun = count === 1 ? 'imagem escolhida' : 'imagens escolhidas'

  return `${count}${total} ${noun}`
}

/**
 * Seletor de imagens com prévia e título por imagem.
 * Os avisos vivem aqui; para limpá-los num reset, o pai remonta o componente
 * trocando sua `key`.
 */
export function FileInput({
  name,
  images,
  disabled = false,
  maxFiles,
  maxFileSize,
  maxTitleLength,
  onChange,
}: FileInputProps) {
  const [warnings, setWarnings] = useState<FileWarnings>(NO_FILE_WARNINGS)

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { accepted, warnings } = selectFiles(
      Array.from(e.target.files ?? []),
      images.map(({ file }) => file),
      { maxFiles, maxFileSize },
    )

    setWarnings(warnings)

    if (accepted.length > 0) {
      onChange([...images, ...accepted.map((file) => ({ file, title: '' }))])
    }

    e.target.value = ''
  }

  function removeImage(index: number) {
    setWarnings(NO_FILE_WARNINGS)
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
          accept={ACCEPTED_IMAGE_ATTRIBUTE}
          disabled={inputDisabled}
          onChange={handleChange}
          className="sr-only"
        />

        <span className="uppercase tracking-widest text-primary">
          {getHeading(images.length, full)}
        </span>

        <span className="font-inter text-sm text-muted-foreground">
          {getHint(images.length, maxFiles)}
        </span>

        <span className="font-inter text-xs text-muted-foreground">
          Formatos aceitos: {ACCEPTED_IMAGE_LABEL}
          {maxFileSize !== undefined &&
            ` · Tamanho máximo: ${formatFileSize(maxFileSize)} por imagem`}
        </span>
      </label>

      {warnings.type && (
        <p role="alert" className="font-inter text-sm text-destructive">
          Apenas imagens {ACCEPTED_IMAGE_LABEL} são aceitas. Os outros arquivos
          foram ignorados.
        </p>
      )}

      {warnings.size && maxFileSize !== undefined && (
        <p role="alert" className="font-inter text-sm text-destructive">
          Cada imagem pode ter no máximo {formatFileSize(maxFileSize)}. As
          imagens maiores foram ignoradas.
        </p>
      )}

      {warnings.limit && maxFiles !== undefined && (
        <p role="alert" className="font-inter text-sm text-destructive">
          Você pode enviar até {maxFiles} imagens por vez. As imagens excedentes
          não foram adicionadas.
        </p>
      )}

      {images.length > 0 && (
        <ImageList
          images={images}
          maxTitleLength={maxTitleLength}
          disabled={disabled}
          onTitleChange={updateTitle}
          onRemove={removeImage}
        />
      )}
    </div>
  )
}
