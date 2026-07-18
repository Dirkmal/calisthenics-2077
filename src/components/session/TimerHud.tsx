function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds)
  const minutes = Math.floor(clamped / 60)
  const seconds = clamped % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function TimerHud({
  timerLeft,
  timerTotal,
  setLabel,
  stateLabel,
}: {
  timerLeft: number
  timerTotal: number
  setLabel: string
  stateLabel: string
}) {
  const elapsedFraction = timerTotal === 0 ? 0 : Math.min(1, 1 - timerLeft / timerTotal)

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-3.5 pt-6"
      style={{ background: 'linear-gradient(180deg, transparent, rgba(8,8,10,.92))' }}
    >
      <div className="flex items-end justify-between gap-2">
        <span className="tabular-nums font-mono text-[52px] font-bold leading-none text-primary glow-primary-text">
          {formatTime(timerLeft)}
        </span>
        <div className="pb-1 text-right">
          <div className="font-mono text-[10px] uppercase tracking-[.22em] text-text-secondary">{setLabel}</div>
          <div className="font-mono text-[10px] uppercase tracking-[.22em] text-text-secondary">{stateLabel}</div>
        </div>
      </div>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full" style={{ background: 'rgba(26,27,31,.9)' }}>
        <div
          className="h-full bg-primary"
          style={{
            width: `${Math.round(elapsedFraction * 100)}%`,
            boxShadow: '0 0 6px #FCEE0A',
            transition: 'width .3s linear',
          }}
        />
      </div>
    </div>
  )
}
