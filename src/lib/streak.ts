import type { Session } from '../types'

function toDateStr(iso: string): string {
  return iso.slice(0, 10)
}

function addDays(date: Date, delta: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + delta)
  return next
}

/**
 * Consecutive-day count of completed sessions (any skill), ending today or
 * yesterday. A day with no session doesn't zero the streak until it's
 * actually skipped — checking "today" first keeps a streak alive through
 * the current day before the user has trained yet.
 */
export function getCurrentStreak(sessions: Session[]): number {
  const completedDates = new Set(
    sessions.filter((session) => session.status === 'completed').map((session) => toDateStr(session.date)),
  )
  if (completedDates.size === 0) return 0

  let cursor = new Date()
  if (!completedDates.has(toDateStr(cursor.toISOString()))) {
    cursor = addDays(cursor, -1)
  }

  let streak = 0
  while (completedDates.has(toDateStr(cursor.toISOString()))) {
    streak += 1
    cursor = addDays(cursor, -1)
  }
  return streak
}
