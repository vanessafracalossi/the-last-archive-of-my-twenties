import { useState } from 'react'

type Preview = {
  file: File
  url: string
}

type FileInputProps = {
  name: string
  accept?: string
  onChange?: (files: File[]) => void
}

export function FileInput({ name, accept, onChange }: FileInputProps) {
  const [previews, setPreviews] = useState<Preview[]>([])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])

    previews.forEach((preview) => URL.revokeObjectURL(preview.url))

    setPreviews(
      files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    )
    onChange?.(files)
  }

  function removeFile(urlToRemove: string) {
    URL.revokeObjectURL(urlToRemove)
    const remaining = previews.filter((preview) => preview.url !== urlToRemove)
    setPreviews(remaining)
    onChange?.(remaining.map((preview) => preview.file))
  }

  return (
    <div className="flex flex-col gap-4">
      <label
        className="
          flex cursor-pointer flex-col items-center gap-2 border border-dashed px-6 py-10 text-center
          hover:border-primary hover:bg-primary/5
          has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background
        "
      >
        <input
          type="file"
          name={name}
          accept={accept}
          multiple
          onChange={handleChange}
          className="sr-only"
        />
        <span className="tracking-widest text-primary uppercase">
          {previews.length > 0 ? 'Trocar imagens' : 'Anexar ao acervo'}
        </span>
        <span className="font-inter text-sm text-muted-foreground">
          {previews.length > 0
            ? `${previews.length} ${previews.length === 1 ? 'imagem escolhida' : 'imagens escolhidas'}`
            : 'Clique para escolher uma ou mais imagens'}
        </span>
      </label>

      {previews.length > 0 && (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {previews.map((preview) => (
            <li key={preview.url} className="relative">
              <img
                src={preview.url}
                alt={preview.file.name}
                className="aspect-square w-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeFile(preview.url)}
                aria-label={`Remover ${preview.file.name}`}
                className="absolute top-1 right-1 bg-foreground/70 px-2 text-background"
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