import type { Level, ProgressEntry, Skill } from '../types'
import type { SkillStats } from './progression'

export interface SkillProjection {
  hasEnoughData: boolean
  mastered: boolean
  projectedDate: string | null
  averageDaysPerLevel: number | null
  levelsRemaining: number
}

const MS_PER_DAY = 86_400_000

/** The date the Nth qualifying entry for a level occurred — i.e. the day it unlocked. */
function levelUpDate(level: Level, progressEntries: ProgressEntry[]): string | null {
  const qualifyingDates = progressEntries
    .filter((entry) => entry.levelId === level.id && entry.unlockCriteriaMet)
    .map((entry) => entry.date)
    .sort()
  if (qualifyingDates.length < level.unlockCriteria.qualifyingSessions) return null
  return qualifyingDates[level.unlockCriteria.qualifyingSessions - 1]
}

/**
 * Projects a completion date from the observed pace of past level-ups:
 * average days between (skill start -> first level-up -> second level-up ->
 * ...), extrapolated across the levels still remaining. Needs at least one
 * completed level to establish a pace — before that there's no trend yet.
 */
export function projectSkillCompletion(
  skill: Skill,
  stats: SkillStats,
  progressEntries: ProgressEntry[],
): SkillProjection {
  const skillProgress = progressEntries
    .filter((entry) => entry.skillId === skill.id)
    .sort((a, b) => a.date.localeCompare(b.date))

  const levelsRemaining = stats.levels.filter((l) => l.status !== 'completed').length

  if (stats.mastered) {
    return { hasEnoughData: true, mastered: true, projectedDate: null, averageDaysPerLevel: null, levelsRemaining: 0 }
  }

  if (skillProgress.length === 0) {
    return { hasEnoughData: false, mastered: false, projectedDate: null, averageDaysPerLevel: null, levelsRemaining }
  }

  const completedLevels = stats.levels.filter((l) => l.status === 'completed').map((l) => l.level)
  const levelUpDates = completedLevels
    .map((level) => levelUpDate(level, progressEntries))
    .filter((date): date is string => date !== null)

  if (levelUpDates.length === 0) {
    return { hasEnoughData: false, mastered: false, projectedDate: null, averageDaysPerLevel: null, levelsRemaining }
  }

  const anchors = [skillProgress[0].date, ...levelUpDates]
  const gaps = anchors.slice(1).map((date, i) => (new Date(date).getTime() - new Date(anchors[i]).getTime()) / MS_PER_DAY)
  const averageDaysPerLevel = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length

  const lastAnchor = anchors[anchors.length - 1]
  const projectedDate = new Date(
    new Date(lastAnchor).getTime() + averageDaysPerLevel * levelsRemaining * MS_PER_DAY,
  )
    .toISOString()
    .slice(0, 10)

  return { hasEnoughData: true, mastered: false, projectedDate, averageDaysPerLevel, levelsRemaining }
}
