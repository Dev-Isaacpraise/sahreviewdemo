import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/articles'
import { journals } from '../data/journals'

export default function Archive(){
  const { id } = useParams<{ id?: string }>()
  const journal = id ? journals.find(j => j.id === id) : null
  const archived = useMemo(
    () => id
      ? articles.filter(a => a.category === 'archive' && a.journalId === id)
      : articles.filter(a => a.category === 'archive'),
    [id]
  )
  const [query, setQuery] = useState('')
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    if (!normalizedQuery) return archived

    return archived.filter(article => {
      const articleJournal = journals.find(item => item.id === article.journalId)?.title || ''
      return [article.title, article.author, article.affiliation, article.pages, articleJournal]
        .some(value => value.toLocaleLowerCase().includes(normalizedQuery))
    })
  }, [archived, query])

  return (
    <div className="page-shell">
      <header className="page-intro page-intro-row">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" />THE COLLECTION</p>
          <h1 className="page-title">The archive{journal ? <><br /><em>{journal.title}</em></> : null}</h1>
          <p className="page-description">Research and writing from previous issues, preserved and freely available to explore.</p>
        </div>
        <Link to={id ? `/journal/${id}` : '/journal'} className="text-link">← Back to {id ? 'journal' : 'journals'}</Link>
      </header>
      <div className="archive-search">
        <label htmlFor="archive-search-input">Search the archive</label>
        <div className="archive-search-control">
          <input
            id="archive-search-input"
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search titles, authors, journals…"
            autoComplete="off"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
              Clear
            </button>
          )}
        </div>
        <p className="archive-search-count" aria-live="polite">
          {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
          {query.trim() ? ` matching “${query.trim()}”` : ' in the archive'}
        </p>
      </div>
      {archived.length === 0 ? (
        <p className="empty-state" role="status">No archived articles are available right now.</p>
      ) : filteredArticles.length === 0 ? (
        <p className="empty-state" role="status">No articles match your search. Try a different title or author.</p>
      ) : (
        <section className="publication-list" aria-label="Archived articles">
          {filteredArticles.map((article, index) => (
            <article className="publication-row" key={article.id}>
              <span className="publication-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="publication-copy">
                <p className="publication-kicker">{journal?.title || journals.find(item => item.id === article.journalId)?.title || 'SCHOLARS ACADEMIC HUB'} · PP. {article.pages}</p>
                <h2><Link to={`/journal/article/${article.id}`}>{article.title}</Link></h2>
                <p className="publication-meta">{article.author}{article.affiliation ? ` · ${article.affiliation}` : ''}</p>
              </div>
              <div className="publication-actions">
                <Link to={`/journal/article/${article.id}`} className="text-link">Read article <span aria-hidden="true">↗</span></Link>
                <a href={article.pdf} target="_blank" rel="noopener noreferrer" type="application/pdf" className="text-link">Open PDF <span aria-hidden="true">↗</span></a>
                <a href={article.pdf} download className="text-link">Download PDF <span aria-hidden="true">↓</span></a>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  )
}
