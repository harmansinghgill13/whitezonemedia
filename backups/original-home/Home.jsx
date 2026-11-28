import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  Mail, Phone, MapPin, Star, TrendingUp, Camera, Megaphone,
  Globe, BarChart3, Users, ChevronRight, Menu, X
} from 'lucide-react'
import './Home.css'

const services = [
  { icon: <TrendingUp size={28} />, title: 'SEO Services', desc: 'Dominate search results with data-driven strategies that put your brand in front of the right audience at the right time.' },
  { icon: <Camera size={28} />, title: 'Video Editing', desc: 'Cinematic post-production that transforms raw footage into compelling stories with color grading, sound design, and motion graphics.' },
  { icon: <Megaphone size={28} />, title: 'Social Media Marketing', desc: 'Strategic social campaigns that build communities, drive engagement, and convert followers into loyal customers.' },
  { icon: <Globe size={28} />, title: 'Web Development', desc: 'High-performance websites and web applications built with modern tech stacks for speed, scalability, and conversion.' },
  { icon: <BarChart3 size={28} />, title: 'Google Ads', desc: 'Precision-targeted paid campaigns that maximize ROI and reduce cost-per-acquisition across search and display networks.' },
  { icon: <Users size={28} />, title: 'Brand Strategy', desc: 'Comprehensive brand identity systems that differentiate your business and create lasting emotional connections.' },
]

const industries = [
  'Tech & SaaS', 'Ecommerce', 'Finance', 'Energy',
  'Education', 'Healthcare', 'B2B & Consumer', 'Food & Beverages',
]

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'Deep dive into your business ecosystem, competitive landscape, and audience psyche to find untapped leverage points.' },
  { num: '02', title: 'Strategy', desc: 'Architecting a custom data-driven roadmap that aligns your brand\'s technical core with its creative vision.' },
  { num: '03', title: 'Execution', desc: 'Bringing ideas to life with high-performance engineering and precise deployment across all digital touchpoints.' },
  { num: '04', title: 'Final Delivery', desc: 'Multi-format export optimized for cinematic screens and digital platforms with full quality assurance.' },
]

const testimonials = [
  { text: 'White Zone Media transformed our YouTube channel overnight. Their editing precision is unmatched — they cut through the noise and created content that actually converts. The 340% growth in engagement wasn\'t luck, it was skill.', author: 'Sarah Chen', role: 'Content Creator, TechReview Hub' },
  { text: 'I was skeptical about outsourcing my video editing, but WZM exceeded my expectations. They understood my brand voice perfectly and delivered 15 videos in under a week. The turnaround time is insane and quality is pristine.', author: 'Marcus Rodriguez', role: 'Entrepreneur, Finance Insider' },
  { text: 'The digital marketing team at WZM completely revamped our online presence. Our website traffic tripled in 3 months and we\'re closing deals 40% faster. Their data-driven approach and transparent reporting make them invaluable.', author: 'Dr. Priya Sharma', role: 'CEO, HealthTech Solutions' },
]

function useVideoRetry(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tryPlay = () => { el.muted = true; el.play().catch(() => {}) }
    const id = setInterval(tryPlay, 1000)
    const handler = () => tryPlay()
    document.addEventListener('click', handler, { once: true })
    document.addEventListener('touchstart', handler, { once: true })
    return () => {
      clearInterval(id)
      document.removeEventListener('click', handler)
      document.removeEventListener('touchstart', handler)
    }
  }, [ref])
}

function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const heroVideoRef = useRef(null)
  const aboutVideoRef = useRef(null)

  useVideoRetry(heroVideoRef)
  useVideoRetry(aboutVideoRef)

  return (
    <div className="targo-home">
      {/* ===== HERO ===== */}
      <section className="targo-hero">
        {/* Background video */}
        <div className="targo-hero-video-wrap">
          <video
            ref={heroVideoRef}
            className="targo-hero-video"
            autoPlay muted loop playsInline preload="auto"
          >
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_050407_500d0339-ab28-41c1-9688-132a74a3b5aa.mp4" type="video/mp4" />
          </video>
          <div className="targo-hero-scrim" />
        </div>

        {/* Navbar */}
        <nav className="targo-nav">
          <Link to="/" className="targo-logo">
            <div className="targo-logo-circle">
              <div className="targo-logo-ellipse" />
            </div>
            <span className="targo-logo-text">wzm</span>
          </Link>
          <div className="targo-nav-links">
            <a href="#services">HOME</a>
            <a href="#about">ABOUT</a>
            <a href="#contact">CONTACT US</a>
          </div>
          <a href="#contact" className="targo-nav-contact">
            <svg width="17" height="13" viewBox="0 0 17 13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="0.7" y="0.7" width="15.6" height="11.6" rx="1.5" />
              <path d="M1.5 1.5l7 5 7-5" />
            </svg>
            Contact us
          </a>
          <button className="targo-hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="targo-mobile-menu">
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>HOME</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>ABOUT</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>CONTACT US</a>
          </div>
        )}

        {/* Headline */}
        <div className="targo-hero-content">
          <motion.h1
            className="targo-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="targo-headline-line">SCALING</span>
            <span className="targo-headline-line">THE</span>
            <span className="targo-headline-line">DIGITAL</span>
            <span className="targo-headline-line targo-indent">MARKETING</span>
            <span className="targo-headline-line targo-indent">FOR</span>
            <span className="targo-headline-line targo-indent targo-accent">YOUR BUSINESS</span>
          </motion.h1>
          <motion.div
            className="targo-hero-cta-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/contact" className="targo-btn">
              GET STARTED
              <span className="targo-btn-line" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="targo-about" id="about">
        <div className="targo-about-left">
          <h2 className="targo-about-heading">
            <span className="targo-about-line1">ABOUT</span>
            <span className="targo-about-line2">BUSINESS</span>
          </h2>
          <p className="targo-about-text">
            White Zone Media is the Leading Digital Marketing Agency in Alwar. We are on a mission to become one of the Best Digital Marketing Agencies on Earth, dedicated to elevating your business to new heights online. We are a team of passionate professionals based in Alwar, Rajasthan. We serve clients across India with data-driven digital marketing strategies, professional video editing, and SEO services that deliver measurable results.
          </p>
          <a href="#services" className="targo-btn">LEARN MORE<span className="targo-btn-line" /></a>
        </div>
        <div className="targo-about-right">
          <video
            ref={aboutVideoRef}
            className="targo-about-video"
            autoPlay muted loop playsInline preload="auto"
          >
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_063501_2e2c8971-de1e-473a-8611-a0c9ae7ee186.mp4" type="video/mp4" />
          </video>
          <div className="targo-about-overlay" />
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="targo-section" id="services">
        <div className="targo-container">
          <h2 className="targo-section-heading">
            <span>SERVICES</span>
            <span className="targo-accent">WE OFFER</span>
          </h2>
          <div className="targo-services-grid">
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="targo-service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="targo-service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="targo-section targo-section-alt" id="industries">
        <div className="targo-container">
          <h2 className="targo-section-heading">
            <span>INDUSTRIES</span>
            <span className="targo-accent">WE SERVE</span>
          </h2>
          <p className="targo-section-sub">We're not generalist creatives. We get your product complexity, your audience, and your go-to-market motion from day one. 2,000+ campaigns. 920+ brands. 1.5 billion+ views.</p>
          <div className="targo-industries-grid">
            {industries.map((ind, i) => (
              <motion.div
                key={i}
                className="targo-industry-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <span>{ind}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="targo-section" id="process">
        <div className="targo-container">
          <h2 className="targo-section-heading">
            <span>OUR</span>
            <span className="targo-accent">PROCESS</span>
          </h2>
          <p className="targo-section-sub">We combine technical precision with creative agility to build digital experiences that drive measurable impact.</p>
          <div className="targo-process-grid">
            {processSteps.map((p, i) => (
              <motion.div
                key={i}
                className="targo-process-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="targo-process-num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="targo-stats">
        <div className="targo-container">
          <div className="targo-stats-grid">
            {[
              { num: '2,000+', label: 'Campaigns Delivered' },
              { num: '920+', label: 'Brands Served' },
              { num: '1.5B+', label: 'Views Generated' },
              { num: '170+', label: 'Drive Engagement' },
            ].map((s, i) => (
              <motion.div
                key={i}
                className="targo-stat"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="targo-stat-num">{s.num}</span>
                <span className="targo-stat-label">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="targo-section targo-section-alt" id="testimonials">
        <div className="targo-container">
          <h2 className="targo-section-heading">
            <span>WHAT OUR</span>
            <span className="targo-accent">CLIENTS SAY</span>
          </h2>
          <div className="targo-testimonials-grid">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={i}
                className="targo-testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="targo-testimonial-stars">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="#15BCDF" color="#15BCDF" />)}
                </div>
                <p>"{t.text}"</p>
                <figcaption>
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="targo-cta-section" id="contact">
        <div className="targo-container">
          <motion.div
            className="targo-cta-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>GOT NEW PROJECT?</h2>
            <p>Call us now for rapid support. Our experts are ready to help you get the results you need, fast!</p>
            <a href="tel:+919828605847" className="targo-cta-phone">
              <Phone size={20} /> +91 - 9828605847
            </a>
            <div className="targo-cta-buttons">
              <a href="https://wa.me/919828605847" target="_blank" rel="noopener noreferrer" className="targo-btn">
                SEND MESSAGE
                <span className="targo-btn-line" />
              </a>
              <Link to="/portfolio" className="targo-btn targo-btn-outline">
                SEE OUR WORK
                <span className="targo-btn-line" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="targo-footer">
        <div className="targo-container">
          <div className="targo-footer-inner">
            <div className="targo-footer-brand">
              <div className="targo-logo">
                <div className="targo-logo-circle">
                  <div className="targo-logo-ellipse" />
                </div>
                <span className="targo-logo-text">wzm</span>
              </div>
              <p>Best Digital Marketing Agency in Alwar</p>
              <p><MapPin size={14} /> Office no. 416 A, Wonder Mall, Katla, Sector 7, Alwar, Rajasthan</p>
            </div>
            <div className="targo-footer-links">
              <div className="targo-footer-col">
                <h4>Services</h4>
                <a href="#services">SEO Services</a>
                <a href="#services">Video Editing</a>
                <a href="#services">Social Media</a>
                <a href="#services">Web Development</a>
              </div>
              <div className="targo-footer-col">
                <h4>Company</h4>
                <Link to="/about">About</Link>
                <Link to="/portfolio">Portfolio</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/contact">Contact</Link>
              </div>
              <div className="targo-footer-col">
                <h4>Connect</h4>
                <a href="tel:+919828605847">+91 - 9828605847</a>
                <a href="mailto:info@whitezonemedia.com">info@whitezonemedia.com</a>
                <a href="https://instagram.com/whitezonemedia" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://linkedin.com/company/whitezonemedia" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="targo-footer-bottom">
            <p>&copy; {new Date().getFullYear()} White Zone Media. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
