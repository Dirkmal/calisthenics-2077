import type { Session, SetLog } from '../types'

export type DayType = 'skill' | 'mobility' | 'rest'

/** 7-day rotation: 4 skill days, 1 dedicated mobility day, 2 rest days. */
const WEEK_TEMPLATE: DayType[] = ['skill', 'skill', 'mobility', 'skill', 'skill', 'rest', 'rest']

/** The index within WEEK_TEMPLATE that gets downgraded to mobility on a deload week, cutting one training day. */
const DELOAD_DOWNGRADE_DAY_INDEX = 3

const MS_PER_DAY = 86_400_000

/** Warm-up mobility routines to attach ahead of each skill's own work. */
export const SKILL_WARMUP_ROUTINE_IDS: Record<string, string[]> = {
  planche: ['mobility-wrist-prep', 'mobility-scapular-control'],
  'human-flag': ['mobility-wrist-prep', 'mobility-shoulder-flexion-extension'],
  lsit: ['mobility-scapular-control', 'mobility-thoracic-extension'],
}

/** Cooldown mobility routines to attach after each skill's own work. */
export const SKILL_COOLDOWN_ROUTINE_IDS: Record<string, string[]> = {
  lsit: ['mobility-lower-body-compression'],
}

export function toDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10)
}

/** The earliest logged session date, or today if the user hasn't trained yet — anchors week/deload counting. */
export function getProgramStartDate(sessions: Session[]): string {
  if (sessions.length === 0) return toDateOnly(new Date())
  return sessions.map((s) => toDateOnly(new Date(s.date))).sort()[0]
}

function dayOffset(programStartDate: string, today: Date): number {
  const start = new Date(`${programStartDate}T00:00:00`)
  const current = new Date(`${toDateOnly(today)}T00:00:00`)
  return Math.round((current.getTime() - start.getTime()) / MS_PER_DAY)
}

function templateDayType(offset: number): DayType {
  const index = ((offset % 7) + 7) % 7
  return WEEK_TEMPLATE[index]
}

export function getWeekNumber(programStartDate: string, today: Date = new Date()): number {
  return Math.floor(dayOffset(programStartDate, today) / 7) + 1
}

/** Every 4th week is a scheduled deload. */
export function isScheduledDeloadWeek(weekNumber: number): boolean {
  return weekNumber % 4 === 0
}

/** Average RPE across the last N days of logged sets — the signal for pulling volume forward before a scheduled deload. */
export function getRecentAverageRpe(setLogs: SetLog[], days = 7, today: Date = new Date()): number | null {
  const cutoff = today.getTime() - days * MS_PER_DAY
  const recent = setLogs.filter((log) => new Date(log.timestamp).getTime() >= cutoff)
  if (recent.length === 0) return null
  return recent.reduce((sum, log) => sum + log.rpe, 0) / recent.length
}

const HIGH_RPE_AUTOREGULATION_THRESHOLD = 8

export interface DayPlan {
  dayType: DayType
  /** Which active skill trains today, when dayType is 'skill'. Rotates through activeSkillIds. */
  skillId: string | null
  weekNumber: number
  deload: boolean
  deloadReason: 'scheduled' | 'high-rpe' | null
}

/**
 * Determines what today's training day looks like: which type of day it is,
 * which skill (if any) trains today, and whether volume should be cut for a
 * deload — either the regular every-4th-week cycle or because recent RPE
 * has been running high (autoregulation ahead of schedule).
 */
export function getTodayPlan(
  activeSkillIds: string[],
  programStartDate: string,
  recentAvgRpe: number | null,
  today: Date = new Date(),
): DayPlan {
  const offset = dayOffset(programStartDate, today)
  const weekNumber = getWeekNumber(programStartDate, today)
  const dayIndexInWeek = ((offset % 7) + 7) % 7

  const scheduledDeload = isScheduledDeloadWeek(weekNumber)
  const highRpeDeload = !scheduledDeload && recentAvgRpe !== null && recentAvgRpe >= HIGH_RPE_AUTOREGULATION_THRESHOLD
  const deload = scheduledDeload || highRpeDeload
  const deloadReason = scheduledDeload ? 'scheduled' : highRpeDeload ? 'high-rpe' : null

  let dayType = templateDayType(offset)
  if (deload && dayType === 'skill' && dayIndexInWeek === DELOAD_DOWNGRADE_DAY_INDEX) {
    dayType = 'mobility'
  }

  let skillId: string | null = null
  if (dayType === 'skill' && activeSkillIds.length > 0) {
    let skillSlotsSoFar = 0
    for (let i = 0; i <= offset; i++) {
      if (templateDayType(i) === 'skill') skillSlotsSoFar += 1
    }
    skillId = activeSkillIds[(skillSlotsSoFar - 1) % activeSkillIds.length]
  }

  return { dayType, skillId, weekNumber, deload, deloadReason }
}
