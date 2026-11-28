import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Footer.css'
import logoImg from '../assets/logo.png'
import Reveal from './Reveal'

// ⚠️ Replace this with your Google Apps Script Web App URL
const BROCHURE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwZFg420KcfwyjzBTI60KFMqFTyVxoud9utYBqUmkcqy3H0WsBGW4BlpSovAHEGZvoy/exec'

function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email.trim()) return

    setStatus('loading')
    setMessage('')

    // If the script URL isn't set, show a helpful message
    if (BROCHURE_SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
      setStatus('error')
      setMessage('Brochure script not configured yet. Follow the setup guide.')
      return
    }

    try {
      // Using text/plain with no-cors mode for Google Apps Script compatibility
      await fetch(BROCHURE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ email: email.trim() }),
      })

      setStatus('success')
      setMessage('Brochure sent! Check your inbox (and spam folder).')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <footer className="footer">
      <div className="footer-bg" />
      <Reveal><div className="footer-content">
        <div className="footer-subscribe">
          <h2 className="subscribe-title">Subscribe to Get Special Price</h2>
          <form className="subscribe-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Email address"
              className="subscribe-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="subscribe-btn" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : 'Subscribe'}
            </button>
          </form>
          {message && (
            <p className={`subscribe-feedback ${status === 'success' ? 'feedback-ok' : 'feedback-err'}`}>
              {message}
            </p>
          )}
          <div className="subscribe-divider" />
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logoImg} alt="White Zone Media" className="footer-logo" />
            <p className="footer-desc">
              White Zone Media is a full-service digital marketing agency specializing in video editing, SEO, and growth-driven marketing strategies.
            </p>
            <div className="social-icons">
              <a href="https://x.com/whitezonemedia" target="_blank" rel="noopener noreferrer" className="social-icon social-sky" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://linkedin.com/company/whitezonemedia" target="_blank" rel="noopener noreferrer" className="social-icon social-indigo" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="https://facebook.com/whitezonemedia" target="_blank" rel="noopener noreferrer" className="social-icon social-blue" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://youtube.com/@whitezonemedia" target="_blank" rel="noopener noreferrer" className="social-icon social-red" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
            <p className="copyright">&copy; 2025 White Zone Media. All Rights Reserved.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4 className="footer-heading">Services</h4>
              <Link to="/digital-marketing">Digital Marketing Agency in Alwar</Link>
              <Link to="/video-editing">Video Editing Services in Alwar</Link>
              <Link to="/portfolio">Portfolio</Link>
              <Link to="/about">About Us</Link>
            </div>
            <div className="footer-col">
              <h4 className="footer-heading">Resources</h4>
              <Link to="/blog">Digital Marketing Blog</Link>
              <Link to="/blog/best-digital-marketing-agency-in-alwar">Top 10 Agencies in Alwar</Link>
              <Link to="/blog/best-video-editing-company-in-alwar">Best Video Editors in Alwar</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
            <div className="footer-col">
              <h4 className="footer-heading">Contact</h4>
              <a href="mailto:info@whitezonemedia.com">info@whitezonemedia.com</a>
              <a href="tel:+919828605847">+91 9828605847</a>
              <span>Office no. 416 A, Wonder Mall, Katla, Sector 7, Alwar, Rajasthan 301001</span>
            </div>
          </div>
        </div>
      </div></Reveal>
    </footer>
  )
}

export default Footer
