import type { Donation } from '../types/donation'
import { postJson } from './http'

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('Não foi possível ler a imagem.'))
        return
      }

      resolve(reader.result.split(',')[1])
    }

    reader.onerror = () => reject(reader.error)

    reader.readAsDataURL(file)
  })
}

export async function sendDonation({ donor, images }: Donation): Promise<void> {
  const encodedImages = await Promise.all(
    images.map(async ({ file, title }) => ({
      name: file.name,
      title: title.trim(),
      type: file.type,
      base64: await toBase64(file),
    })),
  )

  await postJson(
    import.meta.env.VITE_ARCHIVE_URL,
    { donor: donor.trim(), images: encodedImages },
    'Não foi possível registrar a doação.',
  )
}
