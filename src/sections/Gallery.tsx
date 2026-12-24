import { Container } from '../components/Container'
import { DriftGroup } from '../components/DriftGroup'
import { PhotoTile } from '../components/PhotoTile'
import { GALLERY_PHOTOS, HOME_PHOTOS } from '../constants/photos'
import { driftFor, enterDelayFor } from '../utils/motion'

export function Gallery() {
  return (
    <DriftGroup enter="view" rest="center" strength={0.6}>
      <Container className="grid grid-cols-3 gap-2 py-12 sm:gap-3 md:py-16 lg:grid-cols-5 lg:[&>:first-child]:col-start-2">
        {GALLERY_PHOTOS.map((photo, index) => (
          <PhotoTile
            key={index}
            photo={photo}
            index={HOME_PHOTOS.length + index}
            enterDelay={enterDelayFor(index)}
            drift={driftFor(index)}
          />
        ))}
      </Container>
    </DriftGroup>
  )
}
