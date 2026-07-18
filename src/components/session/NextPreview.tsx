import type { ExerciseStep } from '../../lib/sessionQueue'

export function NextPreview({ next }: { next: ExerciseStep | null }) {
  if (!next) return null

  const targetLabel =
    next.exercise.defaultTarget.metric === 'hold'
      ? `${next.totalSets}×${next.exercise.defaultTarget.value}s`
      : `${next.totalSets}×${next.exercise.defaultTarget.value}`

  return (
    <div className="mt-3 flex items-center justify-between rounded-[3px] border border-border-dim bg-surface px-3 py-2">
      <span className="font-mono text-[9px] uppercase tracking-[.18em] text-text-muted">Next</span>
      <span className="font-mono text-[12px] text-text-secondary">
        {next.exercise.name} · {targetLabel}
      </span>
    </div>
  )
}
