import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { journals } from '../data/journals'
import { articles } from '../data/articles'

const tabs = ['current', 'archive', 'about', 'editorial', 'submissions'] as const
type JournalTab = typeof tabs[number]

export default function IndividualJournal(){
  const { id } = useParams<{ id: string }>()
  const [activeTab, setActiveTab] = useState<JournalTab>('current')
  const journal = journals.find(j => j.id === id)

  if (!journal) return <div className="page-shell"><p className="eyebrow">JOURNAL NOT FOUND</p><h1 className="page-title">We couldn&apos;t find<br /><em>that journal.</em></h1><Link to="/journal" className="text-link">← Back to journals</Link></div>

  const journalArticles = articles.filter(article => article.journalId === id)
  const currentArticles = journalArticles.filter(article => article.category === 'current').slice(0, 6)
  const archivedArticles = journalArticles.filter(article => article.category === 'archive').slice(0, 6)
  const tabLabels: Record<JournalTab, string> = { current: 'Current issue', archive: 'Archive', about: 'About', editorial: 'Editorial team', submissions: 'Guidelines' }
  const displayedArticles = activeTab === 'current' ? currentArticles : archivedArticles

  return (
    <div className="page-shell">
      <header className="journal-detail-hero">
        <Link to="/journal" className="text-link journal-back">← All journals</Link>
        <p className="eyebrow"><span className="eyebrow-dot" />SCHOLARS ACADEMIC HUB / JOURNAL</p>
        <h1>{journal.title}</h1>
        <p>{journal.description}</p>
        <span className="journal-detail-index" aria-hidden="true">{journal.id.toUpperCase()}</span>
      </header>
      <div className="journal-tabs" role="tablist" aria-label="Journal information">
        {tabs.map(tab => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'journal-tab is-active' : 'journal-tab'} onClick={() => setActiveTab(tab)}>{tabLabels[tab]}</button>)}
      </div>
      {activeTab === 'current' || activeTab === 'archive' ? (
        <section className="journal-tab-panel" role="tabpanel" aria-label={tabLabels[activeTab]}>
          <div className="tab-panel-heading"><div><p className="eyebrow">{activeTab === 'current' ? 'LATEST RESEARCH' : 'FROM THE COLLECTION'}</p><h2>{activeTab === 'current' ? 'Current issue' : 'Archive'}</h2></div>
            <Link to={`/journal/${id}/${activeTab}`} className="text-link">View all <span aria-hidden="true">↗</span></Link>
          </div>
          {displayedArticles.length ? <div className="publication-list compact-list">{displayedArticles.map((article, index) => (
            <article className="publication-row" key={article.id}><span className="publication-index">{String(index + 1).padStart(2, '0')}</span><div className="publication-copy"><p className="publication-kicker">PP. {article.pages}</p><h3><Link to={`/journal/article/${article.id}`}>{article.title}</Link></h3><p className="publication-meta">{article.author}{article.affiliation ? ` · ${article.affiliation}` : ''}</p></div><Link to={`/journal/article/${article.id}`} className="text-link">Read <span aria-hidden="true">↗</span></Link></article>
          ))}</div> : <p className="empty-state" role="status">No {activeTab === 'current' ? 'current' : 'archived'} articles are available right now.</p>}
        </section>
      ) : null}
      {activeTab === 'about' && <section className="journal-tab-panel editorial-copy" role="tabpanel"><p className="eyebrow">ABOUT THIS JOURNAL</p><h2>{journal.title}</h2><p className="preserve-lines">{journal.about}</p><p className="contact-line">Editorial inquiries: <a href={`mailto:${journal.email}`}>{journal.email}</a></p></section>}
      {activeTab === 'editorial' && <section className="journal-tab-panel" role="tabpanel"><div className="tab-panel-heading"><div><p className="eyebrow">THE PEOPLE BEHIND THE JOURNAL</p><h2>Editorial team</h2></div></div><div className="editorial-grid">{journal.editorialTeam.map(member => <article className="editorial-member" key={member.id}>{member.image ? <img src={member.image} alt={member.name} /> : <div className="editorial-initials" aria-hidden="true">{member.name.split(' ').map(name => name[0]).join('')}</div>}<h3>{member.name}</h3><p>{member.office}</p><span>{member.address}</span></article>)}</div></section>}
      {activeTab === 'submissions' && <section className="journal-tab-panel" role="tabpanel"><p className="eyebrow">PUBLISH WITH US</p><h2 className="panel-title">Submission guidelines</h2><div className="journal-guidelines"><div><h3>Author guidelines</h3><ul><li>Manuscripts should be between 5,000 and 9,000 words.</li><li>Include an abstract of no more than 250 words.</li><li>References should follow APA style.</li><li>All work must be original and not previously published.</li><li>Manuscripts should be submitted in Word or PDF format.</li></ul></div><div><h3>Submission checklist</h3><ol><li>Manuscript in Word or PDF format</li><li>Completed cover letter</li><li>Author affiliations and contact information</li><li>Abstract of no more than 250 words</li><li>Five to seven keywords</li></ol></div><div><h3>Review process</h3><p>All submissions undergo peer review by experts selected for their knowledge of the relevant field.</p></div><div><h3>Questions?</h3><p>Contact the editors at <a href={`mailto:${journal.email}`}>{journal.email}</a>.</p></div></div></section>}
    </div>
  )
}
