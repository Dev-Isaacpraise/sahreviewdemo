import React from 'react'
import { Link } from 'react-router-dom'
import { articles } from '../data/articles'

const featuredArticles = articles.slice(0, 3)

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />A thoughtful home for open scholarship</p>
          <h1 id="home-title">A world of ideas,<br /><span>within reach.</span></h1>
          <p className="home-hero-description">
            Explore peer-reviewed research, meaningful writing, and new perspectives from our scholarly community.
          </p>
          <div className="home-hero-actions">
            <Link to="/journal" className="button button-primary">Browse the collection <ArrowIcon /></Link>
            <Link to="/books" className="text-link">Discover books <ArrowIcon /></Link>
          </div>
        </div>
        <div className="home-hero-art" aria-label="A selection of books from the Scholars Academic Hub library">
          <div className="floating-note floating-note-left"><span>OPEN ACCESS</span><strong>Knowledge<br />for everyone</strong></div>
          <div className="floating-note floating-note-right"><span>THE LATEST ISSUE</span><strong>Research<br />worth sharing</strong></div>
          <img src="/assets/hero_books.png" alt="Colorful books representing the Scholars Academic Hub collection" />
          <div className="art-caption"><span>JOURNALS</span><span>BOOKS</span><span>LITERATURE</span></div>
        </div>
        <div className="hero-bottom-note"><span>INDEPENDENT SCHOLARSHIP, SHARED OPENLY</span><Link to="/journal" className="text-link">Explore the collection <ArrowIcon /></Link></div>
      </section>

      <section className="issue-section" aria-labelledby="issue-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE CURRENT ISSUE</p>
            <h2 id="issue-title">Ideas in the current issue.</h2>
          </div>
          <Link to="/journal/jlle/current" className="text-link section-action">View all 16 articles <ArrowIcon /></Link>
        </div>
        <div className="article-list">
          {featuredArticles.map((article, index) => (
            <Link to={`/journal/article/${article.id}`} className="article-row" key={article.id}>
              <span className="article-number">0{index + 1}</span>
              <div className="article-copy">
                <p className="article-kicker">JOURNAL OF LANGUAGES, LITERATURE AND EDUCATION</p>
                <h3>{article.title}</h3>
                <p className="article-author">{article.author}</p>
              </div>
              <span className="article-arrow" aria-hidden="true"><ArrowIcon /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="pathways-section" aria-label="Explore the hub">
        <Link to="/journal" className="pathway pathway-featured">
          <span className="pathway-label">01 / JOURNALS</span>
          <span className="pathway-title">Research with<br />room to travel.</span>
          <span className="pathway-bottom">Browse peer-reviewed work <ArrowIcon /></span>
        </Link>
        <Link to="/books" className="pathway">
          <span className="pathway-label">02 / BOOKS</span>
          <span className="pathway-title">Ideas, in<br />their own volume.</span>
          <span className="pathway-bottom">Explore books <ArrowIcon /></span>
        </Link>
        <Link to="/literature" className="pathway">
          <span className="pathway-label">03 / LITERATURE</span>
          <span className="pathway-title">Words that<br />stay with us.</span>
          <span className="pathway-bottom">Read literature <ArrowIcon /></span>
        </Link>
      </section>

      <section className="mission-section" aria-labelledby="mission-title">
        <p className="eyebrow">WHY WE PUBLISH</p>
        <div className="mission-content">
          <h2 id="mission-title">Knowledge grows<br />when it can be <span>shared.</span></h2>
          <div className="mission-detail">
            <p>Scholars Academic Hub is a publishing platform of the School of Languages, Kogi State College of Education Ankpa. We bring rigorous, peer-reviewed research to a wider community—across languages, literature, education, and beyond.</p>
            <Link to="/about" className="text-link">Meet the hub <ArrowIcon /></Link>
          </div>
        </div>
        <div className="mission-principles">
          <div><span className="principle-mark">01</span><span>Thoughtful peer review</span></div>
          <div><span className="principle-mark">02</span><span>Knowledge without borders</span></div>
          <div><span className="principle-mark">03</span><span>A platform for new voices</span></div>
        </div>
      </section>

      <section className="submission-banner" aria-labelledby="submission-title">
        <div>
          <p className="eyebrow">FOR AUTHORS &amp; RESEARCHERS</p>
          <h2 id="submission-title">Have something<br />to contribute?</h2>
        </div>
        <Link to="/submissions" className="button button-light">Submission guidelines <ArrowIcon /></Link>
      </section>
    </div>
  )
}
