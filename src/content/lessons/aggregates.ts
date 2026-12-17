import type { Lesson } from '../types'

export const aggregatesLesson: Lesson = {
  id: 'aggregates',
  title: 'Aggregates & HAVING',
  summary:
    'Count, average, and filter groups on the film club ratings dataset.',
  datasetId: 'movies',
  steps: [
    {
      id: 'count-by-genre',
      prompt: 'Count how many movies exist in each genre.',
      starterSql:
        'SELECT genre, COUNT(*) AS movie_count\nFROM movies\nGROUP BY genre\nORDER BY movie_count DESC, genre;',
      expectedColumns: ['genre', 'movie_count'],
      minRows: 4,
      hint: 'GROUP BY genre with COUNT(*).',
    },
    {
      id: 'avg-runtime',
      prompt: 'For each genre, show the average runtime rounded to a whole number.',
      starterSql:
        'SELECT genre, ROUND(AVG(runtime_min)) AS avg_runtime\nFROM movies\nGROUP BY genre\nORDER BY genre;',
      expectedColumns: ['genre', 'avg_runtime'],
      minRows: 4,
      hint: 'AVG(runtime_min) inside ROUND(...).',
    },
    {
      id: 'movie-avg-score',
      prompt: 'List each movie title with its average rating score.',
      starterSql:
        `SELECT movies.title, AVG(ratings.score) AS avg_score
FROM ratings
JOIN movies ON ratings.movie_id = movies.id
GROUP BY movies.id, movies.title
ORDER BY avg_score DESC, movies.title;`,
      expectedColumns: ['title', 'avg_score'],
      minRows: 8,
      hint: 'Join ratings to movies, then GROUP BY movie.',
    },
    {
      id: 'having-high-rated',
      prompt: 'Keep only movies whose average score is at least 4.5.',
      starterSql:
        `SELECT movies.title, AVG(ratings.score) AS avg_score
FROM ratings
JOIN movies ON ratings.movie_id = movies.id
GROUP BY movies.id, movies.title
HAVING AVG(ratings.score) >= 4.5
ORDER BY avg_score DESC;`,
      expectedColumns: ['title', 'avg_score'],
      minRows: 3,
      hint: 'Filter groups with HAVING, not WHERE.',
    },
  ],
}
