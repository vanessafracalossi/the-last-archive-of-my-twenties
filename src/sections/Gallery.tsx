import { Container } from '../components/Container'
import { PhotoTile } from '../components/PhotoTile'
import { GALLERY_PHOTOS, HOME_PHOTOS } from '../constants/photos'

export function Gallery() {
  return (
    <Container className="grid grid-cols-3 gap-2 py-12 sm:gap-3 md:py-16 lg:grid-cols-5 lg:[&>:first-child]:col-start-2">
      {GALLERY_PHOTOS.map((photo, index) => (
        <PhotoTile
          key={index}
          photo={photo}
          index={HOME_PHOTOS.length + index}
        />
      ))}
    </Container>
  )
}
