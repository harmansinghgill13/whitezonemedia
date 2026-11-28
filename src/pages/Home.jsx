import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, Star } from 'lucide-react'
import Reveal from '../components/Reveal'
import AnimatedCounter from '../components/AnimatedCounter'
import HeroGlobe from '../components/HeroGlobe'
import WzHeader from '../components/WzHeader'
import logoImg from '../assets/logo.png'
import { workItems } from '../data/work'
import './Home.css'

const services = [
  { num: '01', title: 'SEO Services', link: '/digital-marketing', desc: 'Dominate search results with data-driven strategies that put your brand in front of the right audience at the right time.' },
  { num: '02', title: 'Video Editing', link: '/video-editing', desc: 'Cinematic post-production that transforms raw footage into compelling stories with color grading, sound design, and motion graphics.' },
  { num: '03', title: 'Social Media Marketing', link: '/digital-marketing', desc: 'Strategic social campaigns that build communities, drive engagement, and convert followers into loyal customers.' },
  { num: '04', title: 'Web Development', link: '/digital-marketing', desc: 'High-performance websites and web applications built with modern tech stacks for speed, scalability, and conversion.' },
  { num: '05', title: 'Google Ads', link: '/digital-marketing', desc: 'Precision-targeted paid campaigns that maximize ROI and reduce cost-per-acquisition across search and display networks.' },
  { num: '06', title: 'Brand Strategy', link: '/digital-marketing', desc: 'Comprehensive brand identity systems that differentiate your business and create lasting emotional connections.' },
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

const stats = [
  { end: 2000, suffix: '+', label: 'Campaigns Delivered' },
  { end: 920, suffix: '+', label: 'Brands Served' },
  { end: 1.5, suffix: 'B+', label: 'Views Generated', decimals: 1 },
  { end: 170, suffix: '+', label: 'Drive Engagement' },
]

const testimonials = [
  { text: 'White Zone Media transformed our YouTube channel overnight. Their editing precision is unmatched — they cut through the noise and created content that actually converts. The 340% growth in engagement wasn\'t luck, it was skill.', author: 'Sarah Chen', role: 'Content Creator, TechReview Hub' },
  { text: 'I was skeptical about outsourcing my video editing, but WZM exceeded my expectations. They understood my brand voice perfectly and delivered 15 videos in under a week. The turnaround time is insane and quality is pristine.', author: 'Marcus Rodriguez', role: 'Entrepreneur, Finance Insider' },
  { text: 'The digital marketing team at WZM completely revamped our online presence. Our website traffic tripled in 3 months and we\'re closing deals 40% faster. Their data-driven approach and transparent reporting make them invaluable.', author: 'Dr. Priya Sharma', role: 'CEO, HealthTech Solutions' },
]

const marqueeItems = ['SEO', 'Video Editing', 'Social Media', 'Web Development', 'Google Ads', 'Brand Strategy']

function WordReveal({ text, delay = 0, className = '' }) {
  return (
    <span className={`wz-line-mask ${className}`}>
      <motion.span
        className="wz-line-inner"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>
    </span>
  )
}

function Home() {
  return (
    <div className="wz-home">
      {/* ===== HEADER ===== */}
      <WzHeader />

      <main>
        {/* ===== HERO ===== */}
        <section className="wz-hero">
          <HeroGlobe />

          <div className="wz-hero-content">
            <h1 className="wz-hero-title">
              <WordReveal text={<>WHITEZONE  MEDIA</>} delay={0.15} className="wz-hero-brand" />
              <WordReveal text={<>Performance marketing,</>} delay={0.3} className="wz-hero-copy" />
              <WordReveal text={<>sales &amp; data <em>intelligence</em> company</>} delay={0.4} className="wz-hero-copy" />
            </h1>

            <motion.div
              className="wz-hero-foot"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
            >
              <p className="wz-hero-note">
                We are a team of passionate professionals serving clients across India with
                data-driven strategies that deliver measurable results.
              </p>
              <div className="wz-hero-actions">
                <Link to="/contact" className="wz-btn wz-btn-solid">Get started</Link>
                <Link to="/video-editing" className="wz-btn wz-btn-ghost">
                  See our work <ArrowUpRight size={15} strokeWidth={1.75} />
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="wz-hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
          >
            <span>Est. 2024</span>
            <span className="wz-meta-dot" aria-hidden="true" />
            <span>2,000+ campaigns</span>
            <span className="wz-meta-dot" aria-hidden="true" />
            <span>920+ brands</span>
          </motion.div>
        </section>

        {/* ===== MARQUEE ===== */}
        <div className="wz-marquee" aria-hidden="true">
          <div className="wz-marquee-track">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
              <span className="wz-marquee-item" key={i}>
                {item}
                <span className="wz-marquee-star">✳</span>
              </span>
            ))}
          </div>
        </div>

        {/* ===== OUR WORK ===== */}
        <section className="wz-section wz-work" id="work">
          <Reveal className="wz-work-head" as="div">
            <h2 className="wz-work-title">Our <em>work</em></h2>
            <p className="wz-work-lede">
              World-class ideas and how they deliver results for our clients.
            </p>
            <Link to="/portfolio" className="wz-text-link">
              View all work <ArrowUpRight size={14} strokeWidth={1.75} />
            </Link>
          </Reveal>

          <div className="wz-work-grid">
            {workItems.map((w, i) => (
              <Reveal
                key={w.slug}
                className={`wz-work-cell${w.featured ? ' is-featured' : ''}`}
                delay={(i % 3) * 80}
              >
                <Link to={`/work/${w.slug}`} className="wz-work-card">
                  <div className="wz-work-media">
                    <img
                      src={w.image}
                      alt={w.headline}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : undefined}
                      decoding="async"
                    />
                    <span className="wz-work-plus" aria-hidden="true" />
                  </div>
                  <span className="wz-work-meta">
                    <span className="wz-work-client">{w.client}</span>
                    <span className="wz-work-aside">
                      <span className="wz-work-year">{w.year}</span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section className="wz-section" id="about">
          <Reveal className="wz-section-label" as="div">
            <span className="wz-label-index">02</span> About the studio
          </Reveal>
          <div className="wz-about">
            <Reveal delay={80}>
              <p className="wz-about-lede">
                White Zone Media is the <em>leading digital marketing agency</em> in Alwar.
                We are on a mission to become one of the best digital marketing agencies on
                Earth, dedicated to elevating your business to new heights online.
              </p>
              <p className="wz-about-body">
                We are a team of passionate professionals based in Alwar, Rajasthan. We serve
                clients across India with data-driven digital marketing strategies, professional
                video editing, and SEO services that deliver measurable results.
              </p>
              <a href="#services" className="wz-text-link">
                Learn more <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            </Reveal>
            <Reveal className="wz-about-media" delay={150}>
              <video
                autoPlay muted loop playsInline preload="metadata"
                className="wz-about-video"
                aria-label="Showreel of White Zone Media work"
              >
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_063501_2e2c8971-de1e-473a-8611-a0c9ae7ee186.mp4" type="video/mp4" />
              </video>
              <p className="wz-about-caption">Showreel — 2026</p>
            </Reveal>
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section className="wz-section" id="services">
          <Reveal className="wz-section-label" as="div">
            <span className="wz-label-index">03</span> Services we offer
          </Reveal>
          <div className="wz-service-list">
            {services.map((s, i) => (
              <Reveal key={s.num} delay={i * 60}>
                <Link to={s.link} className="wz-service-row" aria-label={s.title}>
                  <span className="wz-service-num">{s.num}</span>
                  <span className="wz-service-name">{s.title}</span>
                  <span className="wz-service-desc">{s.desc}</span>
                  <span className="wz-service-arrow">
                    <ArrowUpRight size={22} strokeWidth={1.5} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== INDUSTRIES ===== */}
        <section className="wz-section" id="industries">
          <Reveal className="wz-section-label" as="div">
            <span className="wz-label-index">04</span> Industries we serve
          </Reveal>
          <Reveal delay={80}>
            <p className="wz-industries-lede">
              We&rsquo;re not generalist creatives. We get your product complexity, your
              audience, and your go-to-market motion from day one.{' '}
              <em>2,000+ campaigns. 920+ brands. 1.5 billion+ views.</em>
            </p>
            <div className="wz-tags">
              {industries.map((ind) => (
                <span className="wz-tag" key={ind}>{ind}</span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ===== PROCESS ===== */}
        <section className="wz-section" id="process">
          <Reveal className="wz-section-label" as="div">
            <span className="wz-label-index">05</span> Our process
          </Reveal>
          <Reveal delay={60}>
            <p className="wz-process-lede">
              We combine technical precision with creative agility to build digital
              experiences that drive measurable impact.
            </p>
          </Reveal>
          <div className="wz-process-grid">
            {processSteps.map((p, i) => (
              <Reveal className="wz-process-step" key={p.num} delay={i * 90}>
                <span className="wz-process-num">{p.num}</span>
                <h3 className="wz-process-title">{p.title}</h3>
                <p className="wz-process-desc">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section className="wz-section wz-stats-band">
          <div className="wz-stats-grid">
            {stats.map((s, i) => (
              <Reveal className="wz-stat" key={s.label} delay={i * 80}>
                <span className="wz-stat-num">
                  <AnimatedCounter end={s.end} suffix={s.suffix} decimals={s.decimals || 0} />
                </span>
                <span className="wz-stat-label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="wz-section" id="testimonials">
          <Reveal className="wz-section-label" as="div">
            <span className="wz-label-index">06</span> What our clients say
          </Reveal>
          <div className="wz-quotes">
            {testimonials.map((t, i) => (
              <Reveal className="wz-quote" key={t.author} delay={i * 100} as="figure">
                <div className="wz-quote-stars" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={13} fill="currentColor" strokeWidth={0} />)}
                </div>
                <blockquote className="wz-quote-text">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className="wz-quote-author">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="wz-cta" id="contact">
          <Reveal>
            <p className="wz-cta-eyebrow">Got new project?</p>
            <h2 className="wz-cta-title">
              Let&rsquo;s build <em>something</em><br />
              <em>great</em> together.
            </h2>
            <p className="wz-cta-note">
              Call us now for rapid support. Our experts are ready to help you get the
              results you need, fast!
            </p>
            <a href="tel:+919828605847" className="wz-cta-phone">
              +91&thinsp;-&thinsp;9828605847
            </a>
            <div className="wz-cta-actions">
              <a
                href="https://wa.me/919828605847"
                target="_blank"
                rel="noopener noreferrer"
                className="wz-btn wz-btn-solid"
              >
                Send message
              </a>
              <Link to="/portfolio" className="wz-btn wz-btn-ghost">
                See our work <ArrowUpRight size={15} strokeWidth={1.75} />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="wz-footer">
        <div className="wz-footer-top">
          <div className="wz-footer-brand">
            <img src={logoImg} alt="White Zone Media" className="wz-footer-logo" />
            <p className="wz-footer-tag">Best Digital Marketing Agency in Alwar</p>
            <p className="wz-footer-addr">
              Office no. 416 A, Wonder Mall, Katla, Sector 7, Alwar, Rajasthan
            </p>
          </div>
          <nav className="wz-footer-cols" aria-label="Footer">
            <div className="wz-footer-col">
              <h4>Services</h4>
              <a href="#services">SEO Services</a>
              <a href="#services">Video Editing</a>
              <a href="#services">Social Media</a>
              <a href="#services">Web Development</a>
            </div>
            <div className="wz-footer-col">
              <h4>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/portfolio">Portfolio</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="wz-footer-col">
              <h4>Connect</h4>
              <a href="tel:+919828605847">+91 - 9828605847</a>
              <a href="mailto:info@whitezonemedia.com">info@whitezonemedia.com</a>
              <a href="https://instagram.com/whitezonemedia" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://linkedin.com/company/whitezonemedia" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </nav>
        </div>
        <div className="wz-footer-bottom">
          <p>&copy; {new Date().getFullYear()} White Zone Media. All rights reserved.</p>
          <p className="wz-footer-made">Alwar, Rajasthan — India</p>
        </div>
      </footer>
    </div>
  )
}

export default Home
