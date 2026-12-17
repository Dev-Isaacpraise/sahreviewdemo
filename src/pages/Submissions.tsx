import React from 'react'
import { Link } from 'react-router-dom'

export default function Submissions(){
  return (
    <div className="page-shell">
      <header className="page-intro page-intro-row">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" />FOR AUTHORS & RESEARCHERS</p>
          <h1 className="page-title">Bring your work<br /><em>into the conversation.</em></h1>
          <p className="page-description">We welcome original scholarship from academics, professionals, and students across disciplines.</p>
        </div>
        <Link to="/journal" className="text-link">Explore the journals <span aria-hidden="true">↗</span></Link>
      </header>
      <div className="guidelines-grid">
        <section className="guideline-panel guideline-featured">
          <p className="eyebrow">01 / GET STARTED</p><h2>How to submit</h2>
          <p>Send an email to our editorial team with the following information:</p>
          <ul><li>Your full name and contact information</li><li>Manuscript title</li><li>Abstract (maximum 250 words)</li><li>Author affiliations</li><li>Your manuscript as a PDF attachment</li></ul>
          <a className="button button-primary" href="mailto:journaloflanglinglitedu@gmail.com">Email the editors <span aria-hidden="true">↗</span></a>
          <p className="submission-email"><a href="mailto:journaloflanglinglitedu@gmail.com">journaloflanglinglitedu@gmail.com</a></p>
        </section>
        <section className="guideline-panel">
          <p className="eyebrow">02 / PREPARE YOUR MANUSCRIPT</p><h2>Author guidelines</h2>
          <ul><li>Manuscripts should be between 5,000 and 9,000 words.</li><li>Include an abstract of no more than 250 words.</li><li>References should follow APA style.</li><li>Submissions must be original and not previously published.</li><li>Submit manuscripts in Word or PDF format.</li></ul>
        </section>
        <section className="guideline-panel guideline-short">
          <p className="eyebrow">03 / PRIVACY</p><h2>Your work stays yours.</h2>
          <p>We collect contact information to process submissions and will not share personal data outside of the editorial process.</p>
        </section>
        <section className="guideline-panel guideline-short">
          <p className="eyebrow">NEED DETAILS?</p><h2>Start with the journal.</h2>
          <p>Review the journal-specific requirements and editorial details before preparing your work.</p>
          <Link to="/journal" className="text-link">View journals <span aria-hidden="true">↗</span></Link>
        </section>
      </div>
    </div>
  )
}
