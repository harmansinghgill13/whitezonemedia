import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { SITE_NAME, SITE_URL, pageMeta, SOCIAL_HANDLES, generateBreadcrumbSchema } from '../utils/seo-config'

/**
 * SEO component — injects meta tags, OG/Twitter cards, canonical URL,
 * keywords, and JSON-LD structured data into the document <head>.
 *
 * Props override the route-based defaults from seo-config.js.
 *
 * @param {string}  [props.title]       - Page title (appended with " | SITE_NAME")
 * @param {string}  [props.description] - Meta description
 * @param {string}  [props.canonical]   - Canonical URL path (defaults to current path)
 * @param {string}  [props.ogImage]     - OG image path relative to SITE_URL
 * @param {string}  [props.keywords]    - Comma-separated keywords
 * @param {object}  [props.jsonLd]      - Extra JSON-LD to merge (e.g. Article, BreadcrumbList)
 * @param {boolean} [props.noIndex]     - If true, sets robots noindex
 */
export default function SEO({
  title: customTitle,
  description: customDescription,
  canonical: customCanonical,
  ogImage: customOgImage,
  keywords: customKeywords,
  jsonLd,
  noIndex,
}) {
  const { pathname } = useLocation()

  // Match the route key — try exact first, then prefix match
  const defaults =
    pageMeta[pathname] || pageMeta[Object.keys(pageMeta).find((key) => pathname.startsWith(key))] || {}

  const title = customTitle ?? defaults.title ?? SITE_NAME
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
  const description = customDescription ?? defaults.description ?? ''
  const canonical = customCanonical ? `${SITE_URL}${customCanonical}` : `${SITE_URL}${pathname}`
  const ogImage = customOgImage ?? defaults.ogImage ?? '/favicon.svg'
  const keywords = customKeywords ?? defaults.keywords ?? ''
  const ogImageUrl = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`

  // Build structured data
  const schemas = [generateBreadcrumbSchema(pathname)]
  if (jsonLd) {
    schemas.push(jsonLd)
  }

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex, follow" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      {SOCIAL_HANDLES.twitter && <meta name="twitter:site" content={SOCIAL_HANDLES.twitter} />}

      {/* JSON-LD Structured Data */}
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
