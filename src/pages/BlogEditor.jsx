import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { db } from '../config/firebase'
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs
} from 'firebase/firestore'
import MDEditor from '@uiw/react-md-editor'
import './BlogEditor.css'

export default function BlogEditor() {
  const { id } = useParams()
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const isEditing = !!id

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    content: '',
    category: '',
    tags: '',
    status: 'draft',
    ogImage: ''
  })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (isEditing) {
      fetchBlog()
    }
  }, [id])

  async function fetchBlog() {
    setLoading(true)
    try {
      const docRef = doc(db, 'blogs', id)
      const docSnap = await getDoc(docRef)
      if (docSnap.exists()) {
        setFormData(docSnap.data())
      } else {
        setError('Blog not found')
      }
    } catch (err) {
      setError('Error loading blog')
    }
    setLoading(false)
  }

  function generateSlug(title) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(prev => {
      const updated = { ...prev, [name]: value }
      if (name === 'title' && !isEditing) {
        updated.slug = generateSlug(value)
      }
      return updated
    })
  }

  async function handleSave(status = 'draft') {
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const blogData = {
        ...formData,
        status,
        author: currentUser.displayName || currentUser.email,
        authorId: currentUser.uid,
        updatedAt: new Date().toISOString()
      }

      if (isEditing) {
        await updateDoc(doc(db, 'blogs', id), blogData)
        setSuccess('Blog updated successfully!')
      } else {
        blogData.createdAt = new Date().toISOString()
        
        const blogsRef = collection(db, 'blogs')
        const q = query(blogsRef, where('slug', '==', blogData.slug))
        const snapshot = await getDocs(q)
        
        if (!snapshot.empty) {
          blogData.slug = blogData.slug + '-' + Date.now()
        }
        
        await setDoc(doc(db, 'blogs', blogData.slug), blogData)
        setSuccess('Blog created successfully!')
        setTimeout(() => navigate('/dashboard'), 1500)
      }
    } catch (err) {
      setError('Error saving blog: ' + err.message)
    }
    setSaving(false)
  }

  function handlePreview() {
    const previewWindow = window.open('', '_blank')
    previewWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${formData.title} | Preview</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; line-height: 1.6; color: #333; }
          h1 { color: #1e293b; }
          .meta { color: #64748b; margin-bottom: 24px; }
          img { max-width: 100%; border-radius: 8px; }
        </style>
      </head>
      <body>
        <h1>${formData.title}</h1>
        <div class="meta">${formData.description}</div>
        <div>${marked(formData.content)}</div>
      </body>
      </html>
    `)
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file')
      return
    }

    setUploading(true)
    setError('')

    try {
      const base64 = await resizeAndEncode(file, 800, 0.8)
      setFormData(prev => ({ ...prev, ogImage: base64 }))
    } catch (err) {
      setError('Error processing image: ' + err.message)
    }
    setUploading(false)
  }

  function resizeAndEncode(file, maxWidth, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          const canvas = document.createElement('canvas')
          let width = img.width
          let height = img.height

          if (width > maxWidth) {
            height = (height * maxWidth) / width
            width = maxWidth
          }

          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, width, height)
          const dataUrl = canvas.toDataURL('image/jpeg', quality)
          resolve(dataUrl)
        }
        img.onerror = () => reject(new Error('Failed to load image'))
        img.src = e.target.result
      }
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsDataURL(file)
    })
  }

  function handleRemoveImage() {
    setFormData(prev => ({ ...prev, ogImage: '' }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  if (loading) {
    return <div className="editor-loading">Loading blog...</div>
  }

  return (
    <div className="editor-page">
      <div className="editor-header">
        <div className="editor-header-left">
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back
          </button>
          <h1>{isEditing ? 'Edit Blog' : 'New Blog Post'}</h1>
        </div>
        <div className="editor-actions">
          <button className="preview-btn" onClick={handlePreview} type="button">
            Preview
          </button>
          <button
            className="save-draft-btn"
            onClick={() => handleSave('draft')}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            className="publish-btn"
            onClick={() => handleSave('published')}
            disabled={saving}
          >
            {saving ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </div>

      {error && <div className="editor-error">{error}</div>}
      {success && <div className="editor-success">{success}</div>}

      <div className="editor-content">
        <div className="editor-main">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title..."
              className="title-input"
            />
          </div>

          <div className="form-group">
            <label>Slug</label>
            <div className="slug-input-wrapper">
              <span className="slug-prefix">/blog/</span>
              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="blog-url-slug"
                className="slug-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description for SEO..."
              rows={3}
            />
          </div>

          <div className="form-group">
            <label>Content (Markdown)</label>
            <div className="md-editor-wrapper" data-color-mode="light">
              <MDEditor
                value={formData.content}
                onChange={(val) => setFormData(prev => ({ ...prev, content: val || '' }))}
                height={500}
                preview="live"
              />
            </div>
          </div>
        </div>

        <div className="editor-sidebar">
          <div className="sidebar-card">
            <h3>Publish Settings</h3>
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Categories</h3>
            <div className="form-group">
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select category</option>
                <option value="digital-marketing">Digital Marketing</option>
                <option value="video-editing">Video Editing</option>
                <option value="seo">SEO</option>
                <option value="social-media">Social Media</option>
                <option value="web-development">Web Development</option>
                <option value="business">Business</option>
              </select>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Tags</h3>
            <div className="form-group">
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="Comma separated tags"
              />
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Featured Image</h3>
            <div className="form-group">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="file-label">
                {uploading ? (
                  <span>Uploading...</span>
                ) : (
                  <>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <span>Click to upload image</span>
                    <small>PNG, JPG, WEBP (max 5MB)</small>
                  </>
                )}
              </label>
            </div>
            {formData.ogImage && (
              <div className="image-preview-wrapper">
                <img src={formData.ogImage} alt="Preview" className="image-preview" />
                <button type="button" className="remove-image-btn" onClick={handleRemoveImage}>
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function marked(text) {
  if (!text) return ''
  return text
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
    .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" />')
    .replace(/\n/g, '<br>')
}
