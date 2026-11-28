import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import './Header.css'
import logoImg from '../assets/logo.png'
import StaggeredMenu from './StaggeredMenu'

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
  { label: 'Services', ariaLabel: 'View our services', link: '/video-editing' },
  { label: 'Portfolio', ariaLabel: 'View our portfolio', link: '/portfolio' },
  { label: 'Careers', ariaLabel: 'View careers', link: '/careers' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' },
]

const socialItems = [
  { label: 'Instagram', link: 'https://www.instagram.com/whitezonemedia/' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/company/whitezonemedia/' },
  { label: 'X / Twitter', link: 'https://x.com/whitezonemedia' },
  { label: 'Facebook', link: 'https://facebook.com/whitezonemedia' },
  { label: 'YouTube', link: 'https://youtube.com/@whitezonemedia' },
]

function Header() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="header">
        <div className="header-glass">
          <div className="header-inner">
            <Link to="/" className="header-logo">
              <img src={logoImg} alt="White Zone Media" fetchpriority="high" />
            </Link>
            <nav className={`header-nav ${menuOpen ? 'nav-open' : ''}`}>
              <Link to="/" className={`nav-link ${isActive('/') && location.pathname === '/' ? 'active' : ''}`} onClick={closeMenu}>Home</Link>
              <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`} onClick={closeMenu}>About Us</Link>
              <Link to="/video-editing" className={`nav-link ${isActive('/video-editing') ? 'active' : ''}`} onClick={closeMenu}>Services</Link>
              <Link to="/portfolio" className={`nav-link ${isActive('/portfolio') ? 'active' : ''}`} onClick={closeMenu}>Portfolio</Link>
              <Link to="/careers" className={`nav-link ${isActive('/careers') ? 'active' : ''}`} onClick={closeMenu}>Careers</Link>
              <Link to="/contact" className="mobile-contact-btn" onClick={closeMenu}>CONTACT US</Link>
            </nav>
            <div className="header-right">
              <Link to="/contact" className="contact-btn">
                <span>CONTACT US</span>
                <div className="contact-btn-icon">
                  <div className="contact-arrow" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>
      <div className="mobile-staggered-menu">
        <StaggeredMenu
          position="right"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="#1E293B"
          openMenuButtonColor="#fff"
          changeMenuColorOnOpen={true}
          colors={['#ec4899', '#1E293B']}
          accentColor="#ec4899"
          closeOnClickAway={true}
          isFixed={true}
        />
      </div>
    </>
  )
}

export default Header
