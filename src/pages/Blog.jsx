import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './Blog.css'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import { blogPosts as staticBlogPosts } from '../data/blog-posts'
import { db } from '../config/firebase'
import { collection, getDocs } from 'firebase/firestore'

const categories = [
  'All',
  'Digital Marketing',
  'Video Editing',
  'SEO',
  'Social Media',
  'Web Development',
  'Business',
]

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [firestoreBlogs, setFirestoreBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFirestoreBlogs()
  }, [])

  async function fetchFirestoreBlogs() {
    try {
      const snapshot = await getDocs(collection(db, 'blogs'))
      const blogs = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(blog => blog.status === 'published')
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      setFirestoreBlogs(blogs)
    } catch (error) {
      console.error('Error fetching blogs:', error)
    }
    setLoading(false)
  }

  const staticPosts = staticBlogPosts.map((post, i) => ({
    id: `static-${i}`,
    img: post.ogImage || 'https://placehold.co/360x248',
    slug: post.slug,
    author: 'White Zone Media',
    date: new Date(post.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    title: post.title,
    desc: post.description,
    source: 'static'
  }))

  const firestorePosts = firestoreBlogs.map(post => ({
    id: post.slug || post.id,
    img: post.ogImage || 'https://placehold.co/360x248',
    slug: post.slug,
    author: post.author || 'White Zone Media',
    date: new Date(post.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    title: post.title,
    desc: post.description,
    category: post.category || '',
    source: 'firestore'
  }))

  const allPosts = [...firestorePosts, ...staticPosts]

  const filteredPosts = selectedCategory === 'All'
    ? allPosts
    : allPosts.filter(post =>
        post.category?.toLowerCase() === selectedCategory.toLowerCase()
      )

  return (
    <div className="blog-page">
      <SEO />
      <Header />

      <section className="blog-hero">
        <div className="blog-hero-bg">Blog</div>
        <div className="blog-hero-container">
          <h1 className="blog-hero-title">
            <span className="hero-title-dark">Digital Marketing & Video Editing </span>
            <span className="hero-title-pink">Blog</span>
          </h1>
          <p className="blog-hero-desc">
            Tips, guides, and insights from the best digital marketing agency in Alwar
          </p>
        </div>
      </section>

      <section className="blog-layout">
        <aside className="blog-sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-heading">Categories</h3>
            <div className="category-list">
              {categories.map((cat) => (
                <label key={cat} className="category-radio">
                  <input
                    type="radio"
                    name="category"
                    value={cat}
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                  />
                  <span className="radio-custom" />
                  <span className="category-label">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-heading">Popular Tags</h3>
            <div className="tags-list">
              {['Digital Marketing', 'SEO', 'Video Editing', 'YouTube', 'Instagram', 'Alwar', 'Business'].map((tag) => (
                <span key={tag} className="tag-item">{tag}</span>
              ))}
            </div>
          </div>
        </aside>

        <div className="blog-main">
          <div className="blog-toolbar">
            <div className="search-bar">
              <span className="search-icon">&#128269;</span>
              <input type="text" placeholder="Search blogs..." className="search-input" />
            </div>
          </div>

          {loading ? (
            <div className="blog-loading">Loading blogs...</div>
          ) : (
            <div className="blog-grid">
              {filteredPosts.map((post, i) => (
                <Reveal key={post.id} delay={i * 80}>
                  <Link to={`/blog/${post.slug}`} className="blog-card">
                    <img src={post.img} alt={post.title} className="blog-card-img" />
                    <div className="blog-card-body">
                      <div className="blog-card-meta">
                        <span className="meta-author">By {post.author}</span>
                        <span className="meta-sep">|</span>
                        <span className="meta-date">{post.date}</span>
                      </div>
                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-desc">{post.desc}</p>
                      <span className="blog-read-more">
                        Read more
                        <span className="read-arrow">&rarr;</span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {!loading && filteredPosts.length === 0 && (
            <div className="blog-empty">
              <p>No blog posts found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Blog
