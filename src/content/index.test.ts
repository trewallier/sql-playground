import { describe, expect, it } from 'vitest'
import { datasets, getLesson, getLessonDataset, lessons } from './index'

describe('content registry', () => {
  it('registers datasets and lessons', () => {
    expect(datasets.map((d) => d.id)).toEqual(
      expect.arrayContaining(['bookstore', 'cafe', 'sports', 'movies']),
    )
    expect(lessons.map((l) => l.id)).toEqual(
      expect.arrayContaining([
        'select-fundamentals',
        'getting-started',
        'filtering-basics',
        'joins-practice',
        'aggregates',
        'orders-and-customers',
      ]),
    )
  })

  it('resolves every lesson to a registered dataset with seed SQL', () => {
    for (const lesson of lessons) {
      const dataset = getLessonDataset(lesson)
      expect(dataset.id).toBe(lesson.datasetId)
      expect(dataset.seedSql).toMatch(/CREATE TABLE/i)
      expect(lesson.steps.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('keeps getting-started on bookstore', () => {
    const lesson = getLesson('getting-started')
    expect(lesson).toBeDefined()
    expect(getLessonDataset(lesson!).id).toBe('bookstore')
  })
})
