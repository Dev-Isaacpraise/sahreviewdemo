import React from 'react'
import { books } from '../data/books'

export default function Books(){
  return (
    <div className="page-shell">
      <header className="page-intro">
        <p className="eyebrow"><span className="eyebrow-dot" />A LIBRARY OF IDEAS</p>
        <h1 className="page-title">Books to keep<br /><em>close at hand.</em></h1>
        <p className="page-description">Monographs, collected essays, and practical guides from our scholarly community.</p>
      </header>
      {books.length > 0 ? (
        <section className="book-list" aria-label="Available books">
          {books.map((book, index) => (
            <article className="book-row" key={book.id}>
              <div className="book-cover" aria-hidden="true"><span>SAH</span><strong>{String(index + 1).padStart(2, '0')}</strong></div>
              <div className="book-copy">
                <p className="publication-kicker">BOOK {String(index + 1).padStart(2, '0')} · {book.pages} PAGES</p>
                <h2>{book.title}</h2>
                <p className="publication-meta">{book.author}{book.affiliation ? ` · ${book.affiliation}` : ''}</p>
              </div>
              <a href={book.pdf} target="_blank" rel="noopener noreferrer" className="button button-primary">View PDF <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </section>
      ) : <p className="empty-state" role="status">No books are available right now.</p>}
      <section className="author-note">
        <div><p className="eyebrow">FOR AUTHORS</p><h2>Have a book to share?</h2></div>
        <p>For submission inquiries, contact <a href="mailto:scholarsacademichub@gmail.com">scholarsacademichub@gmail.com</a>.</p>
      </section>
    </div>
  )
}
