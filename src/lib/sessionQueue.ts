import type { Exercise, Level, SessionBlock, SessionBlockKind } from '../types'

export interface ExerciseStep {
  kind: 'exercise'
  exercise: Exercise
  blockId: string
  blockKind: SessionBlockKind
  setNumber: number
  totalSets: number
  durationSeconds: number
}

export interface RestStep {
  kind: 'rest'
  blockId: string
  afterSetNumber: number
  totalSets: number
  durationSeconds: number
}

export type PlayerStep = ExerciseStep | RestStep

/** Reps-based steps get a paced countdown (3s/rep, 15s floor) so every activity — hold or reps — uses the same timer controls. */
function stepDuration(exercise: Exercise): number {
  if (exercise.defaultTarget.metric === 'hold') return exercise.defaultTarget.value
  return Math.max(15, exercise.defaultTarget.value * 3)
}

function makeExerciseStep(
  exercise: Exercise,
  block: SessionBlock,
  setNumber: number,
  totalSets: number,
): ExerciseStep {
  return {
    kind: 'exercise',
    exercise,
    blockId: block.id,
    blockKind: block.kind,
    setNumber,
    totalSets,
    durationSeconds: stepDuration(exercise),
  }
}

/**
 * Flattens planned blocks into a linear queue the player walks through.
 * 'exercise' blocks repeat the single exercise for `sets` rounds; 'superset'
 * and 'circuit' blocks run every exercise once per round, resting after the
 * whole round rather than after each exercise.
 */
export function buildSessionQueue(
  blocks: SessionBlock[],
  exercisesById: Map<string, Exercise>,
): PlayerStep[] {
  const steps: PlayerStep[] = []

  for (const block of blocks) {
    const exercises = block.exerciseIds
      .map((id) => exercisesById.get(id))
      .filter((exercise): exercise is Exercise => exercise !== undefined)
    if (exercises.length === 0) continue

    const rounds = block.kind === 'circuit' ? (block.rounds ?? block.sets) : block.sets

    for (let round = 1; round <= rounds; round++) {
      if (block.kind === 'exercise') {
        steps.push(makeExerciseStep(exercises[0], block, round, rounds))
      } else {
        for (const exercise of exercises) {
          steps.push(makeExerciseStep(exercise, block, round, rounds))
        }
      }
      if (block.restSeconds > 0) {
        steps.push({
          kind: 'rest',
          blockId: block.id,
          afterSetNumber: round,
          totalSets: rounds,
          durationSeconds: block.restSeconds,
        })
      }
    }
  }

  if (steps.length > 0 && steps[steps.length - 1].kind === 'rest') steps.pop()

  return steps
}

/** Default quick-start plan: every exercise in the level, straight sets, no superset/circuit grouping. */
export function buildLevelSessionPlan(
  level: Level,
  allExercises: Exercise[],
  options?: { sets?: number },
): SessionBlock[] {
  const exercisesById = new Map(allExercises.map((exercise) => [exercise.id, exercise]))
  return level.exerciseIds
    .filter((id) => exercisesById.has(id))
    .map((id, index) => ({
      id: `${level.id}-block-${index}`,
      kind: 'exercise' as const,
      exerciseIds: [id],
      sets: options?.sets ?? 3,
      restSeconds: 60,
    }))
}

export function getExerciseProgress(
  steps: PlayerStep[],
  currentIndex: number,
): { ordinal: number; total: number } {
  const exerciseIndices = steps.reduce<number[]>((acc, step, i) => {
    if (step.kind === 'exercise') acc.push(i)
    return acc
  }, [])
  const total = exerciseIndices.length
  if (total === 0) return { ordinal: 0, total: 0 }

  const step = steps[currentIndex]
  if (step.kind === 'exercise') {
    return { ordinal: exerciseIndices.indexOf(currentIndex) + 1, total }
  }

  const completedCount = exerciseIndices.filter((i) => i < currentIndex).length
  return { ordinal: Math.min(Math.max(completedCount, 1), total), total }
}

export function findNextExerciseStep(steps: PlayerStep[], currentIndex: number): ExerciseStep | null {
  for (let i = currentIndex + 1; i < steps.length; i++) {
    const step = steps[i]
    if (step.kind === 'exercise') return step
  }
  return null
}
