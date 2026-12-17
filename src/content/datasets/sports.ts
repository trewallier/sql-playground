import type { Dataset } from '../types'
import seedSql from './sports.sql?raw'

export const sportsDataset: Dataset = {
  id: 'sports',
  title: 'Sports league',
  description:
    'Teams, players, and match results for practicing joins across home and away sides.',
  seedSql,
}
