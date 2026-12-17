import type { Dataset } from '../types'
import seedSql from './movies.sql?raw'

export const moviesDataset: Dataset = {
  id: 'movies',
  title: 'Film club',
  description:
    'Movies, club members, and ratings — suited to aggregates, averages, and HAVING filters.',
  seedSql,
}
