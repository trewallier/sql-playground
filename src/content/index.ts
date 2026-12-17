import { bookstoreDataset } from './datasets/bookstore'
import { cafeDataset } from './datasets/cafe'
import { moviesDataset } from './datasets/movies'
import { sportsDataset } from './datasets/sports'
import { aggregatesLesson } from './lessons/aggregates'
import { filteringBasicsLesson } from './lessons/filtering-basics'
import { gettingStartedLesson } from './lessons/getting-started'
import { joinsPracticeLesson } from './lessons/joins-practice'
import { ordersAndCustomersLesson } from './lessons/orders-and-customers'
import { selectFundamentalsLesson } from './lessons/select-fundamentals'
import type { Dataset, Lesson } from './types'

export type { Dataset, Lesson, LessonStep } from './types'

/** Catalog order: beginner → intermediate. */
export const datasets: Dataset[] = [
  bookstoreDataset,
  cafeDataset,
  sportsDataset,
  moviesDataset,
]

/** Suggested learning path order. */
export const lessons: Lesson[] = [
  selectFundamentalsLesson,
  gettingStartedLesson,
  filteringBasicsLesson,
  joinsPracticeLesson,
  aggregatesLesson,
  ordersAndCustomersLesson,
]

export function getDataset(id: string): Dataset | undefined {
  return datasets.find((dataset) => dataset.id === id)
}

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id)
}

export function getLessonDataset(lesson: Lesson): Dataset {
  const dataset = getDataset(lesson.datasetId)
  if (!dataset) {
    throw new Error(`Dataset "${lesson.datasetId}" not found for lesson "${lesson.id}"`)
  }
  return dataset
}
