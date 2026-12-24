export type DonationImage = {
  file: File
  title: string
}

export type Donation = {
  donor: string
  images: DonationImage[]
}
