import { useEffect } from 'react'
import Navbar from './Componant/Navbar/Navbar.jsx'
import Hero from './Componant/Hero/Hero.jsx'
import About from './Componant/About/About.jsx'
import Service from './Componant/Service/Service.jsx'
import TrackRecord from './Componant/TrackRecord/TrackRecord.jsx'
import Trust from './Componant/Trusted/Trust.jsx'
import Client from './Componant/Client/Client.jsx'
import Design from './Componant/Design/Design.jsx'
import SocialMedia from './Componant/SocialMedia/SocialMedia.jsx'
import Portfoilo from './Componant/Portfoilo/Portfoilo.jsx'
import Contact from './Componant/Contact/Contact.jsx'
import Footer from './Componant/Footer/Footer.jsx'

function App() {
  useEffect(() => {
    const sections = document.querySelectorAll('main > section, footer.site-footer')

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-revealed'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.01 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Service />
        <TrackRecord />
        <Trust />
        <Client />
        <Design />
        <SocialMedia />
        <Portfoilo />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
