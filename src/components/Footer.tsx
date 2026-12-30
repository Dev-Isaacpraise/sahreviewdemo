import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Link to="/" className="site-footer-brand">
          <img src="/assets/logo.png" alt="" className="site-footer-logo" />
          <span>Scholars Academic Hub</span>
        </Link>
        <span className="site-footer-note">© {new Date().getFullYear()} · A publishing platform of Kogi State College of Education Ankpa</span>
        <a href="mailto:journaloflanglinglitedu@gmail.com">Contact the editors ↗</a>
      </div>
    </footer>
  )
}
