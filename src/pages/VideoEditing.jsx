import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import servicesHero from '../assets/serviceshero.png'
import featureImg from '../assets/file_000000004d9072089593fad81ee28d9e 1.png'
import ctaAvatar from '../assets/Frame 1171276017.png'
import sv1 from '../assets/sv1.mp4'
import sv2 from '../assets/sv2.mp4'
import sv3 from '../assets/sv3.mp4'
import sv4 from '../assets/sv4.mp4'
import sv5 from '../assets/sv5.mp4'
import sv6 from '../assets/sv6.mp4'
import sv7 from '../assets/sv7.mp4'
import sv3Poster from '../assets/sv3-poster.png'
import './VideoEditing.css'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import CircularGallery from '../components/CircularGallery'

const reviews = [
  {
    text: "White Zone Media completely transformed our YouTube channel. Their editing precision and creative vision took our content to a whole new level. We saw a 340% increase in engagement within just 3 months.",
    name: "Sarah Chen",
    role: "Content Creator, TechFlow",
    badge: "50 of 100",
  },
  {
    text: "The team's attention to detail is incredible. Every cut, every transition, every color grade is spot on. They don't just edit videos — they craft visual stories that resonate with our audience.",
    name: "Marcus Rivera",
    role: "Marketing Director, NovaBrand",
    badge: "52 of 100",
  },
  {
    text: "Working with White Zone Media was a game-changer for our agency. Their post-production quality is world-class, and they always deliver on time. Our clients are consistently impressed with the final output.",
    name: "Emily Watson",
    role: "Creative Agency Owner",
    badge: "54 of 100",
  },
  {
    text: "We've tried many editing services but White Zone Media stands out. Their understanding of pacing, sound design, and visual storytelling is unmatched. Our view time increased by 280%.",
    name: "David Park",
    role: "YouTuber, 1.2M Subscribers",
    badge: "56 of 100",
  },
  {
    text: "The speed and quality combination is rare. White Zone Media delivers Hollywood-level production at a fraction of the cost. They've become an essential part of our content pipeline.",
    name: "Aisha Patel",
    role: "Head of Content, GrowthHub",
    badge: "58 of 100",
  },
]

// Cards 1–7 are playable videos — each gets its own play/pause/mute/seek
// controls in the CircularGallery. Card 8 stays as a static placeholder
// until a real video exists for it.
const portfolioGalleryItems = [
  { video: sv1, text: 'Video 1' },
  { video: sv2, text: 'Video 2' },
  { video: sv3, text: 'Video 3', poster: sv3Poster },
  { video: sv4, text: 'Video 4' },
  { video: sv5, text: 'Video 5' },
  { video: sv6, text: 'Video 6' },
  { video: sv7, text: 'Video 7' },
  { image: 'https://placehold.co/400x710/475569/FFF.png?text=Video+8', text: 'Video 8' },
]

const servicesData = [
  { title: 'Youtube Editing', desc: 'High-retention editing, pacing for engagement, and visual storytelling.' },
  { title: 'Long Form Edits', desc: 'Documentaries, courses, and podcast editing with multi-cam support.' },
  { title: 'Thumbnail Design', desc: 'High-CTR, custom-designed thumbnails that stand out in the feed.' },
  { title: 'Content Repurposing Package', desc: 'Turning long videos into viral Shorts, Reels, and TikToks.' },
]

const processData = [
  { number: '01', title: 'Discovery &\nStrategy', desc: 'Analyzing project goals, target audience, and visual tone to build a technical roadmap for production.' },
  { number: '02', title: 'Raw Footage\nUpload', desc: 'Secure, high-speed asset collection into our encrypted centralized media servers for seamless access.' },
  { number: '03', title: 'Precision\nEditing', desc: 'The creative assembly phase where pacing, color grading, and sound design meet technical mastery.' },
  { number: '04', title: 'Feedback &\nReview', desc: 'Real-time collaborative refinement through frame-accurate feedback and iterative creative cycles.' },
  { number: '05', title: 'Final Delivery', desc: 'Multi-format export optimized for cinematic screens and digital platforms with full quality assurance.' },
]

function VideoEditing() {
  const [activeReview, setActiveReview] = useState(0)

  const nextReview = () => setActiveReview((prev) => (prev + 1) % reviews.length)
  const prevReview = () => setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length)

  const review = reviews[activeReview]

  return (
    <div className="video-page">
      <SEO />
      <Header />

      {/* ===== HERO SECTION ===== */}
      <section className="ve-hero">
        <div className="ve-hero-inner">
          <div className="ve-hero-left">
            <div className="ve-hero-badge">
              <div className="ve-badge-avatars">
                <div className="ve-badge-av-wrapper">
                  <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah" alt="Sarah" className="ve-badge-av" />
                  <span className="ve-badge-av-pulse" />
                </div>
                <div className="ve-badge-av-wrapper ve-badge-av-overlap">
                  <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus" alt="Marcus" className="ve-badge-av" />
                  <span className="ve-badge-av-pulse" style={{ animationDelay: '0.5s' }} />
                </div>
                <div className="ve-badge-av-wrapper ve-badge-av-overlap">
                  <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Emily" alt="Emily" className="ve-badge-av" />
                  <span className="ve-badge-av-pulse" style={{ animationDelay: '1s' }} />
                </div>
              </div>
              <span className="ve-badge-text">Trusted By 100+ Creators in Alwar</span>
            </div>
            <div className="ve-hero-heading-block">
              <h1 className="ve-hero-title">
                <span className="ve-hero-title-line1">Best Video Editors</span>
              </h1>
              <h1 className="ve-hero-title ve-hero-title-bold">
                <span className="ve-hero-title-line2">in Alwar!</span>
              </h1>
              <h1 className="ve-hero-title ve-hero-title-bold">
                <span className="ve-hero-title-line3">Professional Video Editing</span>
              </h1>
            </div>
            <p className="ve-hero-desc">
              White Zone Media is the best video editing company in Alwar. We create scroll-stopping YouTube videos, Instagram Reels, corporate videos & cinematic edits that grow your audience.
            </p>
            <div className="ve-hero-cta">
              <a href="tel:+919828605847" className="ve-call-btn">
                <span>Call Now for Free Quote</span>
                <span className="ve-call-btn-arrow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            </div>
            <p className="ve-hero-tagline">No pressure, just possibilities. Serving Alwar & across India.</p>
          </div>
          <div className="ve-hero-right">
            <div className="ve-hero-image-card">
              <img src={servicesHero} alt="Video showcase" className="ve-hero-main-img" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS TICKER ===== */}
      <section className="ve-stats-ticker">
        <div className="ve-stats-track">
          {[...Array(2)].map((_, setIdx) => (
            <div className="ve-stats-set" key={setIdx}>
              <div className="ve-stats-item">
                <svg className="ve-stats-check" width="20" height="16" viewBox="0 0 20 16" fill="none">
                  <rect width="20" height="16" rx="2" fill="url(#grad1)"/>
                  <path d="M6 8l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="grad1" x1="0" y1="0" x2="20" y2="16"><stop stopColor="#ec4899"/><stop offset="1" stopColor="#f97316"/></linearGradient></defs>
                </svg>
                <span>2X Engagement Boost</span>
              </div>
              <div className="ve-stats-item">
                <svg className="ve-stats-check" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect width="20" height="20" rx="4" fill="url(#grad2)"/>
                  <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="grad2" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#ec4899"/><stop offset="1" stopColor="#f97316"/></linearGradient></defs>
                </svg>
                <span>4.9 Stars Rating</span>
              </div>
              <div className="ve-stats-item">
                <svg className="ve-stats-check" width="20" height="16" viewBox="0 0 20 16" fill="none">
                  <rect width="20" height="16" rx="2" fill="url(#grad3)"/>
                  <path d="M6 8l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="grad3" x1="0" y1="0" x2="20" y2="16"><stop stopColor="#ec4899"/><stop offset="1" stopColor="#f97316"/></linearGradient></defs>
                </svg>
                <span>Fast Delivery</span>
              </div>
              <div className="ve-stats-item">
                <svg className="ve-stats-check" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect width="20" height="20" rx="4" fill="url(#grad4)"/>
                  <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="grad4" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#ec4899"/><stop offset="1" stopColor="#f97316"/></linearGradient></defs>
                </svg>
                <span>10 Years on Industry</span>
              </div>
              <div className="ve-stats-item">
                <svg className="ve-stats-check" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect width="20" height="20" rx="4" fill="url(#grad5)"/>
                  <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="grad5" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#ec4899"/><stop offset="1" stopColor="#f97316"/></linearGradient></defs>
                </svg>
                <span>Top Rated Editors on Fiverr</span>
              </div>
              <div className="ve-stats-item">
                <svg className="ve-stats-check" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect width="20" height="20" rx="4" fill="url(#grad6)"/>
                  <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="grad6" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#ec4899"/><stop offset="1" stopColor="#f97316"/></linearGradient></defs>
                </svg>
                <span>500+ Videos Delivered</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PORTFOLIO ===== */}
      <section className="ve-portfolio">
        <Reveal><div className="ve-portfolio-header">
          <span className="ve-section-label">portfolio</span>
          <h2 className="ve-section-title">Full-Stack Creative Production<br/>That Compounds in Value.</h2>
          <p className="ve-section-desc">
            We turn one brief into a content engine. Then we stretch it. Remix and repurpose.
            No waste. We maximize creative output so you can extract the maximum content value
            from every marketing dollar, without adding headcount.
          </p>
        </div></Reveal>
        <div className="ve-portfolio-gallery">
          <CircularGallery
            items={portfolioGalleryItems}
            bend={3}
            textColor="#1e293b"
            borderRadius={0.05}
            font="bold 24px Inter"
            scrollSpeed={2}
            scrollEase={0.05}
            cardRatio={9 / 16}
          />
        </div>
        <div className="ve-portfolio-cta">
          <button className="ve-view-more-btn">view more</button>
          <p className="ve-portfolio-cta-text">
            Browse through our best work and get inspiration for your next campaign.
          </p>
        </div>
      </section>

      {/* ===== SUCCESS SECTION ===== */}
      <section className="ve-success">
        <div className="ve-success-inner">
          <div className="ve-success-feature">
            <div className="ve-feature-card">
              <img src={featureImg} alt="Feature" className="ve-feature-img" />
              <div className="ve-feature-content">
                <h3 className="ve-feature-title">
                  Maximize Your Growth with Our Expert <span className="text-pink">video editor</span>
                </h3>
                <p className="ve-feature-desc">
                  Problem-Solving With Technology Involves Identifying and Resolving Challenges within Your Business Efficiently.
                </p>
                <button className="ve-feature-btn">LEARN MORE</button>
              </div>
            </div>
          </div>
          <div className="ve-success-sidebar">
            <div className="ve-priority-card">
              <div className="ve-priority-header">
                <h3>Success our Priority</h3>
                <div className="ve-priority-icon">
                  <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
                    <rect x="1" y="1" width="12" height="16" rx="1" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    <circle cx="4" cy="12" r="1.5" fill="#3b82f6"/>
                    <circle cx="4" cy="18" r="1.5" fill="#3b82f6"/>
                    <line x1="4" y1="5" x2="4" y2="9" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <p className="ve-priority-desc">
                Problem-Solving With Technology Involves Identifying and Resolving Challenges within Your Business Efficiently.
              </p>
            </div>
            <div className="ve-stats-numbers">
              <div className="ve-stat-num-item">
                <span className="ve-stat-num">170+</span>
                <span className="ve-stat-num-label">Videos Delivered</span>
              </div>
              <div className="ve-stat-num-item">
                <span className="ve-stat-num">170+</span>
                <span className="ve-stat-num-label">Creators Served</span>
              </div>
              <div className="ve-stat-num-item">
                <span className="ve-stat-num">170M+</span>
                <span className="ve-stat-num-label">Total Views</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="ve-services">
        <Reveal><div className="ve-services-header">
          <span className="ve-section-label">Services</span>
          <h2 className="ve-section-title">What We Do Best</h2>
          <p className="ve-section-desc-sm">
            We craft scroll-stopping edits that keep your audience hooked and your content looking top-tier.
          </p>
        </div></Reveal>
        <div className="ve-services-grid">
          {servicesData.map((svc, i) => (
            <div className="ve-service-card" key={i}>
              <div className="ve-window-dots" aria-hidden="true">
                <span className="ve-window-dot ve-window-dot--pink" />
                <span className="ve-window-dot ve-window-dot--orange" />
                <span className="ve-window-dot ve-window-dot--blue" />
              </div>
              <div className={`ve-service-icon ve-service-icon-${i}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="4" width="20" height="16" rx="3" stroke="#3b82f6" strokeWidth="2"/>
                  <polygon points="10,8 16,12 10,16" fill="#3b82f6"/>
                </svg>
              </div>
              <h3 className="ve-service-title">{svc.title}</h3>
              <p className="ve-service-desc">{svc.desc}</p>
              <a href="#" className="ve-service-link">
                LEARN MORE
                <span className="ve-link-arrow">
                  <span className="ve-link-dot" />
                </span>
              </a>
              <div className={`ve-service-bubble ve-service-bubble-${i}`} />
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="ve-process">
        <div className="ve-process-header">
          <span className="ve-section-label">Process</span>
          <h2 className="ve-section-title">How It Works?</h2>
          <p className="ve-section-desc-sm">
            A quick overview of how we work together to make your edit best in class!
          </p>
        </div>
        <div className="ve-process-steps">
          {processData.map((step, i) => (
            <div className="ve-process-step" key={i}>
              <div className="ve-step-blue-bar" />
              <span className="ve-step-number">{step.number}</span>
              <h3 className="ve-step-title">{step.title.replace('\n', ' ')}</h3>
              <p className="ve-step-desc">{step.desc}</p>
              <div className="ve-step-line" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="ve-reviews">
        <div className="ve-reviews-header">
          <span className="ve-section-label">Reviews</span>
          <h2 className="ve-section-title">Loved by Creators in Alwar</h2>
          <p className="ve-section-desc-sm">
            We don't just deliver edits — we make creators look good, grow faster, and stay consistent. Join 100+ happy clients in Alwar.
          </p>
        </div>
        <div className="ve-reviews-content">
          {/* Left: Stacked Review Cards */}
          <div className="ve-review-stack">
            {/* Background stacked cards (decoration) */}
            {[...Array(3)].map((_, i) => (
              <div key={`stack-${i}`} className={`ve-review-card ve-review-card-bg ve-review-card-bg-${i + 1}`} />
            ))}

            {/* Active review card */}
            <div className="ve-review-card ve-review-card-active" key={activeReview}>
              <div className="ve-review-badge">
                <span className="ve-review-badge-dot" />
                <span>{review.badge}</span>
              </div>
              <p className="ve-review-text">
                "{review.text}"
              </p>
              <div className="ve-review-nav">
                <div className="ve-review-dots">
                  {reviews.map((_, i) => (
                    <span
                      key={i}
                      className={`ve-review-dot ${i === activeReview ? 've-review-dot-active' : ''}`}
                      onClick={() => setActiveReview(i)}
                    />
                  ))}
                </div>
                <div className="ve-review-arrows">
                  <button className="ve-review-arrow-btn" onClick={prevReview} aria-label="Previous review">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 12H5M12 19l-7-7 7-7"/>
                    </svg>
                  </button>
                  <button className="ve-review-arrow-btn ve-review-arrow-active" onClick={nextReview} aria-label="Next review">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="ve-review-divider" />
              <div className="ve-review-author">
                <div className="ve-review-avatar-wrapper">
                  <img src={`https://placehold.co/44x44/1E293B/FFF?text=${review.name.charAt(0)}`} alt={review.name} className="ve-review-avatar" />
                  <span className="ve-review-avatar-pulse" />
                </div>
                <div className="ve-review-author-info">
                  <span className="ve-review-name">{review.name}</span>
                  <span className="ve-review-role">{review.role}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: CTA Card */}
          <div className="ve-cta-card">
            <h3 className="ve-cta-title">Book a 15-min intro call</h3>
            <img src={ctaAvatar} alt="" className="ve-cta-avatar" />
            <a href="tel:+919828605847" className="ve-cta-call-btn">
              <span>Call Now</span>
              <span className="ve-cta-call-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                </svg>
              </span>
            </a>
            <div className="ve-cta-emails">
              <p className="ve-cta-prefer">Prefer to Email?</p>
              <p className="ve-cta-email">info@whitezonemedia.com</p>
              <p className="ve-cta-email">sales@whitezonemedia.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="ve-faq">
        <div className="ve-faq-header">
          <span className="ve-section-label">FAQ</span>
          <h2 className="ve-section-title">Frequently Asked Questions About <span className="text-pink">Video Editing in Alwar</span></h2>
        </div>
        <div className="ve-faq-grid">
          <div className="ve-faq-item">
            <h3>Who are the best video editors in Alwar?</h3>
            <p>White Zone Media is the best video editing company in Alwar with a team of professional video editors. We specialize in YouTube editing, Instagram Reels, corporate videos, cinematic editing, color grading, and motion graphics. With 500+ videos delivered and 170M+ views generated, we are the top choice for video editing services in Alwar.</p>
          </div>
          <div className="ve-faq-item">
            <h3>What video editing services do you offer in Alwar?</h3>
            <p>We offer comprehensive video editing services in Alwar including YouTube video editing, Instagram Reels editing, long-form documentary editing, corporate video editing, thumbnail design, content repurposing, color grading, sound design, and motion graphics. Our team uses professional software like Adobe Premiere Pro, DaVinci Resolve, and After Effects.</p>
          </div>
          <div className="ve-faq-item">
            <h3>How much does video editing cost in Alwar?</h3>
            <p>Video editing costs in Alwar vary based on project complexity. At White Zone Media, we offer affordable packages: Basic editing starts from ₹500/video, standard YouTube editing from ₹1,500/video, and premium cinematic editing from ₹5,000/video. Contact us for a free quote tailored to your specific needs.</p>
          </div>
          <div className="ve-faq-item">
            <h3>How long does video editing take?</h3>
            <p>At White Zone Media, typical turnaround time is 2-5 business days for standard videos and 5-10 days for complex cinematic projects. We offer rush delivery options for urgent projects. Our efficient workflow ensures high-quality edits without compromising on creativity.</p>
          </div>
          <div className="ve-faq-item">
            <h3>Do you edit videos for YouTube creators in Alwar?</h3>
            <p>Yes! We are the preferred video editing partner for many YouTube creators in Alwar and across India. We understand YouTube algorithms and create high-retention edits that boost watch time, engagement, and subscriber growth. Our editing style focuses on pacing, hooks, and visual storytelling.</p>
          </div>
          <div className="ve-faq-item">
            <h3>Can you edit Instagram Reels and short-form content?</h3>
            <p>Absolutely! We specialize in editing Instagram Reels, YouTube Shorts, and TikTok videos. Our short-form editing includes trending transitions, text overlays, sound effects, beat-sync editing, and viral-worthy content that maximizes engagement and reach on social media platforms.</p>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="ve-final-cta">
        <div className="ve-final-cta-content">
          <h2 className="ve-final-cta-title">Ready to Start Your Video Project?</h2>
          <p className="ve-final-cta-text">Contact the best video editing company in Alwar today!</p>
          <p className="ve-final-cta-phone"><a href="tel:+919828605847" className="cta-phone-link">+91 - 9828605847</a></p>
          <a href="https://wa.me/919828605847" target="_blank" rel="noopener noreferrer" className="btn-primary btn-send">Send Message on WhatsApp</a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default VideoEditing
