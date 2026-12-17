import React from 'react'
import { Link } from 'react-router-dom'
import { journals } from '../data/journals'

export default function Journal(){
  return (
    <div className="page-shell">
      <header className="page-intro">
        <p className="eyebrow"><span className="eyebrow-dot" />SCHOLARS ACADEMIC HUB</p>
        <h1 className="page-title">Journals for ideas<br /><em>in motion.</em></h1>
        <p className="page-description">Peer-reviewed scholarship across languages, literature, education, and the ideas that connect them.</p>
      </header>
      <section aria-label="Browse journals" className="journal-grid">
        {journals.map((journal, index) => (
          <Link key={journal.id} to={`/journal/${journal.id}`} className="journal-card">
            <div className="journal-card-top"><span>SAH / JOURNAL</span><span>VOL. {String(index + 1).padStart(2, '0')}</span></div>
            <div className="journal-card-mark" aria-hidden="true">{journal.title.split(' ').filter(Boolean).slice(0, 3).map(word => word[0]).join('').toUpperCase()}</div>
            <div className="journal-card-copy">
              <h2>{journal.title}</h2>
              <p>{journal.description}</p>
            </div>
            <span className="journal-card-link">Explore journal <span aria-hidden="true">↗</span></span>
          </Link>
        ))}
      </section>
    </div>
  )
}
