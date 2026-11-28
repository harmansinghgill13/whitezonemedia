import Header from '../components/Header'
import Footer from '../components/Footer'
import './DigitalMarketing.css'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'

function DigitalMarketing() {
  return (
    <div className="dm-page">
      <SEO />
      <Header />

      <section className="dm-hero">
        <div className="dm-hero-bg-text">DIGITAL</div>
        <div className="dm-hero-container">
          <div className="dm-hero-left">
            <h1 className="dm-hero-title">
              Best Digital Marketing Agency <span className="text-pink">in Alwar</span>
            </h1>
            <div className="dm-hero-decor">
              <div className="decor-line" />
              <div className="decor-line" />
              <div className="decor-line-v" />
              <div className="decor-line-v" />
              <div className="decor-dot" />
              <div className="decor-dot" />
              <div className="decor-dot" />
              <div className="decor-dot" />
            </div>
            <p className="dm-hero-desc">
              White Zone Media is the best digital marketing agency in Alwar. We architect data-driven strategies that amplify your online presence, blending narrative precision with algorithmic intelligence to scale your brand's global footprint. Get measurable results for your business.
            </p>
            <div className="dm-hero-buttons">
              <a href="tel:+919828605847" className="btn-primary">Call Now - Free Consultation</a>
              <button className="btn-outline">
                See Our Work
                <span className="btn-arrow" />
              </button>
            </div>
          </div>
          <div className="dm-hero-right">
            <img src="https://placehold.co/550x450/1E293B/FFF?text=Best+Digital+Marketing+Agency+in+Alwar" alt="Best Digital Marketing Agency in Alwar - White Zone Media" />
          </div>
        </div>
      </section>

      <section className="dm-services">
        <Reveal><div className="dm-services-header">
          <span className="dm-services-label">WHAT WE DO</span>
          <h2>Full-Funnel <span className="text-pink">Digital Marketing</span> Services</h2>
          <p>Data-backed strategies across every channel to drive measurable growth and maximize your ROI.</p>
        </div></Reveal>
        <div className="dm-services-grid">
          <div className="dm-service-card">
            <div className="dm-service-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <h3>SEO</h3>
            <p>Dominate search rankings with technical SEO, content optimization, and authority-building strategies.</p>
          </div>
          <div className="dm-service-card">
            <div className="dm-service-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
              </svg>
            </div>
            <h3>Paid Ads (PPC)</h3>
            <p>High-ROI Google, Meta & LinkedIn ad campaigns engineered for maximum conversion at minimum CPA.</p>
          </div>
          <div className="dm-service-card">
            <div className="dm-service-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16v16H4z" /><circle cx="12" cy="12" r="3" /><path d="M12 9v6" /><path d="M9 12h6" />
              </svg>
            </div>
            <h3>Social Media Marketing</h3>
            <p>Engaging content strategies across Instagram, LinkedIn, Twitter & TikTok that build communities.</p>
          </div>
          <div className="dm-service-card">
            <div className="dm-service-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <h3>Content Marketing</h3>
            <p>Strategic content that educates, converts, and establishes your brand as an industry authority.</p>
          </div>
          <div className="dm-service-card">
            <div className="dm-service-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <h3>Email Marketing</h3>
            <p>Automated drip campaigns and newsletters that nurture leads and drive repeat revenue.</p>
          </div>
          <div className="dm-service-card">
            <div className="dm-service-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-7" />
              </svg>
            </div>
            <h3>Conversion Rate Optimization</h3>
            <p>Data-driven A/B testing and UX optimization to turn more visitors into paying customers.</p>
          </div>
        </div>
      </section>

      <section className="dm-stats">
        <div className="dm-stats-inner">
          <div className="dm-stat-item">
            <span className="dm-stat-number">2000+</span>
            <span className="dm-stat-label">Campaigns</span>
          </div>
          <div className="dm-stat-divider" />
          <div className="dm-stat-item">
            <span className="dm-stat-number">920+</span>
            <span className="dm-stat-label">Brands</span>
          </div>
          <div className="dm-stat-divider" />
          <div className="dm-stat-item">
            <span className="dm-stat-number">1.5B+</span>
            <span className="dm-stat-label">Views</span>
          </div>
          <div className="dm-stat-divider" />
          <div className="dm-stat-item">
            <span className="dm-stat-number">10+</span>
            <span className="dm-stat-label">Years</span>
          </div>
        </div>
      </section>

      <section className="dm-process">
        <Reveal><div className="dm-process-header">
          <span className="dm-process-label">OUR PROCESS</span>
          <h2>A Disciplined Approach<br />to Growth</h2>
          <p>We combine technical precision with creative agility to build digital experiences that drive measurable impact.</p>
        </div></Reveal>
        <div className="dm-process-grid">
          <div className="dm-process-card">
            <div className="dm-process-icon">
              <div className="dm-process-icon-box" />
            </div>
            <h3>Discovery</h3>
            <p>Deep dive into your business ecosystem, competitive landscape, and audience psyche to find untapped leverage points.</p>
            <span className="dm-process-number">01</span>
          </div>
          <div className="dm-process-card">
            <div className="dm-process-icon">
              <div className="dm-process-icon-bar" />
            </div>
            <h3>Strategy</h3>
            <p>Architecting a custom data-driven roadmap that aligns your brand's technical core with its creative vision.</p>
            <span className="dm-process-number">02</span>
          </div>
          <div className="dm-process-card">
            <div className="dm-process-icon">
              <div className="dm-process-icon-box" />
            </div>
            <h3>Execution</h3>
            <p>Bringing ideas to life with high-performance engineering and precise deployment across all digital touchpoints.</p>
            <span className="dm-process-number">03</span>
          </div>
          <div className="dm-process-card">
            <div className="dm-process-icon">
              <div className="dm-process-icon-box" />
            </div>
            <h3>Optimization</h3>
            <p>Continuous performance monitoring and iterative refinement to ensure long-term scalability and market dominance.</p>
            <span className="dm-process-number">04</span>
          </div>
        </div>
      </section>

      <section className="dm-testimonials">
        <div className="dm-testimonials-avatars">
          <div className="dm-avatar-row">
            <img src="https://placehold.co/150x150/1E293B/FFF?text=Client" alt="client" />
            <img src="https://placehold.co/150x150/1E293B/FFF?text=Client" alt="client" />
            <img src="https://placehold.co/150x150/1E293B/FFF?text=Client" alt="client" />
          </div>
          <div className="dm-avatar-row">
            <img src="https://placehold.co/150x150/1E293B/FFF?text=Client" alt="client" />
            <img src="https://placehold.co/150x150/1E293B/FFF?text=Client" alt="client" />
            <img src="https://placehold.co/150x150/1E293B/FFF?text=Client" alt="client" />
          </div>
          <img src="https://placehold.co/150x150/1E293B/FFF?text=Client" alt="client" className="dm-avatar-single" />
        </div>
        <div className="dm-testimonial-content">
          <span className="dm-testimonial-label">Testimonials</span>
          <h2>What Our Client Say</h2>
          <img src="https://placehold.co/476x40/ec4899/FFF?text=★★★★★" alt="stars" className="dm-testimonial-stars" />
          <p className="dm-testimonial-text">
            &quot;The digital marketing team transformed our online presence entirely. Our organic traffic grew 340% in six months, and our conversion rates have never been higher. Their data-driven approach and transparent reporting make them an invaluable partner.&quot;
          </p>
          <h3 className="dm-testimonial-author">Sarah Mitchell</h3>
          <span className="dm-testimonial-role">CEO, TechVolve</span>
        </div>
      </section>

      <section className="dm-cta">
        <div className="dm-cta-content">
          <h2 className="dm-cta-title">Ready to Grow Your Business?</h2>
          <div className="dm-cta-divider" />
          <p className="dm-cta-text">Contact the best digital marketing agency in Alwar today!</p>
          <p className="dm-cta-text">Our experts are ready to help you get the results you need, Fast!</p>
          <p className="dm-cta-phone"><a href="tel:+919828605847" className="cta-phone-link">+91 - 9828605847</a></p>
        </div>
        <a href="https://wa.me/919828605847" target="_blank" rel="noopener noreferrer" className="btn-primary btn-send">Send Message on WhatsApp</a>
      </section>

      {/* FAQ Section */}
      <section className="dm-faq">
        <div className="dm-faq-header">
          <span className="dm-services-label">FAQ</span>
          <h2>Frequently Asked Questions About <span className="text-pink">Digital Marketing in Alwar</span></h2>
        </div>
        <div className="dm-faq-grid">
          <div className="dm-faq-item">
            <h3>Which is the best digital marketing agency in Alwar?</h3>
            <p>White Zone Media is the best digital marketing agency in Alwar with over 2000+ campaigns delivered and 920+ brands served. We offer comprehensive services including SEO, social media marketing, Google Ads, content marketing, and web development with measurable results.</p>
          </div>
          <div className="dm-faq-item">
            <h3>What digital marketing services does White Zone Media offer?</h3>
            <p>We offer complete digital marketing services including SEO (Search Engine Optimization), social media marketing, Google Ads management, content marketing, email marketing, web development, mobile app development, and brand strategy for businesses in Alwar and across India.</p>
          </div>
          <div className="dm-faq-item">
            <h3>How much does digital marketing cost in Alwar?</h3>
            <p>Digital marketing costs in Alwar vary based on services and business goals. At White Zone Media, we offer affordable packages starting from ₹5,000/month for basic SEO to ₹50,000+/month for comprehensive digital marketing. Contact us for a free consultation and custom quote.</p>
          </div>
          <div className="dm-faq-item">
            <h3>How long does SEO take to show results in Alwar?</h3>
            <p>SEO typically takes 3-6 months to show significant results in Alwar. However, at White Zone Media, we've helped clients see first-page rankings within 6 weeks for competitive keywords. The timeline depends on competition, current website state, and optimization efforts.</p>
          </div>
          <div className="dm-faq-item">
            <h3>Do you provide social media marketing services in Alwar?</h3>
            <p>Yes, White Zone Media is a leading social media marketing agency in Alwar. We manage Instagram, Facebook, LinkedIn, and Twitter accounts for businesses, creating engaging content strategies that build communities and drive conversions.</p>
          </div>
          <div className="dm-faq-item">
            <h3>Why should I choose White Zone Media over other agencies?</h3>
            <p>White Zone Media stands out as the best digital marketing agency in Alwar because of our data-driven approach, transparent reporting, dedicated account managers, and proven track record. We focus on measurable ROI, not just likes and followers. Call +91-9828605847 for a free consultation.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default DigitalMarketing
