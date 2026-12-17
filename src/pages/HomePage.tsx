import { Link } from 'react-router-dom'
import { datasets, lessons } from '../content'

export function HomePage() {
  const firstLesson = lessons[0]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Learn SQL in the browser</p>
          <h1 className="brand-hero">SQL Playground</h1>
          <p className="lede">
            A tiny SQLite database runs entirely on your device. Practice SELECT, JOIN, and GROUP BY
            on the go — no install, no account, works on phones.
          </p>
          <div className="cta-row">
            <Link className="btn primary" to={`/lessons/${firstLesson.id}`}>
              Start learning
            </Link>
            <Link className="btn ghost" to="/playground">
              Open playground
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <pre className="hero-code">{`SELECT b.title, a.name
FROM books AS b
JOIN authors AS a
  ON a.id = b.author_id
WHERE b.genre = 'Computing';`}</pre>
        </div>
      </section>

      <section className="home-section">
        <h2>Learning path</h2>
        <p>
          {lessons.length} guided lessons across {datasets.length} sample datasets — from SELECT
          fundamentals through joins and aggregates.
        </p>
        <p className="home-links">
          <Link to="/lessons">Browse all lessons</Link>
          {' · '}
          <Link to="/playground">Try any dataset in the playground</Link>
        </p>
      </section>
    </div>
  )
}
