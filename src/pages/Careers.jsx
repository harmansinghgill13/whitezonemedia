import Header from '../components/Header'
import Footer from '../components/Footer'
import './Careers.css'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import overlayShadow from '../assets/Overlay+Shadow.png'
import overlayShadow1 from '../assets/Overlay+Shadow-1.png'
import overlayShadow2 from '../assets/Overlay+Shadow-2.png'
import carrierHero from '../assets/carrierhero.png'

const values = [
  {
    title: 'Innovation',
    description: 'We push the boundaries of what\'s possible in cloud infrastructure and AI, encouraging "radical experiments" that lead to breakthrough solutions for our clients.',
    icon: '🚀'
  },
  {
    title: 'Collaboration',
    description: 'No silos allowed. Our engineering, design, and product teams work in a synchronized rhythm to ensure every line of code serves a human purpose.',
    icon: '🤝'
  },
  {
    title: 'Ownership',
    description: 'We empower every individual to own their projects from conception to deployment. You are the architect of your impact here.',
    icon: '🎯'
  }
]

const benefits = [
  {
    title: 'Remote-First Work',
    description: 'Work from where you thrive. We support remote hubs and home-office setups worldwide.',
    icon: '🏠'
  },
  {
    title: 'Professional Development',
    description: 'Annual $5k learning stipend for courses, conferences, and certifications.',
    icon: '📚'
  },
  {
    title: 'Health & Wellness',
    description: 'Comprehensive global healthcare, mental health support, and gym memberships.',
    icon: '💪'
  },
  {
    title: 'Equity Packages',
    description: 'Own a piece of the future with our generous stock option programs.',
    icon: '📈'
  }
]

const openRoles = [
  { title: 'Senior Full Stack Developer', tags: ['Remote', 'Engineering'] },
  { title: 'Senior Full Stack Developer', tags: ['Remote', 'Engineering'] },
  { title: 'Senior Full Stack Developer', tags: ['Remote', 'Engineering'] }
]

const lifeAtWZM = [
  { image: overlayShadow, caption: 'Our HQ Hub' },
  { image: overlayShadow1, caption: 'Monthly Team Mixers' },
  { image: overlayShadow2, caption: 'Collaborative Workspace' }
]

const teamMembers = [
  { name: 'Sarah Kim', role: 'UI/UX Designer', image: 'https://placehold.co/84x84', active: false },
  { name: 'David Chen', role: 'Web Developer', image: 'https://placehold.co/84x84', active: false },
  { name: 'Maya Patel', role: 'SEO Marketing', image: 'https://placehold.co/84x84', active: true },
  { name: 'Alex Rivera', role: 'Brand Strategy', image: 'https://placehold.co/84x84', active: false }
]

function Careers() {
  return (
    <div className="careers-page">
      <SEO />
      <Header />

      {/* Hero Section */}
      <section className="careers-hero">
        <img src={carrierHero} alt="Careers at White Zone Media" className="careers-hero-image" />
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="values-container">
          <Reveal><div className="section-header">
            <h2 className="section-title">Values that Drive Us</h2>
            <div className="section-divider" />
          </div></Reveal>
          <div className="values-grid">
            {values.map((value, index) => (
              <Reveal key={index} delay={index * 80} className="value-card">
                <div className="value-icon">
                  <span>{value.icon}</span>
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-container">
          <Reveal><div className="section-header">
            <h2 className="section-title">Beyond the Paycheck</h2>
            <p className="section-subtitle">
              We invest in our people because you are our greatest asset. Our benefits are designed to support your life, not just your work.
            </p>
          </div></Reveal>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <Reveal key={index} delay={index * 80} className="benefit-card">
                <div className="benefit-icon">
                  <span>{benefit.icon}</span>
                </div>
                <div className="benefit-body">
                  <h3 className="benefit-title">{benefit.title}</h3>
                  <p className="benefit-description">{benefit.description}</p>
                </div>
                <div className="benefit-dots">
                  <span className="benefit-dot" />
                  <span className="benefit-dot" />
                  <span className="benefit-dot" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section className="roles-section">
        <div className="roles-container">
          <h2 className="roles-title">Open Roles</h2>
          <div className="roles-list">
            {openRoles.map((role, index) => (
              <div key={index} className="role-card">
                <div className="role-info">
                  <h3 className="role-title">{role.title}</h3>
                  <div className="role-tags">
                    {role.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="role-tag">{tag}</span>
                    ))}
                  </div>
                </div>
                <button className="apply-btn">Apply</button>
              </div>
            ))}
          </div>
          <div className="roles-cta">
            <p className="roles-cta-text">Don&apos;t see a role that fits?</p>
            <p className="roles-cta-link">Send us your resume anyway →</p>
          </div>
        </div>
      </section>

      {/* Life at WZM Section */}
      <section className="life-section">
        <div className="life-container">
          <Reveal><div className="section-header">
            <h2 className="section-title">Life at wzm</h2>
            <p className="section-subtitle">
              Where innovation meets balance. Explore our collaborative workspaces and vibrant team culture.
            </p>
          </div></Reveal>
          <div className="life-grid">
            {lifeAtWZM.map((item, index) => (
              <div key={index} className="life-card">
                <div className="life-image">
                  <img src={item.image} alt={item.caption} />
                </div>
                <p className="life-caption">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="team-section">
        <div className="team-container">
          <div className="team-header">
            <div className="team-dots">
              {[...Array(9)].map((_, i) => (
                <span key={i} className="team-dot" />
              ))}
            </div>
            <h2 className="team-title">Our Team Members</h2>
          </div>
          <div className="team-list">
            {teamMembers.map((member, index) => (
              <div key={index} className={`team-member ${member.active ? 'active' : ''}`}>
                <div className="member-info">
                  <img src={member.image} alt={member.name} className="member-avatar" />
                  <div className="member-name-box">
                    <div className="name-border" />
                    <div className="name-dots top">
                      <span className="name-dot" />
                      <span className="name-dot" />
                    </div>
                    <div className="name-dots bottom">
                      <span className="name-dot" />
                      <span className="name-dot" />
                    </div>
                    <span className="member-name">{member.name}</span>
                  </div>
                </div>
                <span className="member-role">{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Got New Project?</h2>
          <div className="cta-divider" />
          <p className="cta-subtitle">Call us now for rapid support to this number.</p>
          <p className="cta-subtitle">Our experts are ready to help you get the results you need, Fast!</p>
          <p className="cta-phone"><a href="tel:+919828605847" className="cta-phone-link">+91 - 9828605847</a></p>
          <a href="https://wa.me/919828605847" target="_blank" rel="noopener noreferrer" className="cta-button">
            <span>Send Message</span>
            <span className="cta-arrow">→</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Careers
