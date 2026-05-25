import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Link, SortOption } from '../types'
import { generateId } from '../utils'

const STORAGE_KEY = 'favlinks'

function loadLinks(): Link[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Link[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveLinks(links: Link[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links))
}

export function useLinks() {
  const [links, setLinks] = useState<Link[]>(loadLinks)
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [sort, setSort] = useState<SortOption>('newest')

  useEffect(() => {
    saveLinks(links)
  }, [links])

  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    for (const link of links) {
      for (const tag of link.tags) tagSet.add(tag)
    }
    return [...tagSet].sort()
  }, [links])

  const filteredLinks = useMemo(() => {
    const query = search.trim().toLowerCase()

    let result = links.filter((link) => {
      if (activeTag && !link.tags.includes(activeTag)) return false
      if (!query) return true
      return (
        link.title.toLowerCase().includes(query) ||
        link.url.toLowerCase().includes(query) ||
        link.description.toLowerCase().includes(query) ||
        link.tags.some((t) => t.includes(query))
      )
    })

    result = [...result].sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'oldest') return a.createdAt - b.createdAt
      return b.createdAt - a.createdAt
    })

    return result
  }, [links, search, activeTag, sort])

  const addLink = useCallback(
    (data: Omit<Link, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = Date.now()
      const link: Link = { ...data, id: generateId(), createdAt: now, updatedAt: now }
      setLinks((prev) => [link, ...prev])
      return link
    },
    [],
  )

  const updateLink = useCallback((id: string, data: Partial<Omit<Link, 'id' | 'createdAt'>>) => {
    setLinks((prev) =>
      prev.map((link) =>
        link.id === id ? { ...link, ...data, updatedAt: Date.now() } : link,
      ),
    )
  }, [])

  const deleteLink = useCallback((id: string) => {
    setLinks((prev) => prev.filter((link) => link.id !== id))
  }, [])

  return {
    links,
    filteredLinks,
    search,
    setSearch,
    activeTag,
    setActiveTag,
    sort,
    setSort,
    allTags,
    addLink,
    updateLink,
    deleteLink,
  }
}
