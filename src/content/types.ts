export type Dataset = {
  id: string
  title: string
  description: string
  seedSql: string
}

export type LessonStep = {
  id: string
  prompt: string
  starterSql?: string
  /** Soft check: expected column names (case-insensitive). */
  expectedColumns?: string[]
  /** Soft check: minimum number of result rows. */
  minRows?: number
  hint?: string
}

export type Lesson = {
  id: string
  title: string
  summary: string
  datasetId: string
  steps: LessonStep[]
}
