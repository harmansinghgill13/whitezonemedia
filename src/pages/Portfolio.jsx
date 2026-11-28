import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './Portfolio.css'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import heroIcon from '../assets/vector hero icon.png'
import portfolioHeroImg from '../assets/portfoliohero.png'

const categories = ['All Project', 'Video Editing', 'Digital Marketing', 'SEO']

const projects = [
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/1a1a2e/ffffff?text=Project+1' },
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/16213e/ffffff?text=Project+2' },
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/0f3460/ffffff?text=Project+3' },
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/533483/ffffff?text=Project+4' },
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/2c003e/ffffff?text=Project+5' },
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/1b1b2f/ffffff?text=Project+6' },
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/162447/ffffff?text=Project+7' },
  { title: 'Berkshire Hathaway', category: 'App Design', image: 'https://placehold.co/620x314/1f4068/ffffff?text=Project+8' },
]

const testimonials = [
  { name: 'Sarah Kim', time: '2 Days ago', rating: 5.0, text: 'The team delivered an incredible brand identity for us. Their attention to detail and creative vision exceeded all expectations. Highly recommend their services!' },
  { name: 'James Wilson', time: '3 Days ago', rating: 4.8, text: 'Working with this team was a seamless experience. They understood our vision from day one and brought it to life with stunning precision and creativity.' },
  { name: 'Emily Rodriguez', time: '5 Days ago', rating: 5.0, text: 'Absolutely phenomenal work! The video editing quality is top-notch and the turnaround time was impressive. They truly know how to tell a story through visuals.' },
  { name: 'Michael Brown', time: '1 Week ago', rating: 4.9, text: 'Our social media engagement doubled within the first month of working together. Their digital marketing strategies are data-driven and incredibly effective.' },
  { name: 'Daniel Carter', time: '1 Days ago', rating: 5.0, text: 'I started following the meal plans here and within a month, my energy levels doubled! The recipes are tasty, easy to cook, and perfect for my busy lifestyle.' },
  { name: 'Lisa Anderson', time: '4 Days ago', rating: 5.0, text: 'The SEO optimization they performed on our website resulted in a 200% increase in organic traffic. Their expertise in search engine optimization is unmatched.' },
  { name: 'Robert Taylor', time: '6 Days ago', rating: 4.7, text: 'From concept to delivery, every step was handled with professionalism and creativity. The final product exceeded our expectations and impressed our entire team.' },
  { name: 'Amanda Chen', time: '1 Week ago', rating: 5.0, text: 'Their motion graphics work brought our product launch to life. The animations were smooth, on-brand, and perfectly timed with our marketing campaign.' },
  { name: 'David Martinez', time: '3 Days ago', rating: 4.9, text: 'The website they designed is not only visually stunning but also incredibly user-friendly. Our conversion rates have improved significantly since the redesign.' },
]

const avatars = [
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Emily',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=David',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Robert',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Lisa',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Amanda',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=James',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Kate',
]

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All Project')
  const [activeAvatar, setActiveAvatar] = useState(4)

  return (
    <div className="portfolio-page">
      <SEO />

      <Header />

      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <img src={portfolioHeroImg} alt="Portfolio" className="portfolio-hero-image" />
        </div>
      </section>

      {/* Innovation on Display Section */}
      <section className="portfolio-showcase">
        <div className="portfolio-showcase-inner">
          <div className="portfolio-showcase-header">
            <h2 className="portfolio-showcase-title">
              Innovation on Display
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="portfolio-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay" />
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-category">{project.category}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="portfolio-stats">
            <div className="portfolio-stat">
              <span className="portfolio-stat-value">1M+</span>
              <span className="portfolio-stat-label">Subscribers</span>
            </div>
            <div className="portfolio-stat">
              <span className="portfolio-stat-value">98%</span>
              <span className="portfolio-stat-label">Client Satisfaction</span>
            </div>
            <div className="portfolio-stat">
              <span className="portfolio-stat-value">5+</span>
              <span className="portfolio-stat-label">Years Experience</span>
            </div>
            <div className="portfolio-stat">
              <span className="portfolio-stat-value">24/7</span>
              <span className="portfolio-stat-label">Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experiences That Inspire Section */}
      <section className="testimonials-section">
        <div className="testimonials-inner">
          <div className="testimonials-header">
            <h2 className="testimonials-title">
              Experiences That Inspire
            </h2>
          </div>

          {/* Avatar Carousel */}
          <div className="avatar-carousel">
            {avatars.map((_, index) => {
              const len = avatars.length
              const displayIndex = (activeAvatar - 4 + index + len) % len
              return (
                <img
                  key={index}
                  src={avatars[displayIndex]}
                  alt={`User ${displayIndex}`}
                  className={`carousel-avatar ${index === 4 ? 'active' : ''}`}
                  onClick={() => setActiveAvatar(displayIndex % testimonials.length)}
                />
              )
            })}
          </div>

          {/* Testimonial Cards */}
          <div className="testimonial-cards-wrapper">
            <div className="testimonial-cards">
              {(() => {
                const len = testimonials.length
                const prevIndex = (activeAvatar - 1 + len) % len
                const nextIndex = (activeAvatar + 1) % len
                const cards = [
                  { t: testimonials[prevIndex], pos: 'prev' },
                  { t: testimonials[activeAvatar], pos: 'active' },
                  { t: testimonials[nextIndex], pos: 'next' },
                ]
                return cards.map((card, index) => (
                  <div key={`${card.t.name}-${card.pos}`} className={`testimonial-card ${card.pos === 'active' ? 'active' : ''}`}>
                    <div className="testimonial-card-inner">
                      <div className="testimonial-card-border" />
                      <div className="testimonial-card-dots top-left">
                        <span className="card-dot" />
                      </div>
                      <div className="testimonial-card-dots top-right">
                        <span className="card-dot" />
                      </div>
                      <div className="testimonial-card-dots bottom-left">
                        <span className="card-dot" />
                      </div>
                      <div className="testimonial-card-dots bottom-right">
                        <span className="card-dot" />
                      </div>
                      <div className="testimonial-card-content">
                        <div className="testimonial-card-header">
                          <span className="testimonial-name">{card.t.name}</span>
                          <span className="testimonial-time">{card.t.time}</span>
                        </div>
                        <div className="testimonial-rating">
                          <div className="testimonial-stars">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`star ${i < Math.floor(card.t.rating) ? 'filled' : ''}`}>★</span>
                            ))}
                          </div>
                          <span className="rating-value">{card.t.rating}</span>
                        </div>
                        <p className="testimonial-text">{card.t.text}</p>
                      </div>
                    </div>
                  </div>
                ))
              })()}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="testimonial-nav">
            <button
              className="nav-btn nav-prev"
              onClick={() => setActiveAvatar((activeAvatar - 1 + testimonials.length) % testimonials.length)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              className="nav-btn nav-next active"
              onClick={() => setActiveAvatar((activeAvatar + 1) % testimonials.length)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Let's Build Something Amazing Section */}
      <section className="build-section">
        <div className="build-inner">
          <div className="build-card">
            <div className="build-content">
              <h2 className="build-title">
                Let's Build<br />
                Something<br />
                <span className="text-pink">Amazing</span>
              </h2>
              <div className="build-divider" />
              <p className="build-text">
                Pizza ipsum dolor meat lovers buffalo. Extra broccoli parmesan ricotta garlic
                dolce sauce marinara Chicago marinara. Tomato dolor pesto pesto Bianca
                pesto roll onion.
              </p>
              <button className="build-btn">
                <span>CONTACT US</span>
                <span className="build-btn-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="build-image">
              <img src={heroIcon} alt="3D Character" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Portfolio