import type { ExerciseType, MobilityPlacement, Target } from './common'

/** Where the user should, and should not, feel an exercise — form self-check without a coach. */
export interface TargetSensation {
  feel: string
  avoid?: string
}

export interface Exercise {
  id: string
  name: string
  type: ExerciseType
  defaultTarget: Target
  /** Short in-session form reminders. */
  cues: string[]
  mediaAssetId?: string
  /** Complete, standalone how-to: starting position, the movement/hold, breathing, what good looks like. */
  instructions: string
  targetSensation: TargetSensation
  /** Empty if the exercise needs no equipment. */
  equipment: string[]
  /** Required whenever `equipment` is non-empty; keeps progress possible without gear. */
  equipmentFreeAlternative?: string
}

export interface MobilityRoutine {
  id: string
  name: string
  focusArea: string
  exerciseIds: string[]
  recommendedPlacement: MobilityPlacement
}
