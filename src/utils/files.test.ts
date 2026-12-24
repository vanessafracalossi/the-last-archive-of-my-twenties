import { describe, expect, it } from 'vitest'
import {
  ACCEPTED_IMAGE_LABEL,
  fileKey,
  formatFileSize,
  isAcceptedImage,
  selectFiles,
} from './files'

const MB = 1024 * 1024

function makeFile(name: string, type: string, size = 10, lastModified = 1) {
  return new File([new Uint8Array(size)], name, { type, lastModified })
}

describe('isAcceptedImage', () => {
  it('aceita extensão e MIME compatíveis', () => {
    expect(isAcceptedImage(makeFile('a.JPG', 'image/jpeg'))).toBe(true)
    expect(isAcceptedImage(makeFile('a.webp', 'image/webp'))).toBe(true)
  })

  it('recusa formato fora da lista ou MIME divergente', () => {
    expect(isAcceptedImage(makeFile('a.svg', 'image/svg+xml'))).toBe(false)
    expect(isAcceptedImage(makeFile('a.png', 'image/jpeg'))).toBe(false)
    expect(isAcceptedImage(makeFile('a.pdf', 'application/pdf'))).toBe(false)
  })
})

describe('formatFileSize', () => {
  it('formata em MB', () => {
    expect(formatFileSize(5 * MB)).toBe('5MB')
    expect(formatFileSize(1.5 * MB)).toBe('1.5MB')
  })
})

describe('ACCEPTED_IMAGE_LABEL', () => {
  it('lista os formatos em português', () => {
    expect(ACCEPTED_IMAGE_LABEL).toBe('JPG, JPEG, PNG e WEBP')
  })
})

describe('selectFiles', () => {
  it('aceita arquivos válidos sem avisos', () => {
    const files = [
      makeFile('a.png', 'image/png'),
      makeFile('b.jpg', 'image/jpeg'),
    ]
    const result = selectFiles(files, [], {})

    expect(result.accepted).toEqual(files)
    expect(result.warnings).toEqual({ type: false, size: false, limit: false })
  })

  it('descarta formato inválido e avisa', () => {
    const result = selectFiles(
      [makeFile('a.png', 'image/png'), makeFile('b.gif', 'image/gif')],
      [],
      {},
    )

    expect(result.accepted.map((f) => f.name)).toEqual(['a.png'])
    expect(result.warnings.type).toBe(true)
  })

  it('descarta arquivos acima do tamanho máximo e avisa', () => {
    const result = selectFiles(
      [
        makeFile('small.png', 'image/png', 10),
        makeFile('big.png', 'image/png', 100),
      ],
      [],
      { maxFileSize: 50 },
    )

    expect(result.accepted.map((f) => f.name)).toEqual(['small.png'])
    expect(result.warnings.size).toBe(true)
  })

  it('ignora arquivos já escolhidos sem avisar', () => {
    const existing = makeFile('a.png', 'image/png')
    const duplicate = makeFile('a.png', 'image/png')
    const result = selectFiles([duplicate], [existing], {})

    expect(fileKey(duplicate)).toBe(fileKey(existing))
    expect(result.accepted).toEqual([])
    expect(result.warnings).toEqual({ type: false, size: false, limit: false })
  })

  it('corta no limite de arquivos e avisa', () => {
    const existing = [makeFile('a.png', 'image/png', 1)]
    const selected = [
      makeFile('b.png', 'image/png', 2),
      makeFile('c.png', 'image/png', 3),
    ]
    const result = selectFiles(selected, existing, { maxFiles: 2 })

    expect(result.accepted.map((f) => f.name)).toEqual(['b.png'])
    expect(result.warnings.limit).toBe(true)
  })
})
