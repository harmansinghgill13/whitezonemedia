import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import WzHeader from '../components/WzHeader'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import { workItems, getWorkBySlug } from '../data/work'
import './WorkCaseStudy.css'

/** Story blocks in the WPP case-study reading order. */
const storyBlocks = [
  { key: 'context', label: 'The context' },
  { key: 'challenge', label: 'The challenge' },
  { key: 'approach', label: 'The approach' },
  { key: 'work', label: 'The work' },
  { key: 'impact', label: 'The impact' },
]

function WorkCaseStudy() {
  const { slug } = useParams()
  const project = getWorkBySlug(slug)

  // Unknown slug — send them back to the work grid rather than a dead end.
  if (!project) return <Navigate to="/#work" replace />

  // Sibling case studies for the "more work" strip, excluding the current one.
  const more = workItems.filter((w) => w.slug !== project.slug).slice(0, 3)

  return (
    <div className="wcs">
      <SEO
        title={`${project.client} — ${project.tag}`}
        description={project.headline}
        ogImage={project.image}
        keywords={`${project.client}, ${project.tag}, ${project.sector}, White Zone Media case study`}
      />
      <WzHeader />

      <main className="wcs-main">
        {/* ===== MASTHEAD ===== */}
        <section className="wcs-mast">
          <Reveal className="wcs-eyebrow" as="div">
            <Link to="/#work" className="wcs-back">
              <ArrowLeft size={13} strokeWidth={1.75} /> Our work
            </Link>
            <span className="wcs-dot" aria-hidden="true" />
            <span>{project.tag}</span>
          </Reveal>

          <motion.h1
            className="wcs-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.client}
          </motion.h1>

          <Reveal className="wcs-headline" delay={120}>
            {project.headline}
          </Reveal>

          {/* Meta row — Client / Year / Sector, mirroring the reference */}
          <Reveal className="wcs-meta" delay={180} as="dl">
            <div className="wcs-meta-item">
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div className="wcs-meta-item">
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div className="wcs-meta-item">
              <dt>Sector</dt>
              <dd>{project.sector}</dd>
            </div>
          </Reveal>
        </section>

        {/* ===== HERO MEDIA ===== */}
        <Reveal className="wcs-hero-media">
          <img src={project.image} alt={`${project.client} — ${project.tag}`} fetchPriority="high" />
        </Reveal>

        {/* ===== STORY BLOCKS ===== */}
        <div className="wcs-story">
          {storyBlocks.map(({ key, label }, i) => (
            <Reveal className="wcs-block" key={key} delay={i * 40}>
              <h2 className="wcs-block-label">{label}</h2>
              <p className="wcs-block-body">{project[key]}</p>
            </Reveal>
          ))}

          {/* Pull-quote breaks the text column, as in the reference */}
          <Reveal className="wcs-quote" as="figure">
            <blockquote>
              <p>&ldquo;{project.quote.text}&rdquo;</p>
            </blockquote>
            <figcaption>
              <strong>{project.quote.author}</strong>
              <span>{project.quote.role}</span>
            </figcaption>
          </Reveal>
        </div>

        {/* ===== RESULTS ===== */}
        <section className="wcs-results" aria-label="Results">
          {project.results.map((r, i) => (
            <Reveal className="wcs-result" key={r.label} delay={i * 90}>
              <span className="wcs-result-num">{r.num}</span>
              <span className="wcs-result-label">{r.label}</span>
            </Reveal>
          ))}
        </section>

        {/* ===== CREDITS ===== */}
        <Reveal className="wcs-credits" as="dl">
          <div>
            <dt>Client</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt>Markets</dt>
            <dd>{project.markets}</dd>
          </div>
          <div>
            <dt>Capabilities</dt>
            <dd>{project.capabilities.join(', ')}</dd>
          </div>
          <div>
            <dt>Sector</dt>
            <dd>{project.sector}</dd>
          </div>
        </Reveal>

        {/* ===== MORE WORK ===== */}
        <section className="wcs-more" aria-label="More work">
          <Reveal className="wcs-more-head" as="div">
            <h2>More work</h2>
            <Link to="/#work" className="wcs-more-link">
              View all <ArrowUpRight size={14} strokeWidth={1.75} />
            </Link>
          </Reveal>
          <div className="wcs-more-grid">
            {more.map((w, i) => (
              <Reveal className="wcs-more-cell" key={w.slug} delay={i * 80}>
                <Link to={`/work/${w.slug}`} className="wcs-more-card">
                  <div className="wcs-more-media">
                    <img src={w.image} alt={`${w.client} — ${w.tag}`} loading="lazy" decoding="async" />
                  </div>
                  <span className="wcs-more-meta">
                    <span className="wcs-more-client">{w.client}</span>
                    <span className="wcs-more-tag">{w.tag}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default WorkCaseStudy
