import { useContext } from 'react'
import { DbContext, type DbContextValue } from './db-context'

export function useDb(): DbContextValue {
  const ctx = useContext(DbContext)
  if (!ctx) {
    throw new Error('useDb must be used within DbProvider')
  }
  return ctx
}
