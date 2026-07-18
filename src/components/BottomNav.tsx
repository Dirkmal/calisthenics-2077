import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Today', glyph: '◱', end: true },
  { to: '/train', label: 'Train', glyph: '▸', end: false },
  { to: '/skills', label: 'Skills', glyph: '◈', end: false },
  { to: '/you', label: 'You', glyph: '◐', end: false },
]

export function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-10 border-t border-elevated bg-base/90 backdrop-blur-md"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 22px)' }}
    >
      <ul className="flex items-stretch justify-around px-1.5 pt-2">
        {tabs.map((tab) => (
          <li key={tab.to} className="flex-1">
            <NavLink
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex min-h-11 flex-col items-center justify-center gap-1 py-1 font-mono text-[9px] uppercase tracking-[.12em] ${
                  isActive ? 'text-primary' : 'text-text-disabled'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    aria-hidden="true"
                    className="text-lg leading-none"
                    style={isActive ? { textShadow: '0 0 8px rgba(252,238,10,.6)' } : undefined}
                  >
                    {tab.glyph}
                  </span>
                  <span>{tab.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
