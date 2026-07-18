import type { Level, ProgressEntry, Session, Skill } from '../types'

export type LevelStatus = 'completed' | 'current' | 'locked'

export interface LevelWithStatus {
  level: Level
  status: LevelStatus
}

export interface SkillStats {
  levels: LevelWithStatus[]
  currentLevel: Level | undefined
  /** True once every level's unlock criteria has been met. */
  mastered: boolean
  personalBest: number
  sessionsCount: number
  /** How many qualifying-day entries the current level has logged toward its unlock threshold. */
  currentLevelQualifyingCount: number
}

function qualifyingCountFor(levelId: string, progressEntries: ProgressEntry[]): number {
  return progressEntries.filter((entry) => entry.levelId === levelId && entry.unlockCriteriaMet).length
}

/**
 * A level unlocks once its qualifying-day count (distinct days a
 * ProgressEntry met the target) reaches `unlockCriteria.qualifyingSessions`.
 * The first level below that threshold is "current"; everything after it is
 * "locked". A brand-new skill (no progress logged) starts with level 1 as
 * current.
 */
export function getSkillStats(
  skill: Skill,
  allLevels: Level[],
  progressEntries: ProgressEntry[],
  sessions: Session[],
): SkillStats {
  const levels = allLevels
    .filter((level) => level.skillId === skill.id)
    .sort((a, b) => a.order - b.order)

  let currentAssigned = false
  const levelsWithStatus: LevelWithStatus[] = levels.map((level) => {
    const qualifyingCount = qualifyingCountFor(level.id, progressEntries)
    if (qualifyingCount >= level.unlockCriteria.qualifyingSessions) {
      return { level, status: 'completed' as const }
    }
    if (!currentAssigned) {
      currentAssigned = true
      return { level, status: 'current' as const }
    }
    return { level, status: 'locked' as const }
  })

  const currentLevel = levelsWithStatus.find((l) => l.status === 'current')?.level
  const mastered = levels.length > 0 && !currentAssigned
  const currentLevelQualifyingCount = currentLevel ? qualifyingCountFor(currentLevel.id, progressEntries) : 0

  const skillProgressEntries = progressEntries.filter((entry) => entry.skillId === skill.id)
  const personalBest = skillProgressEntries.reduce(
    (max, entry) => Math.max(max, entry.bestValue),
    0,
  )

  const sessionsCount = sessions.filter(
    (session) => session.status === 'completed' && session.skillIds.includes(skill.id),
  ).length

  return {
    levels: levelsWithStatus,
    currentLevel,
    mastered,
    personalBest,
    sessionsCount,
    currentLevelQualifyingCount,
  }
}
