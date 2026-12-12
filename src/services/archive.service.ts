const ARCHIVE_URL = import.meta.env.VITE_ARCHIVE_URL

export type DonationImage = {
  file: File
  title: string
}

type Donation = {
  donor: string
  images: DonationImage[]
}

type DonationResponse = {
  success: boolean
  count?: number
  message?: string
}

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

export async function sendDonation({
  donor,
  images,
}: Donation): Promise<DonationResponse> {
  if (!ARCHIVE_URL) {
    throw new Error('URL do acervo não configurada.')
  }

  const encodedImages = await Promise.all(
    images.map(async ({ file, title }) => ({
      name: file.name,
      title: title.trim(),
      type: file.type,
      base64: await toBase64(file),
    })),
  )

  const response = await fetch(ARCHIVE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=UTF-8',
    },
    body: JSON.stringify({
      donor,
      images: encodedImages,
    }),
  })

  const result: DonationResponse = await response.json()

  if (!response.ok || result.success !== true) {
    throw new Error(
      result.message || 'Não foi possível registrar a doação.',
    )
  }

  return result
}