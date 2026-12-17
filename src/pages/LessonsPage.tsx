import { Link } from 'react-router-dom'
import { getDataset, lessons } from '../content'

export function LessonsPage() {
  return (
    <div className="catalog">
      <header className="catalog-header">
        <h1>Lessons</h1>
        <p>A short path through SQL basics. Each lesson seeds its own sample database.</p>
      </header>

      <ol className="catalog-list">
        {lessons.map((lesson, index) => {
          const dataset = getDataset(lesson.datasetId)
          return (
            <li key={lesson.id}>
              <Link to={`/lessons/${lesson.id}`} className="catalog-item">
                <span className="catalog-index">{index + 1}</span>
                <span className="catalog-body">
                  <span className="catalog-title">{lesson.title}</span>
                  <span className="catalog-summary">{lesson.summary}</span>
                  {dataset && (
                    <span className="catalog-meta">
                      {lesson.steps.length} steps · Dataset: {dataset.title}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
