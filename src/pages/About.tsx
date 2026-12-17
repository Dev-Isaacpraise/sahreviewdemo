import React from 'react'
import { Link } from 'react-router-dom'

export default function About(){
  return (
    <div className="page-shell">
      <header className="page-intro">
        <p className="eyebrow"><span className="eyebrow-dot" />OUR PURPOSE</p>
        <h1 className="page-title">Scholarship belongs<br /><em>in the open.</em></h1>
        <p className="page-description">A publishing platform for thoughtful research, new perspectives, and a wider community of readers.</p>
      </header>
      <article className="about-article">
        <p>The Journal of Languages, Linguistics, Literature and Education is a scholarly journal edited by seasoned academics across Nigerian universities.</p>
        <p>The journal is multidisciplinary in scope. Its purpose is to promote excellence in academic research traditions.</p>
        <p>It is committed to professionalism of international standards. The journal publishes research works on contemporary and emerging issues and ideas in languages, linguistics, literature, and education.</p>
        <p>In pursuit of its goal, we welcome well-researched and original scholarly papers from academics, professionals, and students of all walks of life for publication.</p>
      </article>
      <section className="about-callout"><div><p className="eyebrow">TAKE PART</p><h2>Ideas grow when<br /><em>they’re shared.</em></h2></div><Link to="/submissions" className="button button-light">Submission guidelines <span aria-hidden="true">↗</span></Link></section>
    </div>
  )
}
