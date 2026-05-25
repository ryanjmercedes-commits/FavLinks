import { useEffect, useState, type FormEvent } from 'react'
import type { Link } from '../types'
import { isValidUrl, normalizeUrl, parseTags } from '../utils'

interface LinkFormProps {
  editing?: Link | null
  onSubmit: (data: {
    title: string
    url: string
    description: string
    tags: string[]
  }) => void
  onCancel?: () => void
}

export function LinkForm({ editing, onSubmit, onCancel }: LinkFormProps) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (editing) {
      setTitle(editing.title)
      setUrl(editing.url)
      setDescription(editing.description)
      setTags(editing.tags.join(', '))
    } else {
      setTitle('')
      setUrl('')
      setDescription('')
      setTags('')
    }
    setError('')
  }, [editing])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const normalized = normalizeUrl(url)

    if (!title.trim()) {
      setError('Title is required.')
      return
    }
    if (!isValidUrl(url)) {
      setError('Enter a valid URL (e.g. github.com or https://example.com).')
      return
    }

    onSubmit({
      title: title.trim(),
      url: normalized,
      description: description.trim(),
      tags: parseTags(tags),
    })

    if (!editing) {
      setTitle('')
      setUrl('')
      setDescription('')
      setTags('')
    }
    setError('')
  }

  return (
    <form className="link-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{editing ? 'Edit link' : 'Add a link'}</h2>

      <div className="form-row">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          placeholder="My favorite docs"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="form-row">
        <label htmlFor="url">URL</label>
        <input
          id="url"
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="form-row">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Optional notes about this link"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />
      </div>

      <div className="form-row">
        <label htmlFor="tags">Tags</label>
        <input
          id="tags"
          type="text"
          placeholder="work, dev, reading (comma-separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          autoComplete="off"
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        {editing && onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {editing ? 'Save changes' : 'Add link'}
        </button>
      </div>
    </form>
  )
}
