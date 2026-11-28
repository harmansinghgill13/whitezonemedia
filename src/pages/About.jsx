import Header from '../components/Header'
import Footer from '../components/Footer'
import { useState } from 'react'
import SEO from '../components/SEO'
import about1Img from '../assets/about1.png'
import aboutHeroImg from '../assets/abouthero.png'
import about3Img from '../assets/about 3.png'
import statsClutch from '../assets/stats-clutch 1.png'
import statsGoodfirm from '../assets/stats-goodfirm 1.png'
import statsGoogle from '../assets/stats-google 1.png'
import missionIcon from '../assets/mission-icon 1.png'
import missionImg from '../assets/mission-img 1.png'
import whyChooseImg2 from '../assets/why choose (2).png'
import hurryUpImg from '../assets/Hurry-up 1.png'
import projectsCompletedImg from '../assets/Projects-completed 1.png'
import satisfiedClientsImg from '../assets/Satisfied-Clients 1.png'
import awardsWinImg from '../assets/Awards-win 1.png'
import './About.css'
import useFormSubmit from '../hooks/useFormSubmit'
import Reveal from '../components/Reveal'

function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const { status, message, submit } = useFormSubmit()

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const success = await submit({
      subject: 'New Appointment Request - About Page',
      from_name: formData.name || 'About Page Visitor',
      ...formData,
    })
    if (success) {
      setFormData({ name: '', email: '', phone: '', message: '' })
    }
  }

  return (
    <div className="about-page">
      <SEO />
      <Header />

      {/* HERO */}
      <section className="about-hero">
        <img src={aboutHeroImg} alt="About Hero" className="about-hero-image" />
      </section>

      {/* ABOUT COMPANY */}
      <Reveal><section className="about-company">
        <div className="about-company-inner">
          <img src={about1Img} alt="About Company" />
        </div>
      </section></Reveal>

      {/* PARTNER LOGOS */}
      <section className="about-partners">
        <div className="partners-track">
          <img src={statsClutch} alt="Clutch" />
          <img src={statsGoodfirm} alt="GoodFirms" />
          <img src={statsGoogle} alt="Google" />
          <img src={statsClutch} alt="Clutch" />
          <img src={statsGoodfirm} alt="GoodFirms" />
        </div>
      </section>

      {/* ABOUT 3 IMAGE */}
      <section className="about-image-section">
        <img src={about3Img} alt="About" className="about-image-full" />
      </section>

      {/* MISSION */}
      <section className="mission-section">
        <div className="mission-inner">
          <Reveal direction="left" distance={40}><img src={missionImg} alt="Mission Image" className="mission-image" /></Reveal>
          <Reveal direction="right" distance={40} className="mission-card">
            <div className="mission-card-content">
              <img src={missionIcon} alt="Mission" />
              <h3>OUR MISSION</h3>
            </div>
            <p>Mission is to empower 1K+ businesses globally to dominate their market segments by providing agile, & innovative digital marketing strategies. Through precise execution & continuous optimization, we help businesses reach their full potential, outshine competitors, and deliver value to their customers, thriving in the ever-evolving digital landscape.</p>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE WZM */}
      <Reveal><section className="why-section">
        <div className="why-inner">
          <div className="why-content">
            <span className="why-label">WHY CHOOSE WZM</span>
            <h2>Reason For Choosing Our Digital Agency</h2>
            <p className="why-paragraph">White Zone Media (WZM) offers creative, data-driven digital marketing solutions that enhance brand visibility, drive targeted growth, and deliver measurable results. With a focus on transparency, innovation, and client success, we help businesses build a strong and lasting digital presence.</p>
            <div className="skills-section">
              <div className="skill-bar">
                <div className="skill-header">
                  <span className="skill-name">Digital Marketing</span>
                  <span className="skill-percent">85%</span>
                </div>
                <div className="skill-track">
                  <div className="skill-fill" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="skill-bar">
                <div className="skill-header">
                  <span className="skill-name">Meta Ads</span>
                  <span className="skill-percent">95%</span>
                </div>
                <div className="skill-track">
                  <div className="skill-fill" style={{ width: '95%' }}></div>
                </div>
              </div>
              <div className="skill-bar">
                <div className="skill-header">
                  <span className="skill-name">Video Editing</span>
                  <span className="skill-percent">80%</span>
                </div>
                <div className="skill-track">
                  <div className="skill-fill" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </div>
          <img src={whyChooseImg2} alt="Why Choose WZM 2" className="why-image-large" />
        </div>
      </section></Reveal>

      {/* OUR JOURNEY */}
      <Reveal><section className="journey-section">
        <div className="journey-inner">
<div className="journey-header">
            <div className="journey-title-row">
              <h2 className="journey-title">Our Journey</h2>
              <div className="journey-dots">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="journey-dot" />
                ))}
              </div>
            </div>
            <p className="journey-desc">Pizza ipsum dolor meat lovers buffalo. Extra broccoli parmesan ricotta garlic dolor sauce marinara Chicago marinara. Tomato dolor pesto pesto Bianca pesto roll onions.</p>
            <div className="journey-steps">
              <div className="journey-row">
                <div className="journey-step">
                  <div className="step-number">1</div>
                  <div className="step-text">
                    <h4>Discover</h4>
                    <p>Pizza ipsum dolor meat lovers buffalo. Extra broccoli parmesan.</p>
                  </div>
                </div>
                <div className="journey-step">
                  <div className="step-number">2</div>
                  <div className="step-text">
                    <h4>Discover</h4>
                    <p>Pizza ipsum dolor meat lovers buffalo. Extra broccoli parmesan.</p>
                  </div>
                </div>
              </div>
              <div className="journey-row journey-row-bottom">
                <div className="journey-step">
                  <div className="step-number">3</div>
                  <div className="step-text">
                    <h4>Discover</h4>
                    <p>Pizza ipsum dolor meat lovers buffalo. Extra broccoli parmesan.</p>
                  </div>
                </div>
                <div className="journey-step">
                  <div className="step-number">4</div>
                  <div className="step-text">
                    <h4>Discover</h4>
                    <p>Pizza ipsum dolor meat lovers buffalo. Extra broccoli parmesan.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
      </section></Reveal>

      {/* APPOINTMENT */}
      <Reveal><section className="appointment-section">
        <div className="appointment-stats">
          <div className="stats-item">
            <img alt="icon" src={projectsCompletedImg} />
            <div className="stats-item-text">
              <span className="stats-number">1500+</span>
              <span className="stats-label">Projects <br />Completed</span>
            </div>
          </div>
          <div className="stats-item">
            <img alt="icon" src={satisfiedClientsImg} />
            <div className="stats-item-text">
              <span className="stats-number">500+</span>
              <span className="stats-label">Satisfied Clients</span>
            </div>
          </div>
          <div className="stats-item">
            <img alt="icon" src={awardsWinImg} />
            <div className="stats-item-text">
              <span className="stats-number">10+</span>
              <span className="stats-label">Awards Win</span>
            </div>
          </div>
        </div>
        <div className="appointment-bg">
          <div className="appointment-inner">
            <div className="appointment-form-side">
              <div className="appointment-header">
                <span>MAKE AN APPOINTMENT</span>
                <h2>Start New Project With Us</h2>
              </div>
              <form className="appointment-form" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="email" value={formData.email} onChange={handleChange} required />
                <input type="tel" name="phone" placeholder="phone No." value={formData.phone} onChange={handleChange} required />
                <textarea name="message" placeholder="message" rows={6} value={formData.message} onChange={handleChange} />
                <button type="submit" className="btn-primary appointment-submit" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending...' : 'submit'}
                </button>
                {message && (
                  <p className={`form-feedback ${status === 'success' ? 'feedback-success' : 'feedback-error'}`}>
                    {message}
                  </p>
                )}
              </form>
            </div>
            <img src={hurryUpImg} alt="Appointment" className="appointment-image" />
          </div>
        </div>
      </section></Reveal>

      <Footer />
    </div>
  )
}

export default About
