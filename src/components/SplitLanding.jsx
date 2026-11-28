import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import logoImg from '../assets/logo.png'
import seoVideo from '../assets/seo.mp4'
import sv1 from '../assets/sv1.mp4'
import sv2 from '../assets/sv2.mp4'
import sv3 from '../assets/sv3.mp4'
import sv4 from '../assets/sv4.mp4'
import sv5 from '../assets/sv5.mp4'
import sv6 from '../assets/sv6.mp4'
import sv7 from '../assets/sv7.mp4'
import './SplitLanding.css'

const videoItems = [sv1, sv2, sv3, sv4, sv5, sv6, sv7]

gsap.registerPlugin(ScrollTrigger)

function formatMetric(value) {
  if (value >= 1e9) return (value / 1e9).toFixed(1).replace(/\.0$/, '')
  if (value >= 1e6) return (value / 1e6).toFixed(1).replace(/\.0$/, '')
  return Math.round(value).toLocaleString('en-US')
}

function SplitLanding() {
  const [hoverSide, setHoverSide] = useState(null)
  const [videoIndex, setVideoIndex] = useState(0)
  const [exitSide, setExitSide] = useState(null)
  const videoIntervalRef = useRef(null)
  const exitInProgressRef = useRef(false)
  const rootRef = useRef(null)
  const navigate = useNavigate()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      const animateCounters = (tl, scope = '') => {
        document.querySelectorAll(`${scope} .metric-value`).forEach(el => {
          const target = parseFloat(el.dataset.count || '0')
          const suffix = el.dataset.suffix || ''
          const proxy = { v: 0 }
          el.textContent = '0' + suffix
          tl.fromTo(el, { filter: 'blur(6px)' }, { filter: 'blur(0px)', duration: 2.4 }, 1.8)
          tl.to(proxy, {
            v: target,
            duration: 2.4,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = formatMetric(proxy.v) + suffix },
          }, 1.8)
          tl.fromTo(el, { textShadow: '0 0 22px rgba(255, 255, 255, 0.85)' }, { textShadow: '0 0 0px rgba(255, 255, 255, 0)', duration: 1.4 }, 3.9)
          tl.fromTo(el, { scale: 1.07 }, { scale: 1, duration: 0.55, ease: 'power3.out' }, 3.9)
        })
      }

      const clearArrowTransforms = () => {
        document.querySelectorAll('.cta-arrow').forEach(el => gsap.set(el, { clearProps: 'transform,opacity' }))
      }

      mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo('.seo-side', { xPercent: -100 }, { xPercent: 0, duration: 1.35, ease: 'power4.inOut' }, 0.05)
          .fromTo('.video-side', { xPercent: 100 }, { xPercent: 0, duration: 1.35, ease: 'power4.inOut' }, 0.05)
          .fromTo('.preview-video', { scale: 1.16 }, { scale: 1, duration: 2.6, ease: 'power2.out' }, 0.25)
          .fromTo('.media-gradient, .media-vignette', { opacity: 0 }, { opacity: 1, duration: 1.3 }, 0.6)
          .fromTo('.seam-light', { width: '2px', opacity: 0 }, { width: '140px', opacity: 1, duration: 0.9, ease: 'power2.inOut' }, 0.5)
          .to('.seam-light', { width: '0px', opacity: 0, duration: 0.7, ease: 'power2.inOut' }, 1.15)
          .fromTo('.divider-line', { scaleY: 0 }, { scaleY: 1, duration: 1.05, ease: 'power3.inOut' }, 0.7)
          .fromTo('.split-logo', { y: -26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.75)
          .fromTo('.content-badge', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 1.0)
          .fromTo(
            '.title-line',
            { clipPath: 'inset(0 0 100% 0)', yPercent: 18, filter: 'blur(14px)' },
            { clipPath: 'inset(0 0 0% 0)', yPercent: 0, filter: 'blur(0px)', duration: 1.05, ease: 'power4.out', stagger: 0.13 },
            1.15
          )
          .fromTo('.side-desc', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 1.5)
          .fromTo('.content-metrics', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 1.6)
          .fromTo('.side-cta', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.7)
          .fromTo('.side-glow', { opacity: 0 }, { opacity: 1, duration: 1.8 }, 0.9)
          .to('.seo-side .side-glow', { xPercent: 7, yPercent: 6, duration: 11, ease: 'sine.inOut', repeat: -1, yoyo: true }, 2.2)
          .to('.video-side .side-glow', { xPercent: -7, yPercent: 6, duration: 11, ease: 'sine.inOut', repeat: -1, yoyo: true }, 2.2)
          .to('.preview-video', { scale: 1.04, duration: 16, ease: 'sine.inOut', repeat: -1, yoyo: true }, 2.9)
          .fromTo('.cta-arrow', { x: 8, opacity: 0.7 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 2.15)
          .call(clearArrowTransforms, [], 2.75)

        animateCounters(tl, '')

        const emberColors = {
          seo: ['#ec4899', '#f9a8d4'],
          video: ['#f97316', '#fdba74'],
        }
        const embers = []
        const spawnEmbers = () => {
          Object.entries(emberColors).forEach(([side, colors]) => {
            const host = document.querySelector(`.${side}-side .side-media`)
            if (!host) return
            for (let i = 0; i < 8; i++) {
              const el = document.createElement('span')
              el.className = 'ember'
              const size = gsap.utils.random(2, 5)
              const color = gsap.utils.random(0, 1) > 0.5 ? colors[0] : colors[1]
              const left = gsap.utils.random(10, 88)
              el.style.cssText = `left:${left}%;width:${size}px;height:${size}px;background:${color};color:${color};box-shadow:0 0 ${gsap.utils.random(6, 14)}px ${color};`
              host.appendChild(el)
              embers.push(el)
              const dur = gsap.utils.random(7, 15)
              const travel = host.clientHeight + 80
              gsap.timeline({ delay: gsap.utils.random(0, 9) })
                .fromTo(el, { y: 0, opacity: 0 }, { y: -travel, duration: dur, ease: 'none' }, 0)
                .fromTo(el, { opacity: 0 }, { opacity: gsap.utils.random(0.35, 0.7), duration: 1.5 }, 0.3)
                .to(el, { opacity: 0, duration: 1.5 }, dur - 1.5)
                .repeat(-1)
            }
          })
        }
        spawnEmbers()

        const parallaxCleanups = []
        ;['.seo-side', '.video-side'].forEach(sel => {
          const side = document.querySelector(sel)
          const media = side.querySelector('.media-frame')
          const glow = side.querySelector('.side-glow')
          const mX = gsap.quickTo(media, 'x', { duration: 0.8, ease: 'power3.out' })
          const mY = gsap.quickTo(media, 'y', { duration: 0.8, ease: 'power3.out' })
          const gX = gsap.quickTo(glow, 'x', { duration: 1.2, ease: 'power3.out' })
          const gY = gsap.quickTo(glow, 'y', { duration: 1.2, ease: 'power3.out' })
          const onMove = e => {
            const r = side.getBoundingClientRect()
            const nx = (e.clientX - r.left) / r.width - 0.5
            const ny = (e.clientY - r.top) / r.height - 0.5
            mX(-nx * 18)
            mY(-ny * 12)
            gX(nx * 26)
            gY(ny * 18)
          }
          side.addEventListener('mousemove', onMove)
          parallaxCleanups.push(() => side.removeEventListener('mousemove', onMove))
        })

        return () => {
          embers.forEach(el => el.remove())
          parallaxCleanups.forEach(cleanup => cleanup())
        }
      })

      mm.add('(max-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo('.seo-side', { yPercent: -8, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9 }, 0)
          .fromTo('.split-logo', { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.25)
          .fromTo('.seo-side .content-badge', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.35)
          .fromTo(
            '.seo-side .title-line',
            { clipPath: 'inset(0 0 100% 0)', yPercent: 14, filter: 'blur(10px)' },
            { clipPath: 'inset(0 0 0% 0)', yPercent: 0, filter: 'blur(0px)', duration: 0.85, stagger: 0.1 },
            0.45
          )
          .fromTo(
            '.seo-side .side-desc, .seo-side .content-metrics, .seo-side .side-cta',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 },
            0.75
          )
          .fromTo('.seo-side .side-glow', { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.4)
          .to('.seo-side .side-glow', { xPercent: 8, yPercent: 6, duration: 11, ease: 'sine.inOut', repeat: -1, yoyo: true }, 1.6)
          .fromTo('.cta-arrow', { x: 8, opacity: 0.7 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 1.35)
          .call(clearArrowTransforms, [], 1.95)

        animateCounters(tl, '.seo-side')

        const tl2 = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '.video-side', start: 'top 85%' },
        })

        tl2.fromTo('.video-side', { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9 }, 0)
          .fromTo('.video-side .content-badge', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.2)
          .fromTo(
            '.video-side .title-line',
            { clipPath: 'inset(0 0 100% 0)', yPercent: 14, filter: 'blur(10px)' },
            { clipPath: 'inset(0 0 0% 0)', yPercent: 0, filter: 'blur(0px)', duration: 0.85, stagger: 0.1 },
            0.35
          )
          .fromTo(
            '.video-side .side-desc, .video-side .content-metrics, .video-side .side-cta',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 },
            0.6
          )
          .fromTo('.video-side .side-glow', { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.15)
          .to('.video-side .side-glow', { xPercent: -8, yPercent: 6, duration: 11, ease: 'sine.inOut', repeat: -1, yoyo: true }, 1.6)
          .fromTo('.cta-arrow', { x: 8, opacity: 0.7 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 1.35)
          .call(clearArrowTransforms, [], 1.95)

        animateCounters(tl2, '.video-side')
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (hoverSide === 'video') {
      videoIntervalRef.current = setInterval(() => {
        setVideoIndex(prev => (prev + 1) % videoItems.length)
      }, 3000)
    } else {
      clearInterval(videoIntervalRef.current)
    }
    return () => clearInterval(videoIntervalRef.current)
  }, [hoverSide])

  useEffect(() => {
    if (!exitSide) return
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const path = exitSide === 'seo' ? '/digital-marketing' : '/video-editing'
    const tl = gsap.timeline()

    if (isMobile) {
      tl.to('.split-landing', { opacity: 0, scale: 1.04, duration: 0.55, ease: 'power2.inOut' })
    } else {
      tl.to(`.${exitSide}-side`, { width: '100%', duration: 0.85, ease: 'power4.inOut' }, 0)
        .to(`.${exitSide === 'seo' ? 'video' : 'seo'}-side`, { width: '0%', opacity: 0.35, duration: 0.85, ease: 'power4.inOut' }, 0)
        .to('.split-landing', { opacity: 0, duration: 0.45 }, 0.55)
    }

    tl.eventCallback('onComplete', () => navigate(path))
    return () => tl.kill()
  }, [exitSide, navigate])

  const handleSideClick = side => {
    if (exitInProgressRef.current) return
    exitInProgressRef.current = true
    setHoverSide(null)
    setExitSide(side)
  }

  const handleVideoClick = () => handleSideClick('video')
  const handleSeoClick = () => handleSideClick('seo')

  return (
    <div ref={rootRef} className={`split-landing ${hoverSide || ''} ${exitSide ? 'exiting' : ''}`}>
      <div className="split-container">
        {/* SEO SIDE - LEFT */}
        <div
          className="split-side seo-side"
          onMouseEnter={() => setHoverSide('seo')}
          onMouseLeave={() => setHoverSide(null)}
          onClick={handleSeoClick}
        >
          <div className="side-media" aria-hidden="true">
            <div className="media-frame">
              <video
                className="preview-video"
                autoPlay
                loop
                muted
                playsInline
                src={seoVideo}
              />
              <div className="media-gradient" />
              <div className="media-vignette" />
              <div className="side-glow" />
            </div>
            <div className="media-accent-bar" aria-hidden="true" />
          </div>

          <div className="side-content">
            <div className="content-badge">
              <span className="badge-ring" aria-hidden="true">
                <span className="badge-dot" />
              </span>
              <span className="badge-text">Digital Growth Partner</span>
            </div>

            <h1 className="side-title">
              <span className="title-line">Dominate Search.</span>
              <span className="title-line title-accent">Own Your Market.</span>
            </h1>

            <p className="side-desc">
              Precision SEO & performance marketing that compounds. We build authority, capture intent, and turn visibility into revenue.
            </p>

            <div className="content-metrics" aria-label="Results">
              <div className="metric">
                <span className="metric-value" data-count="920" data-suffix="+">920+</span>
                <span className="metric-label">Brands Scaled</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric">
                <span className="metric-value" data-count="2000" data-suffix="+">2,000+</span>
                <span className="metric-label">Campaigns Delivered</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric">
                <span className="metric-value" data-count="1500000000" data-suffix="B+">1.5B+</span>
                <span className="metric-label">Impressions Generated</span>
              </div>
            </div>

            <button className="side-cta" type="button" aria-label="Explore our digital marketing services">
              <span className="cta-text">Explore Services</span>
              <span className="cta-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* VIDEO EDITING SIDE - RIGHT */}
        <div
          className="split-side video-side"
          onMouseEnter={() => setHoverSide('video')}
          onMouseLeave={() => setHoverSide(null)}
          onClick={handleVideoClick}
        >
          <div className="side-media" aria-hidden="true">
            <div className="media-frame">
              <video
                className="preview-video"
                autoPlay
                loop
                muted
                playsInline
                src={videoItems[videoIndex]}
                poster={videoItems[0]}
              />
              <div className="media-gradient" />
              <div className="media-vignette" />
              <div className="side-glow" />
            </div>
            <div className="media-accent-bar" aria-hidden="true" />
          </div>

          <div className="side-content">
            <div className="content-badge">
              <span className="badge-ring" aria-hidden="true">
                <span className="badge-dot" />
              </span>
              <span className="badge-text">Premier Post-Production</span>
            </div>

            <h1 className="side-title">
              <span className="title-line">Craft Stories.</span>
              <span className="title-line title-accent">Command Attention.</span>
            </h1>

            <p className="side-desc">
              Cinematic editing for creators & brands. High-retention pacing, color science, sound design — every frame engineered to perform.
            </p>

            <div className="content-metrics" aria-label="Results">
              <div className="metric">
                <span className="metric-value" data-count="500" data-suffix="+">500+</span>
                <span className="metric-label">Videos Delivered</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric">
                <span className="metric-value" data-count="170" data-suffix="+">170+</span>
                <span className="metric-label">Active Creators</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric">
                <span className="metric-value" data-count="170000000" data-suffix="M+">170M+</span>
                <span className="metric-label">Total Views</span>
              </div>
            </div>

            <button className="side-cta" type="button" aria-label="View our video editing portfolio">
              <span className="cta-text">View Portfolio</span>
              <span className="cta-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Seam Light */}
      <div className="seam-light" aria-hidden="true" />

      {/* Center Divider */}
      <div className="center-divider" aria-hidden="true">
        <div className="divider-line" />
      </div>

      {/* Logo */}
      <button
        className="split-logo"
        type="button"
        onClick={() => navigate('/home')}
        aria-label="White Zone Media — Go to home page"
      >
        <img src={logoImg} alt="White Zone Media" />
      </button>

      </div>
  )
}

export default SplitLanding
