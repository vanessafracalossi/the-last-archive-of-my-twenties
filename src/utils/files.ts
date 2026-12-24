import { ACCEPTED_IMAGE_FORMATS } from '../constants/form'

export type FileRules = {
  maxFiles?: number
  maxFileSize?: number
}

export type FileWarnings = {
  type: boolean
  size: boolean
  limit: boolean
}

export const NO_FILE_WARNINGS: FileWarnings = {
  type: false,
  size: false,
  limit: false,
}

export const ACCEPTED_IMAGE_ATTRIBUTE = [
  ...new Set(
    ACCEPTED_IMAGE_FORMATS.flatMap(({ extension, type }) => [extension, type]),
  ),
].join(',')

/** Ex.: "JPG, JPEG, PNG e WEBP" */
export const ACCEPTED_IMAGE_LABEL = new Intl.ListFormat('pt-BR', {
  type: 'conjunction',
}).format(
  ACCEPTED_IMAGE_FORMATS.map(({ extension }) =>
    extension.slice(1).toUpperCase(),
  ),
)

export function isAcceptedImage(file: File) {
  const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()

  return ACCEPTED_IMAGE_FORMATS.some(
    (format) => format.extension === extension && format.type === file.type,
  )
}

/** Identifica um arquivo sem ler seu conteúdo. */
export function fileKey(file: File) {
  return `${file.name}-${file.size}-${file.lastModified}`
}

export function formatFileSize(bytes: number) {
  const megabytes = bytes / (1024 * 1024)

  return `${Number.isInteger(megabytes) ? megabytes : megabytes.toFixed(1)}MB`
}

/**
 * Filtra os arquivos escolhidos: descarta formatos não aceitos, arquivos
 * grandes demais, duplicados dos já escolhidos e os que passam do limite.
 */
export function selectFiles(
  selected: File[],
  existing: File[],
  { maxFiles, maxFileSize }: FileRules,
): { accepted: File[]; warnings: FileWarnings } {
  const validType = selected.filter(isAcceptedImage)
  const validSize =
    maxFileSize === undefined
      ? validType
      : validType.filter((file) => file.size <= maxFileSize)

  const existingKeys = new Set(existing.map(fileKey))
  const unique = validSize.filter((file) => !existingKeys.has(fileKey(file)))

  const available =
    maxFiles === undefined
      ? unique.length
      : Math.max(maxFiles - existing.length, 0)

  return {
    accepted: unique.slice(0, available),
    warnings: {
      type: validType.length < selected.length,
      size: validSize.length < validType.length,
      limit: unique.length > available,
    },
  }
}
