export function TimerControls({
  onAddTime,
  onReset,
  onSkip,
}: {
  onAddTime: () => void
  onReset: () => void
  onSkip: () => void
}) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-2">
      <button
        type="button"
        onClick={onAddTime}
        className="h-12 rounded-[3px] border border-border font-mono text-[12px] uppercase tracking-[.1em] text-text-secondary"
      >
        +15s
      </button>
      <button
        type="button"
        onClick={onReset}
        className="h-12 rounded-[3px] border border-border font-mono text-[12px] uppercase tracking-[.1em] text-text-secondary"
      >
        ↺ Reset
      </button>
      <button
        type="button"
        onClick={onSkip}
        className="h-12 rounded-[3px] border border-border font-mono text-[12px] uppercase tracking-[.1em] text-text-secondary"
      >
        Skip ▸
      </button>
    </div>
  )
}
