import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { articles } from '../data/articles'
import { journals } from '../data/journals'

export default function JournalArticle(){
  const { id } = useParams<{ id: string }>()
  const article = articles.find(item => item.id === id)

  if (!article) return <div className="page-shell"><p className="eyebrow">ARTICLE NOT FOUND</p><h1 className="page-title">This page is<br /><em>out of print.</em></h1><Link to="/journal" className="text-link">← Back to journals</Link></div>

  const parentJournal = journals.find(journal => journal.id === article.journalId)
  return (
    <div className="page-shell article-page">
      <Link to={`/journal/${article.journalId}/${article.category === 'current' ? 'current' : 'archive'}`} className="text-link article-back">← Back to {article.category === 'current' ? 'current issue' : 'archive'}</Link>
      <article className="article-detail">
        <p className="eyebrow"><span className="eyebrow-dot" />{parentJournal?.title || 'SCHOLARS ACADEMIC HUB'} · PP. {article.pages}</p>
        <h1>{article.title.split('"').map((part, index) => index % 2 === 1 ? <em key={index}>“{part}”</em> : part)}</h1>
        <div className="article-byline"><p><strong>{article.author}</strong>{article.affiliation ? <span>{article.affiliation}</span> : null}</p><a href={article.pdf} target="_blank" rel="noopener noreferrer" type="application/pdf" className="button button-primary">Open full article PDF <span aria-hidden="true">↗</span></a></div>
        <div className="article-availability"><span className="availability-mark" aria-hidden="true">PDF</span><p>The complete article is available in the original PDF document.</p></div>
      </article>
    </div>
  )
}
