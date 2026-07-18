import { db } from '../db/database'
import type { PlayerStep } from './sessionQueue'
import { useSessionPlayerStore } from '../store/sessionPlayerStore'
import { generateId } from './id'

const DEFAULT_RPE = 6

/** Hold exercises log the seconds actually elapsed; reps exercises log the paced target (no manual rep counter yet). */
function computeAchievedValue(step: PlayerStep, elapsedSeconds: number): number {
  if (step.kind !== 'exercise') return elapsedSeconds
  if (step.exercise.defaultTarget.metric === 'hold') return Math.max(0, elapsedSeconds)
  return step.exercise.defaultTarget.value
}

/**
 * Logs the step being left (if it's an exercise, not a rest) before the
 * player advances. Shared by the ticker's natural-completion path and the
 * manual Skip button so a set is never missed regardless of how it ends.
 */
export async function logStepIfExercise(step: PlayerStep, elapsedSeconds: number): Promise<void> {
  if (step.kind !== 'exercise') return
  const { sessionId } = useSessionPlayerStore.getState()
  if (!sessionId) return

  const value = computeAchievedValue(step, elapsedSeconds)
  const id = generateId()

  await db.setLogs.add({
    id,
    sessionId,
    exerciseId: step.exercise.id,
    value,
    rpe: DEFAULT_RPE,
    timestamp: new Date().toISOString(),
  })

  useSessionPlayerStore.getState().setLastLoggedSet(id, DEFAULT_RPE)
}

export async function updateLastSetRpe(rpe: number): Promise<void> {
  const { lastLoggedSetId } = useSessionPlayerStore.getState()
  if (!lastLoggedSetId) return
  await db.setLogs.update(lastLoggedSetId, { rpe })
  useSessionPlayerStore.getState().setLastLoggedSet(lastLoggedSetId, rpe)
}
