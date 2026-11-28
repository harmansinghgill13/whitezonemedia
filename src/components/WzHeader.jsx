import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import logoImg from '../assets/logo.png'
import './WzHeader.css'

/**
 * WzHeader — the homepage navbar, extracted so the case-study pages can use
 * the same bar instead of the older site-wide Header.
 *
 * The nav uses in-page anchors (#about, #services, #contact) that only exist on
 * Home. When rendered anywhere else we prefix them with "/" so they navigate
 * back to the homepage and still land on the right section.
 */
export default function WzHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const anchor = (id) => (onHome ? `#${id}` : `/#${id}`)

  return (
    <header className="wz-header">
      <Link to="/" className="wz-wordmark" aria-label="White Zone Media — home">
        <img src={logoImg} alt="White Zone Media" className="wz-wordmark-img" />
      </Link>
      <nav className={`wz-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
        <a href={anchor('about')} onClick={() => setMenuOpen(false)}>About</a>
        <a href={anchor('services')} onClick={() => setMenuOpen(false)}>Services</a>
        <Link to="/portfolio" onClick={() => setMenuOpen(false)}>Our work</Link>
        <a href={anchor('contact')} onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
      <div className="wz-header-right">
        <span className="wz-availability">
          <span className="wz-availability-dot" />
          Available for projects
        </span>
        <a href={anchor('contact')} className="wz-header-cta">
          Let&rsquo;s talk <ArrowUpRight size={14} strokeWidth={1.75} />
        </a>
        <button
          className="wz-menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
