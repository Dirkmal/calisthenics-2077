import type { SessionEvaluation } from '../../lib/progressionEngine'

export function SessionCompleteCard({
  onDone,
  evaluation,
  nextLevelName,
}: {
  onDone: () => void
  evaluation: SessionEvaluation | null
  nextLevelName?: string
}) {
  const leveledUp = evaluation?.leveledUp ?? false
  const newPersonalBest = evaluation?.newPersonalBest ?? false
  const headline = leveledUp ? 'Level Unlocked' : newPersonalBest ? 'New PB' : 'Nice Work'

  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[.2em] text-success">Session Complete</p>
      <h1
        className={`font-display text-[28px] font-bold uppercase tracking-[.01em] text-text-primary ${
          leveledUp || newPersonalBest ? 'glitch-active' : ''
        } glow-primary-text`}
      >
        {headline}
      </h1>

      {leveledUp && nextLevelName ? (
        <p className="max-w-xs font-mono text-[13px] text-text-secondary">
          Enough qualifying sessions logged — <span className="text-primary">{nextLevelName}</span> just unlocked.
        </p>
      ) : evaluation && evaluation.bestValueThisSession !== null ? (
        <p className="max-w-xs font-mono text-[13px] text-text-secondary">
          Best set: <span className="tabular-nums text-primary">{evaluation.bestValueThisSession}</span> ·{' '}
          {evaluation.qualifyingSessionsCount}/{evaluation.qualifyingSessionsRequired} qualifying sessions logged
          toward the next level.
        </p>
      ) : (
        <p className="max-w-xs font-mono text-[13px] text-text-secondary">Every set and rest ran on the clock.</p>
      )}

      <button
        type="button"
        onClick={onDone}
        className="notch-two-corner mt-4 h-[52px] w-full max-w-xs rounded-[3px] bg-primary font-mono text-[14px] font-bold uppercase tracking-[.14em] text-base"
      >
        Done
      </button>
    </div>
  )
}
