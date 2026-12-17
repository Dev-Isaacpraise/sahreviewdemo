import React from 'react'

export default function Literature(){
  return (
    <div className="page-shell">
      <header className="page-intro">
        <p className="eyebrow"><span className="eyebrow-dot" />A SPACE FOR THE WRITTEN WORD</p>
        <h1 className="page-title">Literature, read<br /><em>with new eyes.</em></h1>
        <p className="page-description">A growing collection of literary work, essays, and critical perspectives.</p>
      </header>
      <section className="coming-soon-panel" aria-labelledby="literature-coming-soon">
        <div className="coming-soon-mark" aria-hidden="true">L</div>
        <div><p className="eyebrow">IN DEVELOPMENT</p><h2 id="literature-coming-soon">A new collection is taking shape.</h2>
          <p>Our literature section is being prepared. Check back soon for a curated collection of literary works, essays, and critical analyses.</p>
        </div>
      </section>
      <section className="author-note">
        <div><p className="eyebrow">CONTRIBUTE</p><h2>Help shape the collection.</h2></div>
        <p>For submission inquiries, contact <a href="mailto:scholarsacademichub@gmail.com">scholarsacademichub@gmail.com</a>.</p>
      </section>
    </div>
  )
}
