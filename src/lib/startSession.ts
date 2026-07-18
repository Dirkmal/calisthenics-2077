import type { Exercise, Level, MobilityRoutine, SessionBlock } from '../types'
import { db } from '../db/database'
import { buildLevelSessionPlan, buildSessionQueue } from './sessionQueue'
import { useSessionPlayerStore, type SessionMeta } from '../store/sessionPlayerStore'
import { primeAudio } from './audio'
import { generateId } from './id'

async function launchSession(blocks: SessionBlock[], exercises: Exercise[], skillIds: string[], meta: SessionMeta): Promise<void> {
  primeAudio()

  const exercisesById = new Map(exercises.map((exercise) => [exercise.id, exercise]))
  const queue = buildSessionQueue(blocks, exercisesById)
  if (queue.length === 0) return

  const sessionId = generateId()
  await db.sessions.add({
    id: sessionId,
    date: new Date().toISOString(),
    skillIds,
    plannedBlocks: blocks,
    status: 'in-progress',
  })

  useSessionPlayerStore.getState().startSession(sessionId, queue, meta)
}

export async function startLevelSession(
  level: Level,
  allExercises: Exercise[],
  skillId: string,
  skillName: string,
  levelLabel: string,
  options?: { sets?: number },
): Promise<void> {
  const blocks = buildLevelSessionPlan(level, allExercises, options)
  await launchSession(blocks, allExercises, [skillId], { skillId, skillName, levelId: level.id, levelLabel })
}

/** A skill session with the relevant mobility warm-up/cooldown blocks attached — used by the scheduled Today flow. */
export async function startPlannedSkillSession(
  level: Level,
  allExercises: Exercise[],
  skillId: string,
  skillName: string,
  levelLabel: string,
  warmupBlocks: SessionBlock[],
  cooldownBlocks: SessionBlock[],
  options?: { sets?: number },
): Promise<void> {
  const skillBlocks = buildLevelSessionPlan(level, allExercises, options)
  const blocks = [...warmupBlocks, ...skillBlocks, ...cooldownBlocks]
  await launchSession(blocks, allExercises, [skillId], { skillId, skillName, levelId: level.id, levelLabel })
}

export function buildMobilityBlocks(routines: MobilityRoutine[], allExercises: Exercise[]): SessionBlock[] {
  const exercisesById = new Map(allExercises.map((exercise) => [exercise.id, exercise]))
  const blocks: SessionBlock[] = []
  for (const routine of routines) {
    for (const exerciseId of routine.exerciseIds) {
      if (!exercisesById.has(exerciseId)) continue
      blocks.push({ id: `${routine.id}-${exerciseId}`, kind: 'exercise', exerciseIds: [exerciseId], sets: 1, restSeconds: 10 })
    }
  }
  return blocks
}

export async function startMobilitySession(
  routines: MobilityRoutine[],
  allExercises: Exercise[],
  label: string,
): Promise<void> {
  const blocks = buildMobilityBlocks(routines, allExercises)
  await launchSession(blocks, allExercises, [], { skillId: null, skillName: 'Mobility', levelId: null, levelLabel: label })
}
