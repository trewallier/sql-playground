import type { Lesson } from '../types'

export const selectFundamentalsLesson: Lesson = {
  id: 'select-fundamentals',
  title: 'SELECT fundamentals',
  summary:
    'Warm up on the film club catalog: columns, aliases, DISTINCT, and simple expressions.',
  datasetId: 'movies',
  steps: [
    {
      id: 'pick-columns',
      prompt: 'Select every movie title and year.',
      starterSql: 'SELECT title, year\nFROM movies\nORDER BY year, title;',
      expectedColumns: ['title', 'year'],
      minRows: 8,
      hint: 'SELECT title, year FROM movies',
    },
    {
      id: 'alias-runtime',
      prompt: 'Return title and runtime_min aliased as minutes.',
      starterSql:
        'SELECT title, runtime_min AS minutes\nFROM movies\nORDER BY minutes DESC;',
      expectedColumns: ['title', 'minutes'],
      minRows: 8,
      hint: 'Use AS to rename a column in the result.',
    },
    {
      id: 'distinct-directors',
      prompt: 'List each distinct director name alphabetically.',
      starterSql: 'SELECT DISTINCT director\nFROM movies\nORDER BY director;',
      expectedColumns: ['director'],
      minRows: 4,
      hint: 'SELECT DISTINCT director FROM movies',
    },
    {
      id: 'expression',
      prompt: 'Show title and a hours estimate: runtime_min / 60.0 as hours.',
      starterSql:
        'SELECT title, runtime_min / 60.0 AS hours\nFROM movies\nORDER BY hours DESC;',
      expectedColumns: ['title', 'hours'],
      minRows: 8,
      hint: 'Divide by 60.0 (not 60) to keep a fractional result in SQLite.',
    },
  ],
}
