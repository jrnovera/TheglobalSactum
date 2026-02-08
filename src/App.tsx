import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import RetreatVenues from './pages/RetreatVenues'
import WellnessVenues from './pages/WellnessVenues'
import ContactPage from './pages/ContactPage'
import DiscoverRetreats from './pages/DiscoverRetreats'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ backgroundColor: '#f7f5f1' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/retreat-venues" element={<RetreatVenues />} />
          <Route path="/wellness-venues" element={<WellnessVenues />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/discover-retreats" element={<DiscoverRetreats />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
