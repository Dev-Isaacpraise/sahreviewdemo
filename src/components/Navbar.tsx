import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navigation = [
  { label: 'Journal', to: '/journal' },
  { label: 'Books', to: '/books' },
  { label: 'Literature', to: '/literature' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="site-brand" aria-label="Scholars Academic Hub home" onClick={() => setOpen(false)}>
          <img src="/assets/logo.png" alt="" className="site-brand-logo" />
          <span className="site-brand-copy">
            <strong>Scholars Academic Hub</strong>
            <span>Research · Reading · Ideas</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} className="site-nav-link">{item.label}</NavLink>
          ))}
          <Link to="/submissions" className="site-nav-cta">Submit research <span aria-hidden="true">↗</span></Link>
        </nav>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className="site-nav-link">{item.label}</NavLink>
          ))}
          <Link to="/submissions" onClick={() => setOpen(false)} className="site-nav-link">Submit research</Link>
        </nav>
      )}
    </header>
  )
}
