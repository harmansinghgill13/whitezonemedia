import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { db } from '../config/firebase'
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  where
} from 'firebase/firestore'
import './Dashboard.css'

export default function Dashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchBlogs()
  }, [])

  async function fetchBlogs() {
    try {
      let q
      if (filter === 'published') {
        q = query(collection(db, 'blogs'), where('status', '==', 'published'), orderBy('createdAt', 'desc'))
      } else if (filter === 'draft') {
        q = query(collection(db, 'blogs'), where('status', '==', 'draft'), orderBy('createdAt', 'desc'))
      } else {
        q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'))
      }
      const snapshot = await getDocs(q)
      setBlogs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    } catch (error) {
      console.error('Error fetching blogs:', error)
    }
    setLoading(false)
  }

  async function handleDelete(id) {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await deleteDoc(doc(db, 'blogs', id))
        setBlogs(blogs.filter(blog => blog.id !== id))
      } catch (error) {
        console.error('Error deleting blog:', error)
      }
    }
  }

  async function handleLogout() {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Error logging out:', error)
    }
  }

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">WZM Blog</Link>
        </div>
        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
            Dashboard
          </Link>
          <Link to="/dashboard/editor" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            New Blog
          </Link>
          <Link to="/blog" className="nav-item" target="_blank">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            View Site
          </Link>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {currentUser?.displayName?.charAt(0) || currentUser?.email?.charAt(0)}
            </div>
            <div className="user-details">
              <span className="user-name">{currentUser?.displayName || 'User'}</span>
              <span className="user-email">{currentUser?.email}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </div>

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Blog Dashboard</h1>
            <p>Manage your blog posts</p>
          </div>
          <Link to="/dashboard/editor" className="new-blog-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            New Blog Post
          </Link>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <span className="stat-number">{blogs.length}</span>
            <span className="stat-label">Total Posts</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{blogs.filter(b => b.status === 'published').length}</span>
            <span className="stat-label">Published</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{blogs.filter(b => b.status === 'draft').length}</span>
            <span className="stat-label">Drafts</span>
          </div>
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => { setFilter('all'); fetchBlogs() }}
          >
            All
          </button>
          <button
            className={`filter-tab ${filter === 'published' ? 'active' : ''}`}
            onClick={() => { setFilter('published'); fetchBlogs() }}
          >
            Published
          </button>
          <button
            className={`filter-tab ${filter === 'draft' ? 'active' : ''}`}
            onClick={() => { setFilter('draft'); fetchBlogs() }}
          >
            Drafts
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading blogs...</div>
        ) : blogs.length === 0 ? (
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            <h3>No blog posts yet</h3>
            <p>Create your first blog post to get started</p>
            <Link to="/dashboard/editor" className="create-first-btn">Create Blog Post</Link>
          </div>
        ) : (
          <div className="blogs-table">
            <div className="table-header">
              <span className="col-title">Title</span>
              <span className="col-status">Status</span>
              <span className="col-date">Date</span>
              <span className="col-actions">Actions</span>
            </div>
            {blogs.map(blog => (
              <div className="table-row" key={blog.id}>
                <div className="col-title">
                  <Link to={`/dashboard/editor/${blog.id}`} className="blog-title-link">
                    {blog.title}
                  </Link>
                  <span className="blog-slug">/blog/{blog.slug}</span>
                </div>
                <div className="col-status">
                  <span className={`status-badge ${blog.status}`}>
                    {blog.status}
                  </span>
                </div>
                <div className="col-date">{formatDate(blog.createdAt)}</div>
                <div className="col-actions">
                  <Link to={`/dashboard/editor/${blog.id}`} className="action-btn edit">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </Link>
                  <button className="action-btn delete" onClick={() => handleDelete(blog.id)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
