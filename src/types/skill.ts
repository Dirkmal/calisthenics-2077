import type { Metric, SkillCategory, Target } from './common'

/**
 * A level unlocks once the user hits `targetValue` (same metric as the
 * level's `target`) across `qualifyingSessions` separate sessions.
 */
export interface UnlockCriteria {
  metric: Metric
  targetValue: number
  qualifyingSessions: number
}

export interface Level {
  id: string
  skillId: string
  /** Position in the skill's progression ladder, 1-indexed. */
  order: number
  name: string
  description: string
  /** Level ids that must already be unlocked. */
  prerequisites: string[]
  target: Target
  formCues: string[]
  commonMistakes: string[]
  exerciseIds: string[]
  mediaAssetId?: string
  unlockCriteria: UnlockCriteria
}

export interface Skill {
  id: string
  name: string
  category: SkillCategory
  description: string
  goalMediaAssetId?: string
  /** Level ids in progression order. */
  levelIds: string[]
}
