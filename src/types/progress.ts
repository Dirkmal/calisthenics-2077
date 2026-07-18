export interface ProgressEntry {
  id: string
  skillId: string
  levelId: string
  /** ISO date string. */
  date: string
  bestValue: number
  unlockCriteriaMet: boolean
}
