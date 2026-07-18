import { useLiveQuery } from 'dexie-react-hooks'
import { useNavigate } from 'react-router-dom'
import { CategoryChip } from '../CategoryChip'
import { db } from '../../db/database'
import { getSkillStats } from '../../lib/progression'
import { startLevelSession } from '../../lib/startSession'

export function QuickStartList() {
  const navigate = useNavigate()
  const skills = useLiveQuery(() => db.skills.toArray(), [])
  const levels = useLiveQuery(() => db.levels.toArray(), [])
  const exercises = useLiveQuery(() => db.exercises.toArray(), [])
  const progressEntries = useLiveQuery(() => db.progressEntries.toArray(), [])
  const sessions = useLiveQuery(() => db.sessions.toArray(), [])

  const loading = !skills || !levels || !exercises || !progressEntries || !sessions

  return (
    <div className="px-[18px] pb-6 pt-6">
      <p className="font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">Train</p>
      <h1 className="mt-1 font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
        Quick Start
      </h1>
      <p className="mt-2 font-mono text-[12px] text-text-secondary">
        Jump straight into your current level for any skill.
      </p>

      <ul className="mt-5 flex flex-col gap-3">
        {loading && <li className="font-mono text-[13px] text-text-secondary">Loading…</li>}
        {!loading &&
          skills.map((skill) => {
            const stats = getSkillStats(skill, levels, progressEntries, sessions)
            if (!stats.currentLevel) return null
            const level = stats.currentLevel
            const ordinal = stats.levels.findIndex((l) => l.level.id === level.id) + 1

            return (
              <li key={skill.id} className="rounded-[3px] border border-border bg-surface p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <CategoryChip category={skill.category} />
                    <p className="mt-2 truncate font-display text-[18px] font-semibold uppercase text-text-primary">
                      {skill.name}
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] text-text-secondary">{level.name}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await startLevelSession(level, exercises, skill.id, skill.name, `Lv${ordinal}`)
                      navigate('/train')
                    }}
                    className="notch-two-corner h-11 shrink-0 rounded-[2px] bg-primary px-4 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-base"
                  >
                    ▸ Start
                  </button>
                </div>
              </li>
            )
          })}
      </ul>

      <p className="mt-8 font-mono text-[10px] leading-relaxed text-text-disabled">
        Warm up before every session. Wrist prep is a hard prerequisite before planche or flag work. Stop
        immediately on sharp or joint pain — this is training guidance, not medical advice.
      </p>
    </div>
  )
}
