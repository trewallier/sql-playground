import { describe, expect, it } from 'vitest'
import { datasets, getLesson, getLessonDataset, lessons } from './index'

describe('content registry', () => {
  it('registers the demo dataset and lesson', () => {
    expect(datasets.map((d) => d.id)).toContain('bookstore')
    expect(lessons.map((l) => l.id)).toContain('getting-started')
  })

  it('resolves lesson datasets and seed SQL', () => {
    const lesson = getLesson('getting-started')
    expect(lesson).toBeDefined()
    const dataset = getLessonDataset(lesson!)
    expect(dataset.id).toBe('bookstore')
    expect(dataset.seedSql).toContain('CREATE TABLE authors')
    expect(lesson!.steps.length).toBeGreaterThanOrEqual(3)
  })
})
