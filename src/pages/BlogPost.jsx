import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import { getPostBySlug, getLatestPosts } from '../data/blog-posts'
import { SITE_URL, generateBlogPostSchema } from '../utils/seo-config'
import { db } from '../config/firebase'
import { doc, getDoc } from 'firebase/firestore'
import './BlogPost.css'

export default function BlogPost() {
  const { slug } = useParams()
  const [firestorePost, setFirestorePost] = useState(null)
  const [loading, setLoading] = useState(true)
  const staticPost = getPostBySlug(slug)
  const latestPosts = getLatestPosts(3)

  useEffect(() => {
    fetchFirestorePost()
  }, [slug])

  async function fetchFirestorePost() {
    try {
      const docRef = doc(db, 'blogs', slug)
      const docSnap = await getDoc(docRef)
      if (docSnap.exists()) {
        setFirestorePost(docSnap.data())
      }
    } catch (error) {
      console.error('Error fetching blog:', error)
    }
    setLoading(false)
  }

  const post = firestorePost || staticPost

  if (loading) {
    return (
      <div className="blog-post-page">
        <Header />
        <div className="blog-post-loading">Loading...</div>
        <Footer />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="blog-post-page">
        <SEO title="Post Not Found" description="The blog post you're looking for doesn't exist." noIndex />
        <Header />
        <section className="blog-post-not-found">
          <h1>Post Not Found</h1>
          <p>The blog post you're looking for doesn't exist or may have been removed.</p>
          <Link to="/blog" className="blog-post-back-link">&larr; Back to Blog</Link>
        </section>
        <Footer />
      </div>
    )
  }

  const title = post.title
  const description = post.description
  const content = post.content
  const date = post.date || post.createdAt
  const author = post.author || 'White Zone Media'

  const schema = generateBlogPostSchema(slug, { title, description, date })

  return (
    <div className="blog-post-page">
      <SEO
        title={title}
        description={description}
        canonical={`/blog/${slug}`}
        jsonLd={schema}
      />
      <Header />

      <article className="blog-post-article">
        <div className="blog-post-container">
          <Link to="/blog" className="blog-post-back-link">&larr; Back to Blog</Link>

          <header className="blog-post-header">
            <time className="blog-post-date" dateTime={date}>
              {new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <h1 className="blog-post-title">{title}</h1>
            <p className="blog-post-description">{description}</p>
            <span className="blog-post-author">By {author}</span>
          </header>

          <div className="blog-post-content-text">
            {renderMarkdown(content)}
          </div>

          <div className="blog-post-footer">
            <div className="blog-post-share">
              <span className="blog-post-share-label">Share this post:</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(`${SITE_URL}/blog/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-post-share-link"
                aria-label="Share on Twitter"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE_URL}/blog/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-post-share-link"
                aria-label="Share on LinkedIn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE_URL}/blog/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-post-share-link"
                aria-label="Share on Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>

            <Link to="/contact" className="blog-post-cta">
              Need help with your content? Let&apos;s talk
            </Link>
          </div>
        </div>
      </article>

      {latestPosts.length > 0 && (
        <section className="blog-post-latest">
          <div className="blog-post-container">
            <h2 className="blog-post-latest-title">Latest Posts</h2>
            <div className="blog-post-latest-grid">
              {latestPosts
                .filter((p) => p.slug !== slug)
                .slice(0, 2)
                .map((p) => (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className="blog-post-latest-card">
                    <h3 className="blog-post-latest-card-title">{p.title}</h3>
                    <p className="blog-post-latest-card-desc">{p.description}</p>
                    <span className="blog-post-latest-card-date">
                      {new Date(p.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}

function renderMarkdown(text) {
  if (!text) return null
  
  const html = text
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
    .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" style="max-width:100%;border-radius:8px;" />')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
  
  return <div dangerouslySetInnerHTML={{ __html: `<p>${html}</p>` }} />
}
