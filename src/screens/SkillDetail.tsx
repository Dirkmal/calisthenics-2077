import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CategoryChip } from '../components/CategoryChip'
import { db } from '../db/database'
import { getSkillStats, type LevelStatus } from '../lib/progression'
import { startLevelSession } from '../lib/startSession'

function formatTarget(metric: 'hold' | 'reps', value: number): string {
  return metric === 'hold' ? `${value}s` : `${value} reps`
}

const markerStyles: Record<LevelStatus, string> = {
  completed: 'border-success bg-success/10 text-success',
  current: 'border-primary bg-primary/10 text-primary glow-pulse',
  locked: 'border-border-dim bg-surface text-text-disabled',
}

const connectorStyles: Record<LevelStatus, string> = {
  completed: 'bg-success',
  current: 'bg-border-dim',
  locked: 'bg-[#1F2126]',
}

const tagStyles: Record<LevelStatus, string> = {
  completed: 'text-success',
  current: 'text-primary',
  locked: 'text-text-disabled',
}

const tagLabels: Record<LevelStatus, string> = {
  completed: 'Done',
  current: 'Current',
  locked: 'Locked',
}

export function SkillDetail() {
  const { skillId } = useParams<{ skillId: string }>()
  const navigate = useNavigate()

  const skill = useLiveQuery(() => db.skills.get(skillId!), [skillId])
  const levels = useLiveQuery(() => db.levels.toArray(), [])
  const exercises = useLiveQuery(() => db.exercises.toArray(), [])
  const progressEntries = useLiveQuery(() => db.progressEntries.toArray(), [])
  const sessions = useLiveQuery(() => db.sessions.toArray(), [])

  const loading = skill === undefined || !levels || !exercises || !progressEntries || !sessions

  if (!loading && !skill) {
    return (
      <div className="px-[18px] pt-6">
        <p className="font-mono text-[13px] text-text-secondary">Skill not found.</p>
        <Link to="/skills" className="mt-2 inline-block font-mono text-[13px] text-primary">
          ← Back to Skills
        </Link>
      </div>
    )
  }

  if (loading || !skill) {
    return (
      <div className="px-[18px] pt-6">
        <p className="font-mono text-[13px] text-text-secondary">Loading…</p>
      </div>
    )
  }

  const stats = getSkillStats(skill, levels, progressEntries, sessions)
  const totalLevels = stats.levels.length
  const currentOrdinal = stats.currentLevel
    ? stats.levels.findIndex((l) => l.level.id === stats.currentLevel!.id) + 1
    : totalLevels

  const metric = stats.currentLevel?.target.metric ?? stats.levels[0]?.level.target.metric ?? 'hold'
  const pbLabel = metric === 'hold' ? 'PB Hold' : 'PB Reps'
  const pbValue = stats.personalBest > 0 ? formatTarget(metric, stats.personalBest) : '—'

  return (
    <div className="px-[18px] pb-6 pt-6">
      <Link to="/skills" className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">
        ← Skills
      </Link>

      <div className="mt-3">
        <CategoryChip category={skill.category} />
      </div>

      <h1 className="mt-3 font-display text-[34px] font-bold uppercase leading-none tracking-[.01em] text-text-primary">
        {skill.name}
      </h1>
      <p className="mt-1 font-mono text-[12px] text-text-secondary">
        {stats.mastered
          ? `All ${totalLevels} levels mastered`
          : `Level ${currentOrdinal} of ${totalLevels} · ${stats.currentLevel?.name ?? ''}`}
      </p>

      <p className="mt-4 font-mono text-[13px] leading-relaxed text-text-secondary">{skill.description}</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-[3px] border border-border bg-surface p-3">
          <p className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">{pbLabel}</p>
          <p className="tabular-nums mt-1 font-mono text-[22px] font-bold text-primary">{pbValue}</p>
        </div>
        <div className="rounded-[3px] border border-border bg-surface p-3">
          <p className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">Sessions</p>
          <p className="tabular-nums mt-1 font-mono text-[22px] font-bold text-text-primary">
            {stats.sessionsCount}
          </p>
        </div>
      </div>

      {stats.currentLevel && (
        <button
          type="button"
          onClick={async () => {
            await startLevelSession(stats.currentLevel!, exercises, skill.id, skill.name, `Lv${currentOrdinal}`)
            navigate('/train')
          }}
          className="notch-two-corner mt-5 h-[52px] w-full rounded-[3px] bg-primary font-mono text-[14px] font-bold uppercase tracking-[.18em] text-base"
        >
          ▸ Start Session
        </button>
      )}

      <h2 className="mt-7 font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">
        Progression Ladder
      </h2>

      <ol className="mt-3 flex flex-col">
        {stats.levels.map(({ level, status }, index) => {
          const isLast = index === stats.levels.length - 1
          return (
            <li key={level.id} className="flex gap-3">
              <div className="flex w-6 flex-col items-center">
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[11px] font-bold ${markerStyles[status]}`}
                >
                  {status === 'completed' ? '✓' : index + 1}
                </div>
                {!isLast && <div className={`w-[2px] flex-1 ${connectorStyles[status]}`} />}
              </div>

              <div
                className={`mb-3 flex-1 rounded-[3px] border p-3 ${
                  status === 'current'
                    ? 'border-primary bg-surface glow-primary'
                    : status === 'completed'
                      ? 'border-border bg-surface'
                      : 'border-border-dim bg-base'
                }`}
                style={status === 'current' ? { borderLeft: '2px solid var(--color-primary)' } : undefined}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`font-mono text-[13px] font-medium ${
                      status === 'locked' ? 'text-text-disabled' : 'text-text-primary'
                    }`}
                  >
                    {level.name}
                  </h3>
                  <span className={`font-mono text-[9px] uppercase tracking-[.16em] ${tagStyles[status]}`}>
                    {tagLabels[status]}
                  </span>
                </div>
                {status === 'current' && (
                  <p className="mt-1 font-mono text-[11px] text-secondary">
                    {level.target.metric === 'hold'
                      ? `Hold ${level.unlockCriteria.targetValue}s`
                      : `Hit ${level.unlockCriteria.targetValue} reps`}{' '}
                    clean — {stats.currentLevelQualifyingCount}/{level.unlockCriteria.qualifyingSessions} sessions
                    logged.
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
