import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Symptoms from './sections/Symptoms'
import Benefits from './sections/Benefits'
import Testimonials from './sections/Testimonials'
import Footer from './sections/Footer'
import CustomCursor from './components/CustomCursor'

function App() {
  useEffect(() => {
    // Dark Mode Detection
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <div className="min-h-screen">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Symptoms />
        <Benefits />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
