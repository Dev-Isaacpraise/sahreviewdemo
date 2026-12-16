import React from 'react'
import { books } from '../data/books'

export default function Books(){
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-4xl font-bold text-white mb-2">Books</h1>
        <p className="text-white/90">A selection of books available for download. These include monographs, collected essays and practical guides.</p>
      </div>

      <div className="grid gap-4 mt-4">
        {books.length > 0 ? books.map((b) => (
          <div key={b.id} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="font-semibold text-slate-900 text-lg">{b.title}</div>
            <div className="text-sm text-slate-600 mt-1">{b.author} • pp. {b.pages}</div>
            <div className="text-xs text-slate-500 mt-1">{b.affiliation}</div>
            <a href={b.pdf} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-700">View PDF</a>
          </div>
        )) : (
          <p className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-slate-600" role="status">
            No books are available right now.
          </p>
        )}
      </div>

      <section className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 rounded-lg shadow-lg p-6 border-2 border-purple-200 mt-6">
        <h2 className="text-xl font-semibold mb-3 text-purple-700">Submission Guidelines</h2>
        <p className="text-slate-700">
          For submission, contact <a className="text-purple-600 hover:text-purple-700 font-medium" href="mailto:scholarsacademichub@gmail.com">scholarsacademichub@gmail.com</a>
        </p>
      </section>
    </div>
  )
}
