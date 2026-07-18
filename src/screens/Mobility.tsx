import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate } from 'react-router-dom'
import { db } from '../db/database'
import { startMobilitySession } from '../lib/startSession'

const placementLabels: Record<string, string> = {
  'warm-up': 'Warm-up',
  cooldown: 'Cooldown',
  standalone: 'Standalone',
}

export function Mobility() {
  const navigate = useNavigate()
  const routines = useLiveQuery(() => db.mobilityRoutines.toArray(), [])
  const exercises = useLiveQuery(() => db.exercises.toArray(), [])

  const loading = !routines || !exercises

  return (
    <div className="px-[18px] pb-6 pt-6">
      <Link to="/you" className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">
        ← You
      </Link>

      <h1 className="mt-3 font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
        Mobility
      </h1>
      <p className="mt-2 font-mono text-[12px] text-text-secondary">
        Wrist, scapular, thoracic, shoulder, and lower-body work. Attached automatically to skill sessions
        where relevant, or run any of these on their own.
      </p>

      {!loading && (
        <button
          type="button"
          onClick={async () => {
            await startMobilitySession(routines, exercises, 'Full Routine')
            navigate('/train')
          }}
          className="notch-two-corner mt-4 h-[52px] w-full rounded-[3px] bg-primary font-mono text-[14px] font-bold uppercase tracking-[.18em] text-base"
        >
          ▸ Run Full Mobility Session
        </button>
      )}

      <ul className="mt-5 flex flex-col gap-3">
        {loading && <li className="font-mono text-[13px] text-text-secondary">Loading…</li>}
        {!loading &&
          routines.map((routine) => (
            <li
              key={routine.id}
              className="rounded-[3px] border border-border bg-surface p-4"
              style={{ borderLeft: '2px solid var(--color-secondary)' }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono text-[9px] uppercase tracking-[.18em] text-secondary">
                    {placementLabels[routine.recommendedPlacement] ?? routine.recommendedPlacement}
                  </span>
                  <p className="mt-1 font-mono text-[15px] font-medium text-text-primary">{routine.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-text-secondary">{routine.focusArea}</p>
                  <p className="mt-1 font-mono text-[10px] text-text-muted">
                    {routine.exerciseIds.length} exercises
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await startMobilitySession([routine], exercises, routine.name)
                    navigate('/train')
                  }}
                  className="notch-two-corner h-11 shrink-0 rounded-[2px] border border-secondary/40 px-4 font-mono text-[11px] font-bold uppercase tracking-[.14em] text-secondary"
                >
                  ▸ Start
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  )
}
