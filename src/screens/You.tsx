import { Link } from 'react-router-dom'

const links = [
  {
    to: '/progress',
    title: 'Progress',
    description: 'Streaks, personal bests, and trend charts per skill',
  },
  {
    to: '/mobility',
    title: 'Mobility',
    description: 'Wrist, scapular, thoracic, shoulder, and lower-body routines',
  },
  {
    to: '/settings',
    title: 'Settings',
    description: 'Export, import, sound, haptics, reduced motion',
  },
]

export function You() {
  return (
    <div className="px-[18px] pt-6">
      <p className="font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">Profile</p>
      <h1 className="mt-1 font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
        You
      </h1>

      <ul className="mt-5 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="flex items-center justify-between rounded-[3px] border border-border bg-surface p-4"
            >
              <div>
                <p className="font-mono text-[14px] font-medium text-text-primary">{link.title}</p>
                <p className="mt-0.5 font-mono text-[11px] text-text-secondary">{link.description}</p>
              </div>
              <span className="font-mono text-[14px] text-text-muted">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
