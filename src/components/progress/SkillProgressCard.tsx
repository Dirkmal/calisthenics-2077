import { Link } from 'react-router-dom'
import { CategoryChip } from '../CategoryChip'
import { TrendChart } from './TrendChart'
import { getSkillStats } from '../../lib/progression'
import { projectSkillCompletion } from '../../lib/projection'
import type { Level, ProgressEntry, Session, Skill } from '../../types'

function formatValue(value: number, metric: 'hold' | 'reps'): string {
  return metric === 'hold' ? `${value}s` : `${value}`
}

function formatProjectedDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export function SkillProgressCard({
  skill,
  levels,
  progressEntries,
  sessions,
}: {
  skill: Skill
  levels: Level[]
  progressEntries: ProgressEntry[]
  sessions: Session[]
}) {
  const stats = getSkillStats(skill, levels, progressEntries, sessions)
  const projection = projectSkillCompletion(skill, stats, progressEntries)

  const currentLevel = stats.currentLevel
  const trendData = currentLevel
    ? progressEntries
        .filter((entry) => entry.skillId === skill.id && entry.levelId === currentLevel.id)
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((entry) => ({ date: entry.date, value: entry.bestValue }))
    : []

  return (
    <Link
      to={`/skills/${skill.id}`}
      className="block rounded-[3px] border border-border bg-surface p-4"
      style={{ borderLeft: '2px solid var(--color-primary)' }}
    >
      <div className="flex items-center justify-between gap-2">
        <CategoryChip category={skill.category} />
        {stats.mastered && (
          <span className="font-mono text-[10px] uppercase tracking-[.18em] text-success">Mastered</span>
        )}
      </div>
      <h2 className="mt-2 font-display text-[20px] font-semibold uppercase tracking-[.01em] text-text-primary">
        {skill.name}
      </h2>
      <p className="mt-1 font-mono text-[11px] text-text-secondary">
        {stats.mastered ? 'All levels complete' : currentLevel?.name}
      </p>

      <div className="mt-3">
        {currentLevel ? (
          <TrendChart data={trendData} target={currentLevel.unlockCriteria.targetValue} metric={currentLevel.target.metric} />
        ) : (
          <div className="flex h-[140px] items-center justify-center rounded-[3px] border border-success/30 bg-success/5">
            <p className="font-mono text-[11px] text-success">Skill mastered</p>
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[.16em] text-text-muted">Personal Best</p>
          <p className="tabular-nums mt-0.5 font-mono text-[15px] font-bold text-primary">
            {stats.personalBest > 0 ? formatValue(stats.personalBest, currentLevel?.target.metric ?? 'hold') : '—'}
          </p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[.16em] text-text-muted">Projected Goal</p>
          <p className="mt-0.5 font-mono text-[12px] text-text-secondary">
            {projection.mastered
              ? 'Reached'
              : projection.hasEnoughData && projection.projectedDate
                ? formatProjectedDate(projection.projectedDate)
                : 'Needs more data'}
          </p>
        </div>
      </div>
    </Link>
  )
}
