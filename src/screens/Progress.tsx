import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { db } from '../db/database'
import { StreakChip } from '../components/StreakChip'
import { SkillProgressCard } from '../components/progress/SkillProgressCard'
import { getCurrentStreak } from '../lib/streak'

export function Progress() {
  const skills = useLiveQuery(() => db.skills.toArray(), [])
  const levels = useLiveQuery(() => db.levels.toArray(), [])
  const progressEntries = useLiveQuery(() => db.progressEntries.toArray(), [])
  const sessions = useLiveQuery(() => db.sessions.toArray(), [])

  const loading = !skills || !levels || !progressEntries || !sessions

  const streak = sessions ? getCurrentStreak(sessions) : 0
  const totalSessions = sessions ? sessions.filter((s) => s.status === 'completed').length : 0

  return (
    <div className="px-[18px] pb-6 pt-6">
      <Link to="/you" className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">
        ← You
      </Link>

      <div className="mt-3 flex items-center justify-between gap-3">
        <h1 className="font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
          Progress
        </h1>
        <StreakChip days={streak} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-[3px] border border-border bg-surface p-3">
          <p className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">Sessions Logged</p>
          <p className="tabular-nums mt-1 font-mono text-[22px] font-bold text-text-primary">{totalSessions}</p>
        </div>
        <div className="rounded-[3px] border border-border bg-surface p-3">
          <p className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">Skills Training</p>
          <p className="tabular-nums mt-1 font-mono text-[22px] font-bold text-text-primary">
            {skills?.length ?? 0}
          </p>
        </div>
      </div>

      <h2 className="mt-7 font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">Per Skill</h2>

      <ul className="mt-3 flex flex-col gap-3">
        {loading && <li className="font-mono text-[13px] text-text-secondary">Loading…</li>}
        {!loading &&
          skills.map((skill) => (
            <li key={skill.id}>
              <SkillProgressCard skill={skill} levels={levels} progressEntries={progressEntries} sessions={sessions} />
            </li>
          ))}
      </ul>
    </div>
  )
}
