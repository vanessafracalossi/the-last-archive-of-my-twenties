import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Attendance } from './sections/Attendance'
import { Collection } from './sections/Collection'
import { Gallery } from './sections/Gallery'
import { Home } from './sections/Home'
import { Rooms } from './sections/Rooms'
import { Service } from './sections/Service'

function App() {
  return (
    <div className="paper-grain min-h-screen overflow-x-clip">
      <Header />
      <main>
        <Home />
        <Rooms />
        <Service />
        <Attendance />
        <Gallery />
        <Collection />
      </main>
      <Footer />
    </div>
  )
}

export default App
