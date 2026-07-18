export type Metric = 'hold' | 'reps'

/** A hold duration in seconds, or a rep count. */
export interface Target {
  metric: Metric
  value: number
}

export type SkillCategory = 'push' | 'pull' | 'core' | 'legs' | 'skill'

export type MediaAssetType = 'lottie' | 'video' | 'gif' | 'image'

/** How trustworthy a piece of media is as a form reference. */
export type MediaProvenance = 'verified-demonstration' | 'licensed-clip' | 'illustrative-only'

export type ExerciseType = 'hold' | 'reps' | 'mobility' | 'isometric'

export type MobilityPlacement = 'warm-up' | 'cooldown' | 'standalone'

export type SessionStatus = 'planned' | 'in-progress' | 'completed' | 'skipped'

export type SessionBlockKind = 'exercise' | 'superset' | 'circuit'
