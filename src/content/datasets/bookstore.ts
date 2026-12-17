import type { Dataset } from '../types'
import seedSql from './bookstore.sql?raw'

export const bookstoreDataset: Dataset = {
  id: 'bookstore',
  title: 'Bookstore',
  description:
    'A tiny shop catalog with authors, books, and sales — sized for learning SELECT, JOIN, and GROUP BY on a phone.',
  seedSql,
}
