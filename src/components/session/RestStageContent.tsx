import { RpePicker } from './RpePicker'

export function RestStageContent({
  nextExerciseName,
  showRpePicker,
  rpe,
  onRpeChange,
}: {
  nextExerciseName?: string
  showRpePicker: boolean
  rpe: number
  onRpeChange: (rpe: number) => void
}) {
  return (
    <div className="scanline absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[.24em] text-secondary">Resting</p>
      {showRpePicker ? (
        <RpePicker value={rpe} onChange={onRpeChange} />
      ) : (
        <p className="font-mono text-[12px] text-text-secondary">Shake it out. Breathe steady.</p>
      )}
      {nextExerciseName && (
        <p className="font-mono text-[11px] text-text-disabled">Up next: {nextExerciseName}</p>
      )}
    </div>
  )
}
