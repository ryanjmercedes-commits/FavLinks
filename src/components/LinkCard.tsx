import { useState } from 'react'
import type { Link } from '../types'
import { faviconUrl, getHostname } from '../utils'

interface LinkCardProps {
  link: Link
  onEdit: (link: Link) => void
  onDelete: (id: string) => void
}

export function LinkCard({ link, onEdit, onDelete }: LinkCardProps) {
  const [copied, setCopied] = useState(false)

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(link.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  function confirmDelete() {
    if (window.confirm(`Delete "${link.title}"?`)) {
      onDelete(link.id)
    }
  }

  return (
    <article className="link-card">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="link-card-main"
      >
        <img
          src={faviconUrl(link.url)}
          alt=""
          className="link-favicon"
          width={32}
          height={32}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div className="link-card-body">
          <h3>{link.title}</h3>
          <span className="link-host">{getHostname(link.url)}</span>
          {link.description && <p className="link-description">{link.description}</p>}
        </div>
      </a>

      {link.tags.length > 0 && (
        <div className="link-tags">
          {link.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="link-card-actions">
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={copyUrl}
          title="Copy URL"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={() => onEdit(link)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={confirmDelete}
        >
          Delete
        </button>
      </div>
    </article>
  )
}
