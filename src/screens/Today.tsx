import { useLiveQuery } from 'dexie-react-hooks'
import { useNavigate } from 'react-router-dom'
import { db } from '../db/database'
import { CategoryChip } from '../components/CategoryChip'
import { StreakChip } from '../components/StreakChip'
import { getSkillStats } from '../lib/progression'
import { getCurrentStreak } from '../lib/streak'
import {
  getProgramStartDate,
  getRecentAverageRpe,
  getTodayPlan,
  SKILL_COOLDOWN_ROUTINE_IDS,
  SKILL_WARMUP_ROUTINE_IDS,
} from '../lib/schedule'
import { buildSessionQueue, buildLevelSessionPlan } from '../lib/sessionQueue'
import { buildMobilityBlocks, startMobilitySession, startPlannedSkillSession } from '../lib/startSession'
import type { Exercise, MobilityRoutine, SessionBlock } from '../types'

function formatTarget(exercise: Exercise): string {
  return exercise.defaultTarget.metric === 'hold' ? `${exercise.defaultTarget.value}s` : `${exercise.defaultTarget.value} reps`
}

function estimateMinutes(blocks: SessionBlock[], exercisesById: Map<string, Exercise>): number {
  const steps = buildSessionQueue(blocks, exercisesById)
  const totalSeconds = steps.reduce((sum, step) => sum + step.durationSeconds, 0)
  return Math.max(1, Math.round(totalSeconds / 60))
}

function todayDateLabel(): string {
  return new Date().toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })
}

export function Today() {
  const navigate = useNavigate()
  const skills = useLiveQuery(() => db.skills.toArray(), [])
  const levels = useLiveQuery(() => db.levels.toArray(), [])
  const exercises = useLiveQuery(() => db.exercises.toArray(), [])
  const mobilityRoutines = useLiveQuery(() => db.mobilityRoutines.toArray(), [])
  const progressEntries = useLiveQuery(() => db.progressEntries.toArray(), [])
  const sessions = useLiveQuery(() => db.sessions.toArray(), [])
  const setLogs = useLiveQuery(() => db.setLogs.toArray(), [])

  const loading = !skills || !levels || !exercises || !mobilityRoutines || !progressEntries || !sessions || !setLogs

  if (loading) {
    return (
      <div className="px-[18px] pt-6">
        <p className="font-mono text-[13px] text-text-secondary">Loading…</p>
      </div>
    )
  }

  const exercisesById = new Map(exercises.map((e) => [e.id, e]))
  const routinesById = new Map(mobilityRoutines.map((r) => [r.id, r]))
  const streak = getCurrentStreak(sessions)

  const activeSkillIds = skills
    .filter((skill) => getSkillStats(skill, levels, progressEntries, sessions).currentLevel !== undefined)
    .map((skill) => skill.id)

  const programStartDate = getProgramStartDate(sessions)
  const recentAvgRpe = getRecentAverageRpe(setLogs)
  const plan = getTodayPlan(activeSkillIds, programStartDate, recentAvgRpe)

  const routinesFor = (ids: string[]): MobilityRoutine[] =>
    ids.map((id) => routinesById.get(id)).filter((r): r is MobilityRoutine => r !== undefined)

  const header = (
    <div className="flex items-start justify-between px-[18px] pt-6">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">{todayDateLabel()}</p>
        <h1 className="mt-1 font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
          Today
        </h1>
      </div>
      <StreakChip days={streak} />
    </div>
  )

  const deloadBanner = plan.deload && (
    <div className="mx-[18px] mt-4 rounded-[3px] border border-secondary/30 bg-secondary/5 px-3 py-2">
      <p className="font-mono text-[11px] text-secondary">
        {plan.deloadReason === 'high-rpe'
          ? 'Recent RPE has been running high — volume is reduced today ahead of schedule.'
          : `Deload week (week ${plan.weekNumber}) — volume is reduced.`}
      </p>
    </div>
  )

  if (plan.dayType === 'skill' && plan.skillId) {
    const skill = skills.find((s) => s.id === plan.skillId)
    const stats = skill ? getSkillStats(skill, levels, progressEntries, sessions) : undefined
    const level = stats?.currentLevel

    if (!skill || !level) {
      return (
        <div>
          {header}
          {deloadBanner}
          <p className="px-[18px] pt-6 font-mono text-[13px] text-text-secondary">Nothing scheduled — check Skills to pick a level.</p>
        </div>
      )
    }

    const currentOrdinal = stats!.levels.findIndex((l) => l.level.id === level.id) + 1
    const sets = plan.deload ? 2 : 3
    const warmupBlocks = buildMobilityBlocks(routinesFor(SKILL_WARMUP_ROUTINE_IDS[skill.id] ?? []), exercises)
    const cooldownBlocks = buildMobilityBlocks(routinesFor(SKILL_COOLDOWN_ROUTINE_IDS[skill.id] ?? []), exercises)
    const skillBlocks = buildLevelSessionPlan(level, exercises, { sets })
    const allBlocks = [...warmupBlocks, ...skillBlocks, ...cooldownBlocks]
    const minutes = estimateMinutes(allBlocks, exercisesById)

    return (
      <div className="pb-28">
        {header}
        {deloadBanner}

        <div
          className="notch-tr relative mx-[18px] mt-4 rounded-[3px] border border-border bg-surface p-4"
          style={{ borderLeft: '2px solid var(--color-primary)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">Skill Focus</span>
            <CategoryChip category={skill.category} />
          </div>
          <h2 className="mt-2 font-display text-[22px] font-semibold uppercase tracking-[.01em] text-text-primary">
            {skill.name}
          </h2>
          <p className="mt-1 font-mono text-[12px] text-text-secondary">
            Lv {currentOrdinal} · {level.name} — {allBlocks.length} exercises · ~{minutes} min
          </p>
        </div>

        <ul className="mx-[18px] mt-4 flex flex-col gap-2">
          {allBlocks.map((block) => {
            const exercise = exercisesById.get(block.exerciseIds[0])
            if (!exercise) return null
            return (
              <li
                key={block.id}
                className="flex items-center gap-3 rounded-[3px] border border-border-dim bg-[#101114] p-3"
              >
                <div className="h-11 w-11 shrink-0 rounded-[2px] bg-elevated" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-[13px] text-text-primary">{exercise.name}</p>
                  <p className="tabular-nums mt-0.5 font-mono text-[11px] text-primary">
                    {block.sets} × {formatTarget(exercise)}
                  </p>
                </div>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-border-dim" aria-hidden="true" />
              </li>
            )
          })}
        </ul>

        <div className="fixed inset-x-0 bottom-[76px] px-[18px]">
          <button
            type="button"
            onClick={async () => {
              await startPlannedSkillSession(
                level,
                exercises,
                skill.id,
                skill.name,
                `Lv${currentOrdinal}`,
                warmupBlocks,
                cooldownBlocks,
                { sets },
              )
              navigate('/train')
            }}
            className="notch-two-corner mx-auto h-[52px] w-full max-w-md rounded-[3px] bg-primary font-mono text-[14px] font-bold uppercase tracking-[.18em] text-base"
          >
            ▸ Start Session
          </button>
        </div>
      </div>
    )
  }

  if (plan.dayType === 'mobility') {
    const allRoutines = mobilityRoutines
    const blocks = buildMobilityBlocks(allRoutines, exercises)
    const minutes = estimateMinutes(blocks, exercisesById)

    return (
      <div className="pb-28">
        {header}
        {deloadBanner}

        <div
          className="notch-tr relative mx-[18px] mt-4 rounded-[3px] border border-border bg-surface p-4"
          style={{ borderLeft: '2px solid var(--color-secondary)' }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">Recovery Day</span>
          <h2 className="mt-2 font-display text-[22px] font-semibold uppercase tracking-[.01em] text-text-primary">
            Mobility
          </h2>
          <p className="mt-1 font-mono text-[12px] text-text-secondary">
            Full routine — {blocks.length} drills · ~{minutes} min
          </p>
        </div>

        <div className="fixed inset-x-0 bottom-[76px] px-[18px]">
          <button
            type="button"
            onClick={async () => {
              await startMobilitySession(allRoutines, exercises, 'Daily Mobility')
              navigate('/train')
            }}
            className="notch-two-corner mx-auto h-[52px] w-full max-w-md rounded-[3px] bg-primary font-mono text-[14px] font-bold uppercase tracking-[.18em] text-base"
          >
            ▸ Start Mobility Session
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {header}
      {deloadBanner}
      <div className="mx-[18px] mt-4 rounded-[3px] border border-border-dim bg-base p-4">
        <span className="font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">Rest Day</span>
        <h2 className="mt-2 font-display text-[22px] font-semibold uppercase tracking-[.01em] text-text-primary">
          Recover
        </h2>
        <p className="mt-1 font-mono text-[12px] text-text-secondary">
          No training scheduled today. Sleep, eat, and let the tendons catch up — straight-arm work loads them
          harder than it feels in the moment.
        </p>
      </div>
    </div>
  )
}
