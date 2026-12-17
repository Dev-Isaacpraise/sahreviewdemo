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
  
  const colorGradients = [
    'from-cyan-500 to-blue-500',
    'from-purple-500 to-pink-500',
    'from-teal-500 to-cyan-500',
    'from-cyan-500 to-blue-500',
    'from-purple-500 to-pink-500',
    'from-teal-500 to-cyan-500',
    'from-cyan-500 to-blue-500',
    'from-purple-500 to-pink-500',
    'from-teal-500 to-cyan-500',
    'from-cyan-500 to-blue-500'
  ]
  
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg shadow-lg p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
          {journal ? `Current Issue - ${journal.title}` : 'Current Issue'}
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          {id === 'jlle' && (
            <a href="/assets/jllle-july-2026-preliminary-pages.pdf" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium hover:bg-white/30 transition-all border border-white/30">
              Preliminary pages PDF
            </a>
          )}
          <Link to={id ? `/journal/${id}` : '/journal'} className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium hover:bg-white/30 transition-all border border-white/30">
            ← Back {id ? 'to Journal' : 'to Journals'}
          </Link>
        </div>
      </div>
      <div className="grid gap-4">
        {current.map((a, index) => (
          <div key={a.id} className={`bg-gradient-to-r ${colorGradients[index % colorGradients.length]} p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`}>
            <div className="min-w-0 flex-1 sm:pr-4">
              <Link to={`/journal/article/${a.id}`} className="font-semibold text-lg text-white hover:text-white/90 block">
                {a.title.split('"').map((part, idx) => 
                  idx % 2 === 1 ? <em key={idx}>"{part}"</em> : part
                )}
              </Link>
              <div className="text-sm text-white/90 mt-1">{a.author} • pp. {a.pages}</div>
              <div className="text-xs text-white/80 mt-1">{a.affiliation}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link 
                to={`/journal/article/${a.id}`}
                className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium hover:bg-white/30 transition-all border border-white/30 whitespace-nowrap"
              >
                Read More
              </Link>
              <a 
                href={a.pdf} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium hover:bg-white/30 transition-all border border-white/30 whitespace-nowrap"
              >
                PDF
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
