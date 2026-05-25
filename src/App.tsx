import { useState } from 'react'
import { EmptyState } from './components/EmptyState'
import { Header } from './components/Header'
import { LinkCard } from './components/LinkCard'
import { LinkForm } from './components/LinkForm'
import { Toolbar } from './components/Toolbar'
import { useLinks } from './hooks/useLinks'
import type { Link } from './types'

function App() {
  const {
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
  } = useLinks()

  const [editing, setEditing] = useState<Link | null>(null)

  const isFiltered = Boolean(search.trim() || activeTag)

  function handleSubmit(data: {
    title: string
    url: string
    description: string
    tags: string[]
  }) {
    if (editing) {
      updateLink(editing.id, data)
      setEditing(null)
    } else {
      addLink(data)
    }
  }

  return (
    <div className="app">
      <Header count={links.length} />

      <main className="layout">
        <aside className="sidebar">
          <LinkForm
            editing={editing}
            onSubmit={handleSubmit}
            onCancel={() => setEditing(null)}
          />
        </aside>

        <section className="content">
          <Toolbar
            search={search}
            onSearchChange={setSearch}
            sort={sort}
            onSortChange={setSort}
            tags={allTags}
            activeTag={activeTag}
            onTagChange={setActiveTag}
          />

          {filteredLinks.length === 0 ? (
            <EmptyState hasLinks={links.length > 0} isFiltered={isFiltered} />
          ) : (
            <ul className="link-list">
              {filteredLinks.map((link) => (
                <li key={link.id}>
                  <LinkCard
                    link={link}
                    onEdit={setEditing}
                    onDelete={deleteLink}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
