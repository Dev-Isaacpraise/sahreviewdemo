import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/articles'
import { journals } from '../data/journals'

export default function Current(){
  const { id } = useParams<{ id?: string }>()
  const journal = id ? journals.find(j => j.id === id) : null
  const current = id
    ? articles.filter(a => a.category === 'current' && a.journalId === id)
    : articles.filter(a => a.category === 'current')

  return (
    <div className="page-shell">
      <header className="page-intro page-intro-row">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" />LATEST RESEARCH</p>
          <h1 className="page-title issue-page-title">{journal ? <>Current issue<br /><em>{journal.title}</em></> : <>The current<br /><em>issue.</em></>}</h1>
          <p className="page-description">New perspectives and peer-reviewed research, open to readers everywhere.</p>
        </div>
        <div className="page-actions">
          {id === 'jlle' && <>
            <a href="/assets/Preliminary%20Pages%20(1).pdf" target="_blank" rel="noopener noreferrer" type="application/pdf" className="button button-primary">Open preliminary pages PDF <span aria-hidden="true">↗</span></a>
            <a href="/assets/Preliminary%20Pages%20(1).pdf" download className="text-link">Download PDF <span aria-hidden="true">↓</span></a>
          </>}
          <Link to={id ? `/journal/${id}` : '/journal'} className="text-link">← Back to journals</Link>
        </div>
      </header>
      {current.length > 0 ? (
        <section className="publication-list" aria-label="Current articles">
          {current.map((article, index) => (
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
      ) : (
        <p className="empty-state" role="status">No current articles are available right now.</p>
      )}
    </div>
  )
}
