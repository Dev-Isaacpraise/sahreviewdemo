import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/articles'
import { journals } from '../data/journals'

export default function Archive(){
  const { id } = useParams<{ id?: string }>()
  const journal = id ? journals.find(j => j.id === id) : null
  const archived = id
    ? articles.filter(a => a.category === 'archive' && a.journalId === id)
    : articles.filter(a => a.category === 'archive')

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
      {archived.length === 0 ? (
        <p className="empty-state" role="status">No archived articles are available right now.</p>
      ) : (
        <section className="publication-list" aria-label="Archived articles">
          {archived.map((article, index) => (
            <article className="publication-row" key={article.id}>
              <span className="publication-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="publication-copy">
                <p className="publication-kicker">{journal?.title || journals.find(item => item.id === article.journalId)?.title || 'SCHOLARS ACADEMIC HUB'} · PP. {article.pages}</p>
                <h2><Link to={`/journal/article/${article.id}`}>{article.title}</Link></h2>
                <p className="publication-meta">{article.author}{article.affiliation ? ` · ${article.affiliation}` : ''}</p>
              </div>
              <div className="publication-actions">
                <Link to={`/journal/article/${article.id}`} className="text-link">Read article <span aria-hidden="true">↗</span></Link>
                <a href={article.pdf} target="_blank" rel="noopener noreferrer" className="text-link">PDF <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  )
}
