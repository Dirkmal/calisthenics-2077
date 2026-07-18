import { db } from '../db/database'
import type { Level } from '../types'
import { generateId } from './id'

export interface SessionEvaluation {
  leveledUp: boolean
  newPersonalBest: boolean
  bestValueThisSession: number | null
  qualifyingSessionsCount: number
  qualifyingSessionsRequired: number
}

/**
 * Marks the session complete and evaluates whether it moves the trained
 * level toward unlocking. A level unlocks once enough distinct days have a
 * ProgressEntry that met the target (`unlockCriteria.qualifyingSessions`) —
 * training the same level twice in one day merges into that day's entry
 * rather than counting twice.
 */
export async function completeSessionAndEvaluate(
  sessionId: string,
  skillId: string,
  level: Level,
): Promise<SessionEvaluation> {
  await db.sessions.update(sessionId, { status: 'completed' })

  const [setLogs, exercises, priorProgress] = await Promise.all([
    db.setLogs.where('sessionId').equals(sessionId).toArray(),
    db.exercises.bulkGet(level.exerciseIds),
    db.progressEntries.where({ skillId, levelId: level.id }).toArray(),
  ])

  const exercisesById = new Map(
    exercises.filter((exercise): exercise is NonNullable<typeof exercise> => exercise !== undefined).map((exercise) => [exercise.id, exercise]),
  )
  const matchingExerciseIds = new Set(
    level.exerciseIds.filter((id) => exercisesById.get(id)?.defaultTarget.metric === level.target.metric),
  )

  const relevantValues = setLogs
    .filter((log) => matchingExerciseIds.has(log.exerciseId))
    .map((log) => log.value)
  const bestValueThisSession = relevantValues.length > 0 ? Math.max(...relevantValues) : null

  const priorPersonalBest = priorProgress.reduce((max, entry) => Math.max(max, entry.bestValue), 0)
  const newPersonalBest = bestValueThisSession !== null && bestValueThisSession > priorPersonalBest
  const qualifyingBefore = priorProgress.filter((entry) => entry.unlockCriteriaMet).length

  if (bestValueThisSession !== null) {
    const today = new Date().toISOString().slice(0, 10)
    const existingToday = priorProgress.find((entry) => entry.date === today)
    const meetsTarget = bestValueThisSession >= level.unlockCriteria.targetValue

    if (existingToday) {
      await db.progressEntries.update(existingToday.id, {
        bestValue: Math.max(existingToday.bestValue, bestValueThisSession),
        unlockCriteriaMet: existingToday.unlockCriteriaMet || meetsTarget,
      })
    } else {
      await db.progressEntries.add({
        id: generateId(),
        skillId,
        levelId: level.id,
        date: today,
        bestValue: bestValueThisSession,
        unlockCriteriaMet: meetsTarget,
      })
    }
  }

  const updatedProgress = await db.progressEntries.where({ skillId, levelId: level.id }).toArray()
  const qualifyingSessionsCount = updatedProgress.filter((entry) => entry.unlockCriteriaMet).length
  const leveledUp =
    qualifyingBefore < level.unlockCriteria.qualifyingSessions &&
    qualifyingSessionsCount >= level.unlockCriteria.qualifyingSessions

  return {
    leveledUp,
    newPersonalBest,
    bestValueThisSession,
    qualifyingSessionsCount,
    qualifyingSessionsRequired: level.unlockCriteria.qualifyingSessions,
  }
}
