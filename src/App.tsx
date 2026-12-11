import { Attendance } from './pages/Attendance'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { Rooms } from './pages/Rooms'
import { Service } from './pages/Service'
import { Collection } from './pages/Collection'
import divisao from './assets/divisao.png'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen paper-grain">
      <Header />
      <main>
        <Home />
        <Rooms />
        <Service />
        <Attendance />
        <div className="flex flex-col">
          <img src={divisao} className="py-4 self-center" />
        </div>
        <Collection />
      </main>
      <Footer/>
    </div>
  )
}

export default App
