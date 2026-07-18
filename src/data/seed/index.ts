import { db } from '../../db/database'
import { humanFlagExercises, humanFlagLevels, humanFlagSkill } from './human-flag'
import { lsitExercises, lsitLevels, lsitSkill } from './lsit'
import { mediaAssets } from './media'
import { mobilityExercises, mobilityRoutines } from './mobility'
import { plancheExercises, plancheLevels, plancheSkill } from './planche'

const skills = [plancheSkill, lsitSkill, humanFlagSkill]
const levels = [...plancheLevels, ...lsitLevels, ...humanFlagLevels]
const exercises = [...plancheExercises, ...lsitExercises, ...humanFlagExercises, ...mobilityExercises]

/**
 * Populates the three seed skills, their ladders, exercises, mobility
 * routines, and demo media assets on first run. No-ops if the skills table
 * already has data, so it's safe to call unconditionally on every app start.
 */
export async function seedDatabase(): Promise<void> {
  const existingSkillCount = await db.skills.count()
  if (existingSkillCount > 0) return

  await db.transaction(
    'rw',
    db.skills,
    db.levels,
    db.exercises,
    db.mobilityRoutines,
    db.mediaAssets,
    async () => {
      await db.skills.bulkAdd(skills)
      await db.levels.bulkAdd(levels)
      await db.exercises.bulkAdd(exercises)
      await db.mobilityRoutines.bulkAdd(mobilityRoutines)
      await db.mediaAssets.bulkAdd(mediaAssets)
    },
  )
}
