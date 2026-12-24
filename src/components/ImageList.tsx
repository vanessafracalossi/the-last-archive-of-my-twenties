import { useEffect, useRef } from 'react'
import type { DonationImage } from '../types/donation'
import { fileKey } from '../utils/files'
import { TrashIcon } from './icons/TrashIcon'

function ImagePreview({ file }: { file: File }) {
  const imgRef = useRef<HTMLImageElement>(null)

  // O object URL é criado e revogado no efeito para não vazar memória;
  // o src é aplicado via ref para evitar um render extra.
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

type ImageListProps = {
  images: DonationImage[]
  maxTitleLength?: number
  disabled?: boolean
  onTitleChange: (index: number, title: string) => void
  onRemove: (index: number) => void
}

export function ImageList({
  images,
  maxTitleLength,
  disabled = false,
  onTitleChange,
  onRemove,
}: ImageListProps) {
  return (
    <ul className="flex flex-col gap-3">
      {images.map((image, index) => (
        <li key={fileKey(image.file)} className="flex items-center gap-3">
          <ImagePreview file={image.file} />

          <input
            type="text"
            placeholder="Nome da obra (opcional)"
            aria-label={`Nome da obra para ${image.file.name}`}
            value={image.title}
            onChange={(e) => onTitleChange(index, e.target.value)}
            maxLength={maxTitleLength}
            disabled={disabled}
            className="min-w-0 flex-1 border-b py-2 font-inter focus:border-primary focus:outline-none disabled:opacity-60"
          />

          <button
            type="button"
            onClick={() => onRemove(index)}
            disabled={disabled}
            aria-label={`Remover ${image.file.name}`}
            className="shrink-0 p-2 text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <TrashIcon />
          </button>
        </li>
      ))}
    </ul>
  )
}
