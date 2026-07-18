import type { SessionBlockKind, SessionStatus } from './common'

/**
 * A bundle of exercises run together in the session player. `kind` drives
 * how the player sequences them: a plain hold/rep exercise, a superset
 * (alternate exercises, one rest at the end), or a circuit (loop the whole
 * group for `rounds`).
 */
export interface SessionBlock {
  id: string
  kind: SessionBlockKind
  exerciseIds: string[]
  sets: number
  restSeconds: number
  rounds?: number
}

export interface Session {
  id: string
  /** ISO date string. */
  date: string
  skillIds: string[]
  plannedBlocks: SessionBlock[]
  status: SessionStatus
}

export interface SetLog {
  id: string
  sessionId: string
  exerciseId: string
  /** Seconds for a hold, count for reps. */
  value: number
  /** Rate of perceived exertion, 1-10. */
  rpe: number
  notes?: string
  /** ISO timestamp. */
  timestamp: string
}
