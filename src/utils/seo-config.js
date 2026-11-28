export const SITE_NAME = 'White Zone Media'
export const SITE_URL = 'https://whitezonemedia.com'
export const SITE_LOGO = '/favicon.svg'
export const ADDRESS = 'Office no. 416 A, Wonder Mall, Katla, Sector 7, Alwar, Rajasthan 301001'
export const PHONE = '+91-9828605847'
export const EMAIL = 'info@whitezonemedia.com'
export const SOCIAL_HANDLES = {
  instagram: '@whitezonemedia',
  linkedin: 'whitezonemedia',
  twitter: '@whitezonemedia',
  x: '@whitezonemedia',
  facebook: 'whitezonemedia',
  youtube: '@whitezonemedia',
}

const BASE_TITLE = SITE_NAME

/**
 * Per-page SEO metadata.
 * `route` key matches the path pattern (use `*` as catch-all suffix).
 */
export const pageMeta = {
  '/': {
    title: `Best Digital Marketing Agency in Alwar | Best Video Editors in Alwar | ${SITE_NAME}`,
    description:
      'White Zone Media is the best digital marketing agency in Alwar and best video editors in Alwar. We offer SEO, video editing, social media marketing, web development & more. Call +91-9828605847 for free consultation.',
    keywords:
      'best digital marketing agency in alwar, best video editors in alwar, digital marketing company in alwar, video editing company in alwar, SEO services alwar, social media marketing alwar, video editing services alwar, digital marketing agency rajasthan',
    ogImage: '/services page.png',
  },
  '/about': {
    title: `About Us | ${SITE_NAME} | Best Digital Marketing Agency in Alwar`,
    description:
      'Learn about White Zone Media — the best digital marketing agency in Alwar. Our mission, team, and expertise in video editing and digital marketing. Based in Alwar, Rajasthan, serving clients worldwide.',
    keywords: 'about white zone media, best digital marketing agency in alwar, video editing company alwar, digital marketing agency alwar rajasthan',
    ogImage: '/abouthero.png',
  },
  '/video-editing': {
    title: `Best Video Editors in Alwar | Professional Video Editing Services | ${SITE_NAME}`,
    description:
      'White Zone Media is the best video editing company in Alwar. Professional video editing services for YouTube, Instagram Reels, corporate videos & cinematic editing. Get a free quote today!',
    keywords: 'best video editors in alwar, video editing services in alwar, best video editing company in alwar, youtube editing alwar, reels editing alwar, corporate video editing alwar, cinematic video editing rajasthan',
    ogImage: '/services page.png',
  },
  '/digital-marketing': {
    title: `Best Digital Marketing Agency in Alwar | SEO & Marketing Services | ${SITE_NAME}`,
    description:
      'White Zone Media is the best digital marketing agency in Alwar. We offer SEO, social media marketing, Google Ads, content marketing & more. Get measurable results for your business. Call now!',
    keywords: 'best digital marketing agency in alwar, digital marketing services in alwar, SEO company in alwar, social media marketing alwar, Google Ads management alwar, digital marketing company rajasthan',
    ogImage: '/services page.png',
  },
  '/portfolio': {
    title: `Portfolio | ${SITE_NAME} | Best Digital Marketing & Video Editing in Alwar`,
    description:
      'Browse our best video editing and digital marketing work from our Alwar studio. See how we help creators and brands grow with stunning content.',
    keywords: 'video editing portfolio alwar, digital marketing portfolio rajasthan, client work alwar, best digital marketing agency in alwar',
    ogImage: '/portfolio page.png',
  },
  '/blog': {
    title: `Blog | ${SITE_NAME} | Digital Marketing & Video Editing Tips from Alwar`,
    description:
      'Digital marketing tips, video editing tutorials, SEO strategies, YouTube growth hacks, and industry insights from the White Zone Media team in Alwar, Rajasthan.',
    keywords: 'digital marketing blog alwar, video editing tips rajasthan, SEO tips alwar, youtube growth alwar, content strategy alwar',
    ogImage: '/services page.png',
  },
  '/contact': {
    title: `Contact Us | ${SITE_NAME} | Best Digital Marketing Agency in Alwar`,
    description:
      'Get in touch with White Zone Media in Alwar, Rajasthan. Start your project with a free consultation. We reply within 24 hours. Call +91-9828605847.',
    keywords: 'contact white zone media alwar, digital marketing consultation alwar, video editing quote alwar, best digital marketing agency in alwar contact',
    ogImage: '/contact us.png',
  },
  '/careers': {
    title: `Careers | ${SITE_NAME} | Jobs in Alwar, Rajasthan`,
    description:
      'Join the White Zone Media team in Alwar, Rajasthan. Explore career opportunities in video editing, digital marketing, and creative production.',
    keywords: 'careers alwar, video editing jobs alwar rajasthan, digital marketing jobs alwar, creative agency careers alwar',
    ogImage: '/careers page.png',
  },
}

/**
 * Generate BreadcrumbList JSON-LD for a given path.
 * Splits path by "/" to build breadcrumb trail.
 */
export function generateBreadcrumbSchema(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  const itemListElement = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
    ...segments.map((seg, i) => ({
      '@type': 'ListItem',
      position: i + 2,
      name: seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      item: `${SITE_URL}/${segments.slice(0, i + 1).join('/')}`,
    })),
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  }
}

/**
 * Generate Article JSON-LD schema for blog posts.
 */
export function generateBlogPostSchema(slug, post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: post.ogImage || `${SITE_URL}/favicon.svg`,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${SITE_LOGO}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${slug}`,
    },
  }
}
