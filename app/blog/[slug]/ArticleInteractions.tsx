'use client'

import { useEffect, useState, useRef } from 'react'
import { useLang } from '../../i18n/client'
import { formatDateLong } from '../../i18n/format'

interface Comment {
  id: number
  author: string
  content: string
  created_at: string
}

interface Props {
  articleId: number
  initialLikes: number
  initialViews: number
  initialComments: Comment[]
}

export default function ArticleInteractions({
  articleId,
  initialLikes,
  initialViews,
  initialComments,
}: Props) {
  const { lang, t } = useLang()
  const [likes, setLikes] = useState(initialLikes)
  const [liked, setLiked] = useState(false)
  const [beatKey, setBeatKey] = useState(0)
  const [views, setViews] = useState(initialViews)
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const viewFired = useRef(false)

  useEffect(() => {
    const key = `liked_article_${articleId}`
    setLiked(localStorage.getItem(key) === 'true')
  }, [articleId])

  useEffect(() => {
    if (viewFired.current) return
    const timer = setTimeout(() => {
      viewFired.current = true
      fetch(`/api/articles/${articleId}/view`, { method: 'POST' })
        .then(r => r.ok ? r.json() : null)
        .then(data => { if (data?.views) setViews(data.views) })
        .catch(() => {})
    }, 5000)
    return () => clearTimeout(timer)
  }, [articleId])

  function handleLike() {
    const prevLiked = liked
    const prevLikes = likes
    const newLiked = !liked

    setLiked(newLiked)
    setLikes(n => n + (newLiked ? 1 : -1))
    if (newLiked) setBeatKey(k => k + 1)

    fetch(`/api/articles/${articleId}/like`, { method: 'POST' })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => {
        setLiked(data.liked)
        setLikes(data.likes_count)
        localStorage.setItem(`liked_article_${articleId}`, String(data.liked))
      })
      .catch(() => {
        setLiked(prevLiked)
        setLikes(prevLikes)
      })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const res = await fetch(`/api/articles/${articleId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author: name.trim(), email: email.trim(), content: message.trim() }),
      })
      if (!res.ok) throw new Error()
      setSubmitted(true)
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setSubmitError(t('interactions.error'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="article-interactions">
      {/* Stats + like row */}
      <div className="interactions-stats">
        <span className="stat-item">
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {views}
        </span>

        <button
          className={`like-btn${liked ? ' liked' : ''}`}
          onClick={handleLike}
          aria-label={liked ? t('interactions.unlike') : t('interactions.like')}
        >
          <svg
            key={beatKey}
            className={`heart-icon${beatKey > 0 ? ' beating' : ''}`}
            width="17" height="17"
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {likes}
        </button>

        <span className="stat-item">
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {comments.length}
        </span>
      </div>

      {/* Comments section */}
      <div className="comments-section">
        <h2 className="comments-title">{t('interactions.comments')}</h2>

        {comments.length === 0 ? (
          <p className="comments-empty">{t('interactions.noComments')}</p>
        ) : (
          <div className="comments-list">
            {comments.map(c => (
              <div key={c.id} className="comment-item">
                <div className="comment-header">
                  <div className="comment-avatar">
                    {c.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="comment-author">{c.author}</p>
                    <p className="comment-date">{formatDateLong(c.created_at, lang)}</p>
                  </div>
                </div>
                <p className="comment-content">{c.content}</p>
              </div>
            ))}
          </div>
        )}

        {/* Comment form */}
        <div className="comment-form-wrap">
          <h3 className="comment-form-title">{t('interactions.leaveComment')}</h3>
          {submitted ? (
            <div className="comment-success">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              {t('interactions.successMsg')}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="comment-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="comment-name">{t('interactions.name')} <span className="required">{t('interactions.required')}</span></label>
                  <input
                    id="comment-name"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder={t('interactions.namePh')}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="comment-email">{t('interactions.email')} <span className="optional">{t('interactions.optional')}</span></label>
                  <input
                    id="comment-email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder={t('interactions.emailPh')}
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="comment-message">{t('interactions.message')} <span className="required">{t('interactions.required')}</span></label>
                <textarea
                  id="comment-message"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder={t('interactions.messagePh')}
                  rows={4}
                  required
                />
              </div>
              {submitError && <p className="form-error">{submitError}</p>}
              <button type="submit" className="btn-submit" disabled={submitting}>
                {submitting ? t('interactions.submitting') : t('interactions.submit')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
