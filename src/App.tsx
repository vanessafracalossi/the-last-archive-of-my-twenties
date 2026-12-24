import divider from './assets/divisao.webp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Attendance } from './sections/Attendance'
import { Collection } from './sections/Collection'
import { Home } from './sections/Home'
import { Rooms } from './sections/Rooms'
import { Service } from './sections/Service'

function App() {
  return (
    <div className="paper-grain min-h-screen">
      <Header />
      <main>
        <Home />
        <Rooms />
        <Service />
        <Attendance />
        <img src={divider} alt="" className="mx-auto block py-4" />
        <Collection />
      </main>
      <Footer />
    </div>
  )
}

export default App
