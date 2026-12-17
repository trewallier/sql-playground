import { bookstoreDataset } from './datasets/bookstore'
import { gettingStartedLesson } from './lessons/getting-started'
import type { Dataset, Lesson } from './types'

export type { Dataset, Lesson, LessonStep } from './types'

export const datasets: Dataset[] = [bookstoreDataset]

export const lessons: Lesson[] = [gettingStartedLesson]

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
