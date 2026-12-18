import { useState } from 'react'
import yuhamCover from '../../assets/Yuham Cover.png'
import './Navbar.css'

const links = ['Home', 'About', 'Services', 'Social Media', 'Portfolio', 'Contact']
const getLinkId = (link) => link.toLowerCase().replaceAll(' ', '-')

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header" id="home">
      <a className="brand" href="#home" aria-label="Yuhama Multimedia Production home" onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true">
          <img src={yuhamCover} alt="" />
        </span>
        <span className="brand-copy">
          <span className="brand-name">YUHAMA<span>.</span></span>
          <span className="brand-tagline">MULTIMEDIA PRODUCTION</span>
        </span>
      </a>

      <button
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        {links.map((link) => (
          <a key={link} href={`#${getLinkId(link)}`} onClick={closeMenu}>
            {link}
          </a>
        ))}
        <a className="mobile-contact" href="#contact" onClick={closeMenu}>
          Get in Touch <span aria-hidden="true">›</span>
        </a>
      </nav>

      <a className="contact-button" href="#contact">
        Get in Touch
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m6 3 5 5-5 5" />
        </svg>
      </a>
    </header>
  )
}

export default Navbar