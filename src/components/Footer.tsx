import { Container } from './Container'

export function Footer() {
  return (
    <Container as="footer" className="h-fit pb-6">
      <hr />
      <div className="flex flex-col py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <span>Record of Vanessa: 30</span>
        <span className="mt-1 sm:mt-0">
          From the colors of time, life, memories, etc.
        </span>
      </div>
    </Container>
  )
}
