import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { CategoryChip } from '../components/CategoryChip'
import { db } from '../db/database'
import { getSkillStats } from '../lib/progression'

export function SkillLibrary() {
  const skills = useLiveQuery(() => db.skills.toArray(), [])
  const levels = useLiveQuery(() => db.levels.toArray(), [])
  const progressEntries = useLiveQuery(() => db.progressEntries.toArray(), [])
  const sessions = useLiveQuery(() => db.sessions.toArray(), [])

  const loading = !skills || !levels || !progressEntries || !sessions

  return (
    <div className="px-[18px] pt-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">Library</p>
      <h1 className="mt-1 font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
        Skills
      </h1>

      <ul className="mt-5 flex flex-col gap-3">
        {loading && (
          <li className="font-mono text-[13px] text-text-secondary">Loading skills…</li>
        )}
        {!loading &&
          skills.map((skill) => {
            const stats = getSkillStats(skill, levels, progressEntries, sessions)
            const totalLevels = stats.levels.length
            const currentIndex = stats.currentLevel
              ? stats.levels.findIndex((l) => l.level.id === stats.currentLevel!.id) + 1
              : totalLevels

            return (
              <li key={skill.id}>
                <Link
                  to={`/skills/${skill.id}`}
                  className="notch-tr relative block rounded-[3px] border border-border bg-surface p-4"
                  style={{ borderLeft: '2px solid var(--color-primary)' }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <CategoryChip category={skill.category} />
                    {stats.mastered && (
                      <span className="font-mono text-[10px] uppercase tracking-[.18em] text-success">
                        Mastered
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-[22px] font-semibold uppercase tracking-[.01em] text-text-primary">
                    {skill.name}
                  </h2>
                  <p className="mt-1 font-mono text-[12px] text-text-secondary">
                    {stats.mastered
                      ? `All ${totalLevels} levels unlocked`
                      : `Lv ${currentIndex} · ${stats.currentLevel?.name ?? '—'}`}
                  </p>

                  <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-elevated">
                    <div
                      className="h-full bg-primary"
                      style={{
                        width: `${totalLevels === 0 ? 0 : Math.round((currentIndex / totalLevels) * 100)}%`,
                        boxShadow: '0 0 6px #FCEE0A',
                      }}
                    />
                  </div>
                </Link>
              </li>
            )
          })}
      </ul>
    </div>
  )
}
