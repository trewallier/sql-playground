import type { Dataset } from '../types'
import seedSql from './cafe.sql?raw'

export const cafeDataset: Dataset = {
  id: 'cafe',
  title: 'Cafe',
  description:
    'A neighborhood cafe with customers, a drinks menu, and line-item orders — good for filtering and joins.',
  seedSql,
}
