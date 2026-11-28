import { useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './Contact.css'
import contactHero from '../assets/contacthero.png'
import useFormSubmit from '../hooks/useFormSubmit'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import ContactInfoCard from '../components/ContactInfoCard'

// SVG Icons matching website theme
const PhoneIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

const EmailIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

function Contact() {
  const mapRef = useRef(null)
  const mapInstance = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    mobile: '',
    message: '',
  })
  const { status, message, submit } = useFormSubmit()

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const success = await submit({
      subject: 'New Message from Contact Page',
      from_name: formData.name || 'Contact Page Visitor',
      ...formData,
    })
    if (success) {
      setFormData({ name: '', email: '', website: '', mobile: '', message: '' })
    }
  }

  useEffect(() => {
    if (mapRef.current && !mapInstance.current && window.L) {
      // Wonder Mall, Katla, Sector 7, Alwar coordinates
      const map = window.L.map(mapRef.current, {
        scrollWheelZoom: false,
      }).setView([27.56443391882501, 76.60938286705485], 15)

      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)

      // Custom marker
      const pinkIcon = window.L.divIcon({
        className: 'custom-map-marker',
        html: `<div style="width:32px;height:32px;background:linear-gradient(135deg,#ec4899,#f97316);border-radius:50%;border:3px solid white;box-shadow:0 4px 12px rgba(236,72,153,0.4);display:flex;align-items:center;justify-content:center;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      })

      window.L.marker([27.56443391882501, 76.60938286705485], { icon: pinkIcon })
        .addTo(map)
        .bindPopup('<strong>White Zone Media</strong><br/>Office no. 416 A, Wonder Mall, Katla, Sector 7, Alwar, Rajasthan 301001')
        .openPopup()

      mapInstance.current = map
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [])

  return (
    <div className="contact-page">
      <SEO />
      <Header />

      {/* HERO */}
      <section className="contact-hero">
        <img src={contactHero} alt="Contact Hero" className="contact-hero-image" />
      </section>

      {/* STATS / INFO CARDS */}
      <section className="contact-stats">
        <div className="contact-stats-row">
          <div className="contact-stat-card">
            <div className="stat-card-icon">
              <div className="stat-icon-wrapper stat-icon-phone">
                <PhoneIcon />
              </div>
            </div>
            <div className="stat-card-body">
              <h3 className="stat-card-title">Customer Care Phone</h3>
              <a href="tel:+918504017839" className="stat-card-value">+91 8504017839</a>
              <p className="stat-card-subtext">wed-mon, 9 AM - 7 PM</p>
            </div>
          </div>
          <div className="contact-stat-card">
            <div className="stat-card-icon">
              <div className="stat-icon-wrapper stat-icon-email">
                <EmailIcon />
              </div>
            </div>
            <div className="stat-card-body">
              <h3 className="stat-card-title">Email Support</h3>
              <a href="mailto:info@whitezonemedia.com" className="stat-card-value">info@whitezonemedia.com</a>
              <p className="stat-card-subtext">Response within 24 hours</p>
            </div>
          </div>
          <div className="contact-stat-card">
            <div className="stat-card-icon">
              <div className="stat-icon-wrapper stat-icon-whatsapp">
                <WhatsAppIcon />
              </div>
            </div>
            <div className="stat-card-body">
              <h3 className="stat-card-title">WhatsApp Chat</h3>
              <a href="https://wa.me/918504017839" target="_blank" rel="noopener noreferrer" className="whatsapp-btn">Start Chat</a>
              <p className="stat-card-subtext">Quick and easy support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM + SIDEBAR */}
      <section className="contact-form-section">
        <div className="contact-form-layout">
          <Reveal direction="left" className="contact-form-side">
            <div className="contact-form-card">
              <div className="form-card-header">
                <h3 className="form-heading">Send Us A Message</h3>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label>Name :</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    <div className="field-underline" />
                  </div>
                  <div className="form-field">
                    <label>Email :</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    <div className="field-underline" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Website :</label>
                    <input type="text" name="website" value={formData.website} onChange={handleChange} />
                    <div className="field-underline" />
                  </div>
                  <div className="form-field">
                    <label>Mobile No. :</label>
                    <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} required />
                    <div className="field-underline" />
                  </div>
                </div>
                <div className="form-field">
                  <label>Message :</label>
                  <textarea rows={2} name="message" value={formData.message} onChange={handleChange} />
                  <div className="field-underline" />
                </div>
                <button type="submit" className="form-submit-btn" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending...' : 'Submit'}
                </button>
                {message && (
                  <p className={`form-feedback ${status === 'success' ? 'feedback-success' : 'feedback-error'}`}>
                    {message}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
          <Reveal direction="right" className="contact-info-side">
            <ContactInfoCard />
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="contact-map">
        <div ref={mapRef} className="map-image" />
      </section>

      <Footer />
    </div>
  )
}

export default Contact