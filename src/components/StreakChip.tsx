export function StreakChip({ days }: { days: number }) {
  return (
    <div
      className="flex items-center gap-2 rounded-[3px] border px-2.5 py-1.5"
      style={{ borderColor: 'rgba(252,238,10,.4)', background: 'rgba(252,238,10,.06)' }}
    >
      <span
        className="h-1.5 w-1.5 rounded-[1px] bg-primary"
        style={{ boxShadow: '0 0 6px rgba(252,238,10,.8)' }}
        aria-hidden="true"
      />
      <span className="tabular-nums font-mono text-[13px] font-bold text-primary">{days}</span>
      <span className="font-mono text-[9px] uppercase tracking-[.16em] text-text-secondary">Day Streak</span>
    </div>
  )
}
